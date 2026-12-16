/* Lesson: m8-rect-rhombus-square — Hình chữ nhật, hình thoi và hình vuông (Toán 8 KNTT · Chương III Bài 13–14). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures!): carpenter checking a wooden doorframe via AC = BD */
  var picHook = card([
    '<rect x="92" y="22" width="216" height="128" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="8"/>',
    '<rect x="100" y="30" width="200" height="112" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>',
    '<line x1="100" y1="30" x2="300" y2="142" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 4"/>',
    '<line x1="300" y1="30" x2="100" y2="142" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="7 4"/>',
    '<polyline points="114,30 114,44 100,44" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<polyline points="286,30 286,44 300,44" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<text x="68" y="34" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="316" y="34" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="316" y="152" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="68" y="152" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    T(200, 190, ['Khung cửa hình bình hành:', 'đo AC = BD ⇒ 4 góc 90°'], 'Parallelogram frame: AC = BD ⇒ 90°', { size: 18, weight: 700, fill: '#15803d' })
  ].join(''), 252);

  /* Chain 1: Rectangle — 4 right angles, equal diagonals OA = OB = OC = OD */
  /* Exact coords: A(110,36), B(290,36), C(290,136), D(110,136) -> 180 x 100, O(200,86) */
  var picRect = card([
    '<polygon points="110,36 290,36 290,136 110,136" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<polyline points="124,36 124,50 110,50" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    '<polyline points="276,36 276,50 290,50" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    '<polyline points="276,136 276,122 290,122" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    '<polyline points="124,136 124,122 110,122" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    '<line x1="110" y1="36" x2="290" y2="136" stroke="#dc2626" stroke-width="2"/>',
    '<line x1="290" y1="36" x2="110" y2="136" stroke="#dc2626" stroke-width="2"/>',
    '<circle cx="200" cy="86" r="4" fill="#0f172a"/>',
    '<line x1="152" y1="66" x2="158" y2="56" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="242" y1="116" x2="248" y2="106" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="242" y1="56" x2="248" y2="66" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="152" y1="106" x2="158" y2="116" stroke="#dc2626" stroke-width="2.2"/>',
    '<text x="86" y="38" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="298" y="38" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="298" y="150" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="150" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="193" y="72" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    T(200, 186, ['Hình chữ nhật: 4 góc 90°', 'OA = OB = OC = OD'], 'Rectangle: 4 right angles · equal diagonals', { size: 18, weight: 700, fill: '#1d4ed8' })
  ].join(''), 248);

  /* Chain 2: Rhombus — 4 equal sides, perpendicular diagonals AC ⊥ BD */
  /* Exact coords: A(200,34), B(290,96), C(200,158), D(110,96) -> 4 equal sides sqrt(90^2+62^2) */
  var picRhombus = card([
    '<polygon points="200,34 290,96 200,158 110,96" fill="#dcfce7" fill-opacity="0.65" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="200" y1="34" x2="200" y2="158" stroke="#0f766e" stroke-width="2"/>',
    '<line x1="110" y1="96" x2="290" y2="96" stroke="#0f766e" stroke-width="2"/>',
    '<polyline points="200,84 212,84 212,96" fill="none" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="151" y1="61" x2="159" y2="69" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="241" y1="69" x2="249" y2="61" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="241" y1="123" x2="249" y2="131" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="151" y1="131" x2="159" y2="123" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="193" y="25" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="298" y="102" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="193" y="178" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="88" y="102" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="178" y="88" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    T(200, 208, ['Hình thoi: 4 cạnh bằng', 'AC ⊥ BD · phân giác góc'], 'Rhombus: 4 equal sides · AC ⊥ BD', { size: 18, weight: 700, fill: '#15803d' })
  ].join(''), 268);

  /* Chain 3: Square — both rectangle and rhombus */
  /* Exact coords: A(138,26), B(262,26), C(262,150), D(138,150) -> 124 x 124, O(200,88) */
  var picSquare = card([
    '<polygon points="138,26 262,26 262,150 138,150" fill="#f3e8ff" fill-opacity="0.7" stroke="#7e22ce" stroke-width="2.4"/>',
    '<polyline points="150,26 150,38 138,38" fill="none" stroke="#7e22ce" stroke-width="2"/>',
    '<polyline points="250,26 250,38 262,38" fill="none" stroke="#7e22ce" stroke-width="2"/>',
    '<line x1="138" y1="26" x2="262" y2="150" stroke="#dc2626" stroke-width="2"/>',
    '<line x1="262" y1="26" x2="138" y2="150" stroke="#dc2626" stroke-width="2"/>',
    '<polyline points="192,80 200,72 208,80" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<path d="M168,26 A30,30 0 0,1 159,47" fill="none" stroke="#7e22ce" stroke-width="2"/>',
    '<text x="116" y="30" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="270" y="30" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="270" y="160" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="116" y="160" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="176" y="49" font-size="18" font-weight="700" fill="#7e22ce">45°</text>',
    T(200, 194, ['Hình vuông: 4 góc 90° · 4 cạnh =', 'AC = BD và AC ⊥ BD'], 'Square: 90° · 4 equal sides · AC = BD, ⊥', { size: 18, weight: 700, fill: '#7e22ce' })
  ].join(''), 256);

  /* Chain 4: Inclusion hierarchy Venn diagram */
  var picVenn = card([
    '<rect x="12" y="12" width="376" height="236" rx="14" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>',
    T(200, 36, 'Hình bình hành', 'Parallelograms', { size: 19, weight: 700, fill: '#334155' }),
    '<ellipse cx="140" cy="148" rx="116" ry="72" fill="#dbeafe" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>',
    '<ellipse cx="260" cy="148" rx="116" ry="72" fill="#dcfce7" fill-opacity="0.65" stroke="#15803d" stroke-width="2"/>',
    T(84, 128, ['Hình', 'chữ nhật'], 'Rectangle', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(316, 128, ['Hình', 'thoi'], 'Rhombus', { size: 18, weight: 700, fill: '#15803d' }),
    T(200, 128, ['Hình', 'vuông'], 'Square', { size: 18, weight: 700, fill: '#7e22ce' })
  ].join(''), 260);

  /* Connect figure (m8rr-p5): exact 8:6 rectangle (160 x 120) -> diagonal AC = 10 cm via Pythagoras */
  var picConnect = card([
    '<polygon points="110,44 270,44 270,164 110,164" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polygon points="110,44 270,44 270,164" fill="#fef3c7" fill-opacity="0.65"/>',
    '<line x1="110" y1="44" x2="270" y2="164" stroke="#dc2626" stroke-width="2.6"/>',
    '<polyline points="256,44 256,58 270,58" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="86" y="46" font-size="19" font-weight="700" fill="#0f172a">A</text>',
    '<text x="278" y="46" font-size="19" font-weight="700" fill="#0f172a">B</text>',
    '<text x="278" y="174" font-size="19" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="174" font-size="19" font-weight="700" fill="#0f172a">D</text>',
    '<text x="190" y="32" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">8 cm</text>',
    '<text x="284" y="112" font-size="18" font-weight="700" fill="#1d4ed8">6 cm</text>',
    '<text x="126" y="138" font-size="18" font-weight="700" fill="#dc2626">AC = ?</text>',
    T(200, 206, ['ΔABC vuông tại B', 'AC² = AB² + BC²'], 'Right ΔABC · AC² = AB² + BC²', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 268);

  var picSummary = card([
    '<rect x="12" y="10" width="376" height="88" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, ['Hình chữ nhật: 4 góc 90°', 'AC = BD · trung tuyến = ½ huyền'], 'Rectangle: 90° · AC = BD', { size: 18, weight: 700, fill: '#1d4ed8' }),

    '<rect x="12" y="108" width="376" height="88" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="1.6"/>',
    T(200, 134, ['Hình thoi: 4 cạnh bằng', 'AC ⊥ BD · phân giác góc'], 'Rhombus: 4 equal sides · AC ⊥ BD', { size: 18, weight: 700, fill: '#15803d' }),

    '<rect x="12" y="206" width="376" height="88" rx="10" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.6"/>',
    T(200, 232, ['Hình vuông: 90° + 4 cạnh =', 'AC = BD và AC ⊥ BD'], 'Square: equal & perp. diagonals', { size: 18, weight: 700, fill: '#7e22ce' })
  ].join(''), 304);

  root.KL.registerLesson({
    id: 'm8-rect-rhombus-square',
    version: 1,
    minutes: 40,
    summary: {
      vi: 'Vì sao thợ mộc chỉ cần đo hai đường chéo bằng nhau để chắc chắn khung cửa hình bình hành đã vuông góc?',
      en: 'Why can a carpenter check just the two diagonals to confirm a parallelogram doorframe has square corners?'
    },
    terms: [
      { vi: 'hình chữ nhật', en: 'rectangle' },
      { vi: 'hình thoi', en: 'rhombus' },
      { vi: 'hình vuông', en: 'square' },
      { vi: 'trung tuyến cạnh huyền', en: 'median to hypotenuse' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Chắc 6789', verified: '2026-12-17', title: { vi: 'Hình chữ nhật: tính chất, dấu hiệu', en: 'Rectangles: properties and tests' }, url: 'https://www.youtube.com/watch?v=wwaKfFGnJSs' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hình thoi và hình vuông', en: 'Rhombuses and squares' }, url: 'https://www.youtube.com/watch?v=7ausuuIn-UI' },
      { kind: 'video', lang: 'vi', source: 'Thầy An', verified: '2026-12-17', title: { vi: 'Giải bài hình thoi, hình vuông', en: 'Rhombus and square exercises' }, url: 'https://www.youtube.com/watch?v=2ZY_CTjKqn0' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Properties of rectangles rhombuses and squares', en: 'Properties of rectangles rhombuses and squares' },
        url: 'https://www.youtube.com/results?search_query=properties+of+rectangles+rhombuses+and+squares'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Quadrilateral hierarchy Venn diagram geometry', en: 'Quadrilateral hierarchy Venn diagram geometry' },
        url: 'https://www.youtube.com/results?search_query=quadrilateral+hierarchy+venn+diagram+geometry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi đóng xong khung cửa có hai cặp cạnh đối bằng nhau, bác thợ mộc không cần đặt êke vào từng góc mà chỉ kéo thước đo hai đường chéo AC và BD.',
          en: 'After assembling a doorframe with equal opposite sides, a carpenter skips the set square and just measures diagonals AC and BD.'
        },
        prompt: {
          vi: 'Vì sao chỉ cần thấy AC = BD trên khung hình bình hành là bác thợ biết chắc cả bốn góc đều bằng 90°?',
          en: 'Why does AC = BD on a parallelogram frame guarantee all four corners are 90°?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Khung cửa gỗ hình bình hành có thước dây đo hai đường chéo AC và BD bằng nhau',
            en: 'Wooden parallelogram doorframe with measuring tapes checking equal diagonals AC and BD'
          }
        },
        options: [
          { text: { vi: 'Vì hình bình hành có hai đường chéo bằng nhau là hình chữ nhật (bốn góc vuông)', en: 'Because a parallelogram with equal diagonals is a rectangle (four right angles)' } },
          { text: { vi: 'Vì mọi hình bình hành đều có sẵn bốn góc vuông', en: 'Because every parallelogram already has four right angles' } },
          { text: { vi: 'Vì hai đường chéo bằng nhau chứng tỏ khung là hình thoi', en: 'Because equal diagonals prove the frame is a rhombus' } },
          { text: { vi: 'Vì đo đường chéo chỉ cho biết chu vi khung cửa', en: 'Because measuring diagonals only checks the perimeter' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Hình bình hành có hai đường chéo bằng nhau chính là dấu hiệu nhận biết hình chữ nhật — nên bốn góc lập tức bằng 90°.',
          en: 'Equal diagonals on a parallelogram is a test for a rectangle, immediately guaranteeing four 90° corners.'
        }
      },
      explore: {
        intro: {
          vi: 'Bắt đầu từ hình bình hành, hãy bật từng điều kiện rồi bật đồng thời cả hai để xem cách tạo hình chữ nhật, hình thoi và hình vuông.',
          en: 'Starting from a parallelogram, toggle each condition separately and then together to build rectangles, rhombuses, and squares.'
        },
        widget: 'm8-rect-rhombus-square/quad-classifier',
        tasks: [
          {
            id: 'rect',
            text: { vi: 'Bật riêng điều kiện "Góc vuông (AC = BD)" để tạo hình chữ nhật.', en: 'Toggle only "Right angle (AC = BD)" to form a rectangle.' },
            auto: true
          },
          {
            id: 'rhombus',
            text: { vi: 'Bật riêng điều kiện "4 cạnh bằng (AC ⊥ BD)" để tạo hình thoi.', en: 'Toggle only "4 equal sides (AC ⊥ BD)" to form a rhombus.' },
            auto: true
          },
          {
            id: 'square',
            text: { vi: 'Bật đồng thời cả hai điều kiện để tạo hình vuông.', en: 'Toggle both conditions together to form a square.' },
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
                  vi: 'Hình chữ nhật có bốn góc vuông và hai đường chéo bằng nhau; trung tuyến cạnh huyền tam giác vuông bằng nửa cạnh huyền.',
                  en: 'A rectangle has four right angles and equal diagonals; a right triangle’s median to the hypotenuse is half the hypotenuse.'
                },
                svg: picRect,
                alt: { vi: 'Hình chữ nhật ABCD với 4 góc vuông và hai đường chéo bằng nhau OA = OB = OC = OD', en: 'Rectangle ABCD with four right angles and equal bisecting diagonals' }
              },
              {
                text: {
                  vi: 'Hình thoi có bốn cạnh bằng nhau; hai đường chéo vuông góc nhau và là phân giác các góc của hình thoi.',
                  en: 'A rhombus has four equal sides; its diagonals are perpendicular and bisect the vertex angles.'
                },
                svg: picRhombus,
                alt: { vi: 'Hình thoi ABCD có 4 cạnh bằng nhau và hai đường chéo AC vuông góc BD', en: 'Rhombus ABCD with four equal sides and perpendicular diagonals AC ⊥ BD' }
              },
              {
                text: {
                  vi: 'Hình vuông gộp đủ tính chất: bốn góc vuông, bốn cạnh bằng nhau, đường chéo bằng nhau, vuông góc và phân giác.',
                  en: 'A square combines all properties: four right angles, four equal sides, and equal perpendicular angle-bisecting diagonals.'
                },
                svg: picSquare,
                alt: { vi: 'Hình vuông ABCD với 4 góc vuông, 4 cạnh bằng nhau và đường chéo chia góc 45 độ', en: 'Square ABCD with right angles, equal sides, and 45° bisected angles' }
              },
              {
                text: {
                  vi: 'Mọi hình chữ nhật và hình thoi đều là hình bình hành; hình vuông là phần giao của hai tập hợp đó.',
                  en: 'Every rectangle and rhombus is a parallelogram; squares form the exact intersection of rectangles and rhombuses.'
                },
                svg: picVenn,
                alt: { vi: 'Sơ đồ Venn quan hệ bao hàm giữa hình bình hành, hình chữ nhật, hình thoi và hình vuông', en: 'Venn inclusion diagram of parallelograms, rectangles, rhombuses, and squares' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hình vuông vừa là hình chữ nhật vừa là hình thoi, nên mang đủ tính chất của cả hai. Ngược lại, hình chữ nhật không cần hai đường chéo vuông góc, còn hình thoi không cần hai đường chéo bằng nhau.',
              en: 'A square is both a rectangle and a rhombus, inheriting every property of both. Conversely, a rectangle need not have perpendicular diagonals, and a rhombus need not have equal diagonals.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8rr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hai đường chéo của hình chữ nhật luôn có tính chất nào sau đây?',
                en: 'Which property do the diagonals of every rectangle satisfy?'
              },
              explain: {
                vi: 'Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường (chỉ vuông góc và phân giác khi trở thành hình vuông).',
                en: 'Rectangle diagonals are equal and bisect each other (they are perpendicular and angle bisectors only in a square).'
              },
              options: [
                {
                  text: { vi: 'Bằng nhau và cắt nhau tại trung điểm mỗi đường', en: 'Equal and bisecting each other' },
                  correct: true,
                  feedback: { vi: 'Chính xác! OA = OB = OC = OD.', en: 'Correct! OA = OB = OC = OD.' }
                },
                {
                  text: { vi: 'Luôn vuông góc với nhau', en: 'Always perpendicular to each other' },
                  feedback: { vi: 'Chỉ khi hình chữ nhật có hai cạnh kề bằng nhau (hình vuông) thì hai đường chéo mới vuông góc.', en: 'Rectangle diagonals are perpendicular only when it is a square.' }
                },
                {
                  text: { vi: 'Luôn là tia phân giác các góc của hình chữ nhật', en: 'Always bisect the vertex angles' },
                  feedback: { vi: 'Đó là tính chất của hình thoi và hình vuông, không đúng với hình chữ nhật nói chung.', en: 'Angle bisection holds for rhombuses and squares, not general rectangles.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Bảng tóm tắt tính chất hình chữ nhật, hình thoi và hình vuông', en: 'Summary chart of rectangle, rhombus, and square properties' }
        },
        keyPoints: [
          {
            text: { vi: 'Hình chữ nhật: hình bình hành có góc vuông hoặc đường chéo bằng nhau.', en: 'Rectangle: parallelogram with a right angle or equal diagonals.' },
            svg: picRect,
            alt: { vi: 'Hình chữ nhật', en: 'Rectangle' }
          },
          {
            text: { vi: 'Hình thoi: bốn cạnh bằng nhau, đường chéo vuông góc và phân giác.', en: 'Rhombus: four equal sides, perpendicular angle-bisecting diagonals.' },
            svg: picRhombus,
            alt: { vi: 'Hình thoi', en: 'Rhombus' }
          },
          {
            text: { vi: 'Hình vuông vừa là hình chữ nhật vừa là hình thoi.', en: 'A square is both a rectangle and a rhombus.' },
            svg: picSquare,
            alt: { vi: 'Hình vuông', en: 'Square' }
          }
        ],
        links: [
          {
            lesson: 'm8-parallelogram',
            note: {
              vi: 'Ôn lại năm dấu hiệu hình bình hành làm bước đệm nhận biết ba hình đặc biệt.',
              en: 'Review the five parallelogram tests as the foundation for special parallelograms.'
            }
          },
          {
            lesson: 'm8-pythagoras',
            note: {
              vi: 'Vận dụng định lí Pythagore để tính đường chéo hình chữ nhật và cạnh hình thoi.',
              en: 'Use the Pythagorean theorem to compute rectangle diagonals and rhombus sides.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8rr-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tam giác ABC vuông tại A có cạnh huyền BC = 10 cm. Độ dài đường trung tuyến AM ứng với cạnh huyền BC bằng bao nhiêu?',
              en: 'Right triangle ABC has right angle at A and hypotenuse BC = 10 cm. How long is median AM to hypotenuse BC?'
            },
            explain: {
              vi: 'Từ tính chất hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: AM = 10 : 2 = 5 cm.',
              en: 'From equal bisecting rectangle diagonals, the median to the hypotenuse equals half the hypotenuse: AM = 10 / 2 = 5 cm.'
            },
            options: [
              {
                text: { vi: '5 cm', en: '5 cm' },
                correct: true,
                feedback: { vi: 'Đúng! AM = BC : 2 = 5 cm.', en: 'Correct! AM = BC / 2 = 5 cm.' }
              },
              {
                text: { vi: '10 cm', en: '10 cm' },
                feedback: { vi: '10 cm là độ dài cả cạnh huyền BC; trung tuyến AM chỉ bằng một nửa.', en: '10 cm is the full hypotenuse; median AM is half of it.' }
              },
              {
                text: { vi: '20 cm', en: '20 cm' },
                feedback: { vi: 'Trung tuyến AM bằng nửa cạnh huyền, không phải gấp đôi.', en: 'Median AM is half the hypotenuse, not double.' }
              }
            ]
          },
          {
            id: 'm8rr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan kết luận: “Hình bình hành ABCD có hai đường chéo AC = BD nên ABCD là hình vuông.” Lỗi sai của Lan là gì?',
              en: 'Lan concludes: “Parallelogram ABCD has AC = BD, so ABCD is a square.” What is Lan’s error?'
            },
            explain: {
              vi: 'Hình bình hành có hai đường chéo bằng nhau mới đủ kết luận là hình chữ nhật. Muốn là hình vuông cần thêm hai cạnh kề bằng nhau hoặc AC ⊥ BD.',
              en: 'A parallelogram with equal diagonals is only guaranteed to be a rectangle. A square also requires equal adjacent sides or AC ⊥ BD.'
            },
            options: [
              {
                text: { vi: 'Mới đủ kết luận là hình chữ nhật; muốn là hình vuông cần thêm hai cạnh kề bằng nhau hoặc AC ⊥ BD', en: 'That only proves a rectangle; a square also needs equal adjacent sides or AC ⊥ BD' },
                correct: true,
                feedback: { vi: 'Chính xác! Đừng nhảy cóc từ hình chữ nhật sang hình vuông.', en: 'Spot on! Do not jump straight from rectangle to square.' }
              },
              {
                text: { vi: 'Hình bình hành có AC = BD chỉ là hình thoi chứ không có góc vuông', en: 'A parallelogram with AC = BD is only a rhombus' },
                feedback: { vi: 'AC = BD là dấu hiệu của hình chữ nhật, còn AC ⊥ BD mới là dấu hiệu của hình thoi.', en: 'AC = BD tests for a rectangle, whereas AC ⊥ BD tests for a rhombus.' }
              },
              {
                text: { vi: 'Lan hoàn toàn đúng vì mọi hình bình hành có AC = BD đều là hình vuông', en: 'Lan is right because every parallelogram with AC = BD is a square' },
                feedback: { vi: 'Hình chữ nhật 8 cm × 6 cm có AC = BD = 10 cm nhưng không phải hình vuông.', en: 'An 8 cm × 6 cm rectangle has AC = BD = 10 cm yet is not a square.' }
              }
            ]
          },
          {
            id: 'm8rr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu một hình thoi có thêm một góc vuông (hoặc hai đường chéo bằng nhau), nó trở thành hình gì?',
              en: 'If a rhombus gains one right angle (or equal diagonals), what shape does it become?'
            },
            explain: {
              vi: 'Hình thoi đã có 4 cạnh bằng nhau; thêm 1 góc vuông (hoặc AC = BD) thì đủ cả 4 góc vuông và 4 cạnh bằng nhau nên trở thành hình vuông.',
              en: 'A rhombus already has 4 equal sides; adding a right angle (or AC = BD) gives 4 right angles too, making it a square.'
            },
            options: [
              {
                text: { vi: 'Hình vuông', en: 'A square' },
                correct: true,
                feedback: { vi: 'Đúng! Hình thoi có thêm một góc vuông hoặc hai đường chéo bằng nhau là hình vuông.', en: 'Correct! A rhombus with a right angle or equal diagonals is a square.' }
              },
              {
                text: { vi: 'Hình thang cân không có góc vuông', en: 'A non-right isosceles trapezoid' },
                feedback: { vi: 'Hình thoi đã là hình bình hành 4 cạnh bằng nhau; thêm góc vuông sẽ tạo 4 góc vuông.', en: 'Adding a right angle to a rhombus forces all four angles to 90°.' }
              },
              {
                text: { vi: 'Hình chữ nhật có hai cạnh kề khác nhau', en: 'A non-square rectangle' },
                feedback: { vi: 'Bốn cạnh của hình thoi vốn đã bằng nhau nên hai cạnh kề không thể khác nhau.', en: 'A rhombus already has all four sides equal.' }
              }
            ]
          },
          {
            id: 'm8rr-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tứ giác ABCD có AB = BC = CD = DA và AC = BD. Phân loại chính xác nhất của ABCD là gì?',
              en: 'Quadrilateral ABCD has AB = BC = CD = DA and AC = BD. What is the most exact classification of ABCD?'
            },
            explain: {
              vi: 'Bốn cạnh bằng nhau nên ABCD là hình thoi; hình thoi có thêm hai đường chéo bằng nhau (AC = BD) là hình vuông.',
              en: 'Four equal sides make ABCD a rhombus; a rhombus with equal diagonals (AC = BD) is a square.'
            },
            options: [
              {
                text: { vi: 'Hình vuông', en: 'Square' },
                correct: true,
                feedback: { vi: 'Chuẩn! Kết hợp 4 cạnh bằng nhau (hình thoi) và AC = BD cho ra hình vuông.', en: 'Right! Four equal sides plus AC = BD yield a square.' }
              },
              {
                text: { vi: 'Chỉ là hình thoi, chưa chắc có góc vuông', en: 'Only a rhombus, right angles not guaranteed' },
                feedback: { vi: 'Đã có thêm AC = BD nên hình thoi đó chắc chắn có 4 góc vuông.', en: 'Adding AC = BD guarantees four right angles.' }
              },
              {
                text: { vi: 'Chỉ là hình thang cân', en: 'Only an isosceles trapezoid' },
                feedback: { vi: 'Bốn cạnh bằng nhau mạnh hơn nhiều so với điều kiện hình thang cân.', en: 'Four equal sides is much stronger than an isosceles trapezoid.' }
              }
            ]
          },
          {
            id: 'm8rr-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hình chữ nhật ABCD tỉ lệ 8 cm x 6 cm với đường chéo AC chia thành tam giác vuông ABC',
                en: '8 cm by 6 cm rectangle ABCD with diagonal AC forming right triangle ABC'
              }
            },
            prompt: {
              vi: 'Kết nối định lí Pythagore: hình chữ nhật ABCD có AB = 8 cm và BC = 6 cm. Độ dài hai đường chéo AC và BD bằng bao nhiêu?',
              en: 'Connecting the Pythagorean theorem: rectangle ABCD has AB = 8 cm and BC = 6 cm. How long are diagonals AC and BD?'
            },
            explain: {
              vi: 'Tam giác ABC vuông tại B nên AC² = 8² + 6² = 64 + 36 = 100 ⇒ AC = 10 cm. Hai đường chéo hình chữ nhật bằng nhau nên BD = AC = 10 cm.',
              en: 'In right ΔABC, AC² = 8² + 6² = 100 ⇒ AC = 10 cm. Equal rectangle diagonals give BD = AC = 10 cm.'
            },
            options: [
              {
                text: { vi: 'AC = BD = 10 cm', en: 'AC = BD = 10 cm' },
                correct: true,
                feedback: { vi: 'Chính xác! Bộ ba Pythagore (6, 8, 10) cho AC = BD = 10 cm.', en: 'Correct! The (6, 8, 10) Pythagorean triple gives AC = BD = 10 cm.' }
              },
              {
                text: { vi: 'AC = BD = 14 cm', en: 'AC = BD = 14 cm' },
                feedback: { vi: '8 + 6 = 14 cm là tổng hai cạnh góc vuông, lớn hơn cạnh huyền AC.', en: '8 + 6 = 14 cm is the sum of the legs, longer than hypotenuse AC.' }
              },
              {
                text: { vi: 'AC = 10 cm và BD = 12 cm', en: 'AC = 10 cm and BD = 12 cm' },
                feedback: { vi: 'Hai đường chéo hình chữ nhật luôn bằng nhau nên BD cũng bằng 10 cm.', en: 'Rectangle diagonals are always equal, so BD is also 10 cm.' }
              }
            ]
          },
          {
            id: 'm8rr-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tính chất đường chéo nào đúng với mọi hình thoi nhưng không đúng với hình bình hành thường?',
              en: 'Which diagonal property holds for every rhombus but not for a general parallelogram?'
            },
            explain: {
              vi: 'Mọi hình bình hành đều có hai đường chéo cắt nhau tại trung điểm; riêng hình thoi có thêm tính chất hai đường chéo vuông góc và là phân giác các góc.',
              en: 'All parallelograms have bisecting diagonals; rhombuses specifically add perpendicular diagonals that bisect vertex angles.'
            },
            options: [
              {
                text: { vi: 'Vuông góc với nhau và là tia phân giác các góc', en: 'Perpendicular and bisecting the vertex angles' },
                correct: true,
                feedback: { vi: 'Đúng! Đây là đặc trưng nổi bật của hình thoi.', en: 'Correct! That is the signature property of a rhombus.' }
              },
              {
                text: { vi: 'Luôn bằng nhau về độ dài', en: 'Always equal in length' },
                feedback: { vi: 'Hai đường chéo hình thoi nói chung khác nhau (chỉ bằng nhau khi là hình vuông).', en: 'Rhombus diagonals are equal only when it is a square.' }
              },
              {
                text: { vi: 'Cắt nhau tại trung điểm mỗi đường', en: 'Bisect each other' },
                feedback: { vi: 'Tính chất này đúng với mọi hình bình hành, không riêng gì hình thoi.', en: 'That property already holds for every parallelogram.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng dấu hiệu nhận biết hình chữ nhật và tính chất hình thoi kết hợp định lí Pythagore vào thực tế.',
          en: 'Apply rectangle tests and rhombus properties with Pythagoras to real-world tasks.'
        },
        questions: [
          {
            id: 'm8rr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Thợ mộc đóng khung cửa ABCD có AB = CD = 90 cm và AD = BC = 200 cm, sau đó đo hai đường chéo thấy AC = BD ≈ 219 cm. Vì sao thợ mộc biết chắc khung đã vuông góc?',
              en: 'A carpenter builds doorframe ABCD with AB = CD = 90 cm and AD = BC = 200 cm, then measures AC = BD ≈ 219 cm. Why is the frame guaranteed square-cornered?'
            },
            explain: {
              vi: 'AB = CD và AD = BC chứng tỏ ABCD là hình bình hành; thêm AC = BD nên theo dấu hiệu nhận biết, ABCD là hình chữ nhật (bốn góc 90°).',
              en: 'Equal opposite sides make ABCD a parallelogram; adding AC = BD makes it a rectangle with four 90° angles.'
            },
            options: [
              {
                text: { vi: 'Cạnh đối bằng nhau nên là hình bình hành; thêm AC = BD nên là hình chữ nhật (4 góc 90°)', en: 'Equal opposite sides make a parallelogram; adding AC = BD makes a rectangle (four 90° angles)' },
                correct: true,
                feedback: { vi: 'Chính xác! Đây là mẹo kiểm tra vuông góc cực chuẩn trong nghề mộc và xây dựng.', en: 'Correct! That is the standard carpentry check for square corners.' }
              },
              {
                text: { vi: 'Vì bốn cạnh khung cửa đều bằng nhau nên là hình vuông', en: 'Because all four frame sides are equal, making a square' },
                feedback: { vi: 'Khung cửa có 90 cm ≠ 200 cm nên là hình chữ nhật, không phải hình vuông.', en: '90 cm ≠ 200 cm, so the frame is a rectangle, not a square.' }
              },
              {
                text: { vi: 'Vì hai đường chéo luôn vuông góc với nhau', en: 'Because the two diagonals are perpendicular' },
                feedback: { vi: 'Đường chéo hình chữ nhật 90 × 200 không vuông góc với nhau.', en: 'Diagonals of a 90 × 200 rectangle are not perpendicular.' }
              }
            ]
          },
          {
            id: 'm8rr-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một khung diều hình thoi ABCD có hai đường chéo AC = 12 cm và BD = 16 cm cắt nhau tại O. Hãy tính độ dài mỗi cạnh của khung diều và nêu rõ hai tính chất đường chéo hình thoi đã dùng.',
              en: 'A rhombus kite frame ABCD has diagonals AC = 12 cm and BD = 16 cm intersecting at O. Compute each side length and state the two rhombus diagonal properties used.'
            },
            explain: {
              vi: 'Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm nên OA = 6 cm, OB = 8 cm, góc AOB = 90°. Theo Pythagore: AB = √(6² + 8²) = 10 cm.',
              en: 'Rhombus diagonals bisect each other perpendicularly, giving OA = 6 cm, OB = 8 cm, ∠AOB = 90°. By Pythagoras, AB = √(6² + 8²) = 10 cm.'
            },
            model: {
              vi: 'Vì ABCD là hình thoi nên hai đường chéo AC và BD vuông góc nhau tại trung điểm O mỗi đường: OA = 12 : 2 = 6 cm, OB = 16 : 2 = 8 cm và ΔAOB vuông tại O. Theo định lí Pythagore: AB = √(6² + 8²) = √100 = 10 cm. Vậy mỗi cạnh khung diều dài 10 cm.',
              en: 'Because ABCD is a rhombus, diagonals AC and BD bisect each other perpendicularly at O: OA = 6 cm, OB = 8 cm, and ΔAOB is right-angled at O. By Pythagoras, AB = √(6² + 8²) = 10 cm, so each side is 10 cm.'
            },
            points: [
              { vi: 'Nêu 2 tính chất: hai đường chéo cắt nhau tại trung điểm mỗi đường và vuông góc với nhau.', en: 'State both properties: diagonals bisect each other and are perpendicular.' },
              { vi: 'Tính đúng OA = 6 cm và OB = 8 cm.', en: 'Compute OA = 6 cm and OB = 8 cm.' },
              { vi: 'Áp dụng Pythagore ra đúng mỗi cạnh dài 10 cm.', en: 'Apply Pythagoras to get each side = 10 cm.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8rr-r1',
            front: { vi: 'Tính chất đường chéo hình chữ nhật và hệ quả trong tam giác vuông?', en: 'Rectangle diagonal property and right-triangle corollary?' },
            back: { vi: 'Hai đường chéo bằng nhau và cắt nhau tại trung điểm; trung tuyến ứng với cạnh huyền tam giác vuông bằng nửa cạnh huyền.', en: 'Diagonals are equal and bisect each other; the median to a right triangle’s hypotenuse equals half the hypotenuse.' }
          },
          {
            id: 'm8rr-r2',
            front: { vi: 'Hai dấu hiệu nhận biết hình chữ nhật từ hình bình hành?', en: 'Two tests for a rectangle from a parallelogram?' },
            back: { vi: 'Hình bình hành có một góc vuông, HOẶC có hai đường chéo bằng nhau.', en: 'A parallelogram with one right angle, OR with equal diagonals.' }
          },
          {
            id: 'm8rr-r3',
            front: { vi: 'Tính chất đặc trưng của hai đường chéo hình thoi?', en: 'Signature properties of rhombus diagonals?' },
            back: { vi: 'Vuông góc với nhau tại trung điểm mỗi đường và là đường phân giác các góc của hình thoi.', en: 'Perpendicular bisectors of each other and angle bisectors of the vertex angles.' }
          },
          {
            id: 'm8rr-r4',
            front: { vi: 'Ba dấu hiệu nhận biết hình thoi từ hình bình hành?', en: 'Three tests for a rhombus from a parallelogram?' },
            back: { vi: 'Có hai cạnh kề bằng nhau, HOẶC hai đường chéo vuông góc, HOẶC một đường chéo là phân giác một góc.', en: 'Two equal adjacent sides, OR perpendicular diagonals, OR one diagonal bisecting an angle.' }
          },
          {
            id: 'm8rr-r5',
            front: { vi: 'Vì sao hình vuông mang đủ tính chất của cả hình chữ nhật và hình thoi?', en: 'Why does a square inherit all properties of both rectangles and rhombuses?' },
            back: { vi: 'Vì hình vuông có 4 góc vuông (là hình chữ nhật) và 4 cạnh bằng nhau (là hình thoi).', en: 'Because a square has 4 right angles (rectangle) and 4 equal sides (rhombus).' }
          },
          {
            id: 'm8rr-r6',
            front: { vi: 'Cách nhanh nhận biết hình vuông từ hình chữ nhật hoặc hình thoi?', en: 'Quick ways to prove a square from a rectangle or a rhombus?' },
            back: { vi: 'Hình chữ nhật có 2 cạnh kề bằng nhau / AC ⊥ BD / đường chéo là phân giác; hoặc hình thoi có 1 góc vuông / AC = BD.', en: 'Rectangle + equal adjacent sides / AC ⊥ BD / angle bisector; or Rhombus + right angle / AC = BD.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
