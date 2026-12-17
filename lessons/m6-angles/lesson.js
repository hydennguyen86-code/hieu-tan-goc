/* Lesson: m6-angles — Góc và số đo góc (Toán 6 KNTT · Chương VIII Bài 36–37). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  function pt(cx, cy, r, deg) {
    var rad = (deg * Math.PI) / 180;
    return { x: +(cx + r * Math.cos(rad)).toFixed(1), y: +(cy - r * Math.sin(rad)).toFixed(1) };
  }

  /* Hook figure (distinct from all why-chain figures): two exact 45-deg angles, short sides (58px) vs long sides (116px). */
  var h1 = pt(48, 128, 58, 45);
  var h1a = pt(48, 128, 26, 45);
  var h2 = pt(214, 128, 116, 45);
  var h2a = pt(214, 128, 26, 45);
  var picHook = card([
    /* Left 45 deg angle (short rays = 58 px) */
    '<line x1="48" y1="128" x2="106" y2="128" stroke="#1d4ed8" stroke-width="3"/>',
    '<line x1="48" y1="128" x2="' + h1.x + '" y2="' + h1.y + '" stroke="#1d4ed8" stroke-width="3"/>',
    '<path d="M 74 128 A 26 26 0 0 0 ' + h1a.x + ' ' + h1a.y + '" fill="none" stroke="#dc2626" stroke-width="2.4"/>',
    '<circle cx="48" cy="128" r="4.5" fill="#1d4ed8"/>',
    '<text x="40" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">A</text>',
    '<text x="98" y="114" font-size="18" font-weight="700" fill="#dc2626">45°</text>',

    /* Right 45 deg angle (long rays = 116 px, 2x longer) */
    '<line x1="214" y1="128" x2="330" y2="128" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="214" y1="128" x2="' + h2.x + '" y2="' + h2.y + '" stroke="#0f766e" stroke-width="3"/>',
    '<path d="M 240 128 A 26 26 0 0 0 ' + h2a.x + ' ' + h2a.y + '" fill="none" stroke="#dc2626" stroke-width="2.4"/>',
    '<circle cx="214" cy="128" r="4.5" fill="#0f766e"/>',
    '<text x="206" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">B</text>',
    '<text x="264" y="114" font-size="18" font-weight="700" fill="#dc2626">?°</text>',

    T(200, 180, 'Cạnh góc B dài gấp đôi: B lớn hơn?', 'B has 2× longer rays: is B bigger?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 218);

  /* Chain 1: Angle vertex O, sides Ox, Oy (55 deg exact), interior point M, exterior point N. */
  var p1y = pt(64, 128, 114, 55);
  var p1a = pt(64, 128, 28, 55);
  var p1M = pt(64, 128, 68, 26);
  var picParts = card([
    '<line x1="64" y1="128" x2="188" y2="128" stroke="#1d4ed8" stroke-width="2.8"/>',
    '<line x1="64" y1="128" x2="' + p1y.x + '" y2="' + p1y.y + '" stroke="#1d4ed8" stroke-width="2.8"/>',
    '<path d="M 92 128 A 28 28 0 0 0 ' + p1a.x + ' ' + p1a.y + '" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<circle cx="64" cy="128" r="5" fill="#1d4ed8"/>',
    '<circle cx="' + p1M.x + '" cy="' + p1M.y + '" r="5.5" fill="#15803d"/>',
    '<circle cx="46" cy="54" r="5.5" fill="#dc2626"/>',

    '<text x="50" y="148" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">O</text>',
    '<text x="196" y="134" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">x</text>',
    '<text x="' + (p1y.x + 8) + '" y="' + (p1y.y + 4) + '" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>',
    '<text x="' + (p1M.x + 12) + '" y="' + (p1M.y + 6) + '" font-size="18" font-weight="700" fill="#15803d">M</text>',
    '<text x="30" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">N</text>',

    '<rect x="218" y="22" width="170" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>',
    T(303, 50, 'Đỉnh O; Ox, Oy', 'Vertex O; Ox, Oy', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(303, 102, 'M trong, N ngoài', 'M inside, N out', { size: 18, weight: 700, fill: '#065f46' }),

    T(200, 178, 'Kí hiệu: góc xOy (hoặc yOx)', 'Notation: angle xOy (or yOx)', { size: 18, fill: '#334155' })
  ].join(''), 214);

  /* Chain 2: Protractor reading 60 deg (not 120 deg) from right-side 0 mark. */
  var pr60 = pt(200, 134, 96, 60);
  var picProtractor = card([
    /* Protractor semicircle radius 92 centered at (200, 134) */
    '<path d="M 108 134 A 92 92 0 0 1 292 134 Z" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="2"/>',
    '<line x1="200" y1="134" x2="316" y2="134" stroke="#1d4ed8" stroke-width="3"/>',
    '<line x1="200" y1="134" x2="' + pr60.x + '" y2="' + pr60.y + '" stroke="#dc2626" stroke-width="3"/>',
    '<circle cx="200" cy="134" r="5" fill="#0f172a"/>',

    '<text x="200" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    '<text x="312" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">0°</text>',
    '<text x="92" y="156" text-anchor="middle" font-size="18" fill="#64748b">180°</text>',
    '<text x="200" y="34" text-anchor="middle" font-size="18" fill="#92400e">90°</text>',
    '<text x="' + (pr60.x + 26) + '" y="' + (pr60.y + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">60°</text>',

    T(200, 186, 'Đọc đúng vòng bắt đầu từ vạch 0°!', 'Read the scale starting from 0°!', { size: 18, weight: 700, fill: '#991b1b' })
  ].join(''), 222);

  /* Chain 3: Four special angle kinds drawn to exact trig angles: 45, 90, 130, 180. */
  var t45 = pt(26, 94, 52, 45);
  var t130 = pt(246, 94, 46, 130);
  var picTypes = card([
    /* Acute 45° */
    '<line x1="26" y1="94" x2="78" y2="94" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<line x1="26" y1="94" x2="' + t45.x + '" y2="' + t45.y + '" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<text x="52" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">45°</text>',
    T(52, 148, 'Nhọn', 'Acute', { size: 18, fill: '#334155' }),

    /* Right 90° */
    '<line x1="122" y1="94" x2="174" y2="94" stroke="#0f766e" stroke-width="2.6"/>',
    '<line x1="122" y1="94" x2="122" y2="42" stroke="#0f766e" stroke-width="2.6"/>',
    '<rect x="122" y="80" width="14" height="14" fill="none" stroke="#0f766e" stroke-width="2"/>',
    '<text x="148" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">90°</text>',
    T(148, 148, 'Vuông', 'Right', { size: 18, fill: '#334155' }),

    /* Obtuse 130° */
    '<line x1="246" y1="94" x2="292" y2="94" stroke="#d97706" stroke-width="2.6"/>',
    '<line x1="246" y1="94" x2="' + t130.x + '" y2="' + t130.y + '" stroke="#d97706" stroke-width="2.6"/>',
    '<text x="252" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#b45309">130°</text>',
    T(252, 148, 'Tù', 'Obtuse', { size: 18, fill: '#334155' }),

    /* Straight 180° */
    '<line x1="312" y1="94" x2="386" y2="94" stroke="#dc2626" stroke-width="2.6"/>',
    '<circle cx="349" cy="94" r="4.5" fill="#dc2626"/>',
    '<text x="349" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">180°</text>',
    T(349, 148, 'Bẹt', 'Straight', { size: 18, fill: '#334155' })
  ].join(''), 186);

  /* Chain 4: Ordering and comparing angles by degree measure. */
  var picCompare = card([
    '<rect x="16" y="12" width="368" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 36, 'So sánh góc qua số đo độ', 'Compare angles by degree measure', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 84, '0° < Nhọn < 90° < Tù < 180°', '0° < Acute < 90° < Obtuse < 180°', { size: 18, weight: 700, fill: '#0f172a' }),

    '<rect x="16" y="128" width="368" height="106" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 152, 'Độ dài cạnh không đổi số đo', 'Ray length never changes angle', { size: 18, weight: 700, fill: '#065f46' }),
    T(200, 200, 'Mỗi góc có số đo 0° đến 180°', 'Every angle is 0° to 180°', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 246);

  /* Connect figure (m6an-p6): Straight angle 180 deg split by ray Oz at 60 deg (preview of m7-angles linear pair). */
  var c60 = pt(200, 126, 92, 60);
  var picConnect = card([
    '<line x1="68" y1="126" x2="332" y2="126" stroke="#1d4ed8" stroke-width="3"/>',
    '<line x1="200" y1="126" x2="' + c60.x + '" y2="' + c60.y + '" stroke="#dc2626" stroke-width="3"/>',
    '<circle cx="200" cy="126" r="5" fill="#0f172a"/>',
    '<text x="64" y="148" text-anchor="middle" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>',
    '<text x="200" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    '<text x="336" y="148" text-anchor="middle" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">x</text>',
    '<text x="' + (c60.x + 12) + '" y="' + (c60.y + 6) + '" font-size="18" font-style="italic" font-weight="700" fill="#dc2626">z</text>',
    '<text x="246" y="106" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">60°</text>',
    '<text x="150" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">120°</text>',

    T(200, 180, 'Góc bẹt 180° = 60° + 120° (lớp 7)', 'Straight 180° = 60° + 120° (Gr. 7)', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 216);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Cấu tạo góc & điểm trong', 'Angle parts & interior', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, '2 tia chung gốc O; cạnh ≠ điểm trong', '2 rays from O; sides ≠ interior', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 136, 'Đo góc bằng thước đo độ', 'Measuring with a protractor', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 176, 'Tâm trùng đỉnh; đọc vòng từ 0°', 'Center on vertex; read from 0°', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 238, 'Bốn loại góc đặc biệt', 'Four special angle types', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 278, 'Nhọn (<90°), Vuông, Tù, Bẹt (180°)', 'Acute (<90°), Right, Obtuse, 180°', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-angles',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vẽ hai cạnh của góc dài gấp đôi thì góc có lớn lên không, và làm sao không bao giờ đọc nhầm vòng trong – vòng ngoài của thước đo góc?',
      en: 'Does doubling the ray lengths make an angle bigger, and how do you avoid reading the wrong protractor scale?'
    },
    terms: [
      { vi: 'góc, đỉnh và cạnh của góc', en: 'angle, vertex and sides' },
      { vi: 'điểm trong của góc', en: 'interior point of an angle' },
      { vi: 'số đo góc (độ)', en: 'angle measure (degrees)' },
      { vi: 'góc nhọn, vuông, tù, bẹt', en: 'acute, right, obtuse, straight angles' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CCTL', verified: '2026-12-17', title: { vi: 'Dùng thước đo góc', en: 'Using a protractor' }, url: 'https://www.youtube.com/watch?v=7mA6l16Bum4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Số đo góc', en: 'Measuring angles' }, url: 'https://www.youtube.com/watch?v=MoyxkvZuh1o' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Góc', en: 'Angles' }, url: 'https://www.youtube.com/watch?v=Sxcs3ZVOXDs' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How to use a protractor to measure angles', en: 'How to use a protractor to measure angles' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+a+protractor+to+measure+angles'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Acute right obtuse and straight angles explained', en: 'Acute right obtuse and straight angles explained' },
        url: 'https://www.youtube.com/results?search_query=acute+right+obtuse+straight+angles+geometry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Góc A có số đo 45°. Ở bên cạnh, góc B mở rộng đúng bằng góc A nhưng hai tia cạnh được vẽ dài gấp đôi góc A.',
          en: 'Angle A measures 45°. Beside it, angle B opens the exact same amount as A, but its two rays are drawn twice as long.'
        },
        prompt: {
          vi: 'Số đo của góc B so với góc A như thế nào?',
          en: 'How does the measure of angle B compare to angle A?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai góc 45 độ giống hệt độ mở nhưng góc B có hai cạnh vẽ dài gấp đôi góc A',
            en: 'Two 45-degree angles with identical opening where angle B has rays twice as long as angle A'
          }
        },
        options: [
          { text: { vi: 'Góc B bằng 90° vì cạnh dài gấp đôi nên góc lớn gấp đôi', en: 'Angle B is 90° because doubling the sides doubles the angle' } },
          { text: { vi: 'Góc B vẫn bằng 45° vì độ lớn góc chỉ phụ thuộc độ mở giữa hai tia', en: 'Angle B is still 45° because angle size depends only on the opening between rays' } },
          { text: { vi: 'Góc B nhỏ hơn 45° vì hai tia dài ra nhìn hẹp hơn', en: 'Angle B is under 45° because longer rays look narrower' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Chính xác là 45°! Hai cạnh của góc là hai tia kéo dài vô tận, nên đoạn vẽ dài hay ngắn không hề làm thay đổi độ mở — số đo góc B vẫn đúng bằng 45°.',
          en: 'It is still 45°! An angle’s sides are rays that extend forever, so how long you draw them never changes the opening — angle B still measures 45°.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo thanh trượt để xoay tia Oy trên thước đo góc, quan sát số đo độ và xem góc đổi qua các loại nhọn, vuông, tù, bẹt.',
          en: 'Drag the slider to rotate ray Oy on the protractor, watch the degree measure, and see the angle switch between acute, right, obtuse, and straight.'
        },
        widget: 'm6-angles/protractor-lab',
        tasks: [
          {
            id: 'make-right',
            text: { vi: 'Xoay tia Oy về đúng góc vuông (90°) và quan sát kí hiệu ô vuông.', en: 'Rotate ray Oy to an exact right angle (90°) and spot the square mark.' },
            auto: true
          },
          {
            id: 'make-obtuse',
            text: { vi: 'Xoay tia Oy sang góc tù (lớn hơn 90° và nhỏ hơn 180°).', en: 'Rotate ray Oy into an obtuse angle (between 90° and 180°).' },
            auto: true
          },
          {
            id: 'make-straight',
            text: { vi: 'Xoay tia Oy tới 180° để tạo góc bẹt (hai tia đối nhau).', en: 'Rotate ray Oy to 180° to form a straight angle (opposite rays).' },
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
                  vi: 'Góc là hình gồm hai tia chung gốc (đỉnh O, hai cạnh Ox, Oy). Điểm trên cạnh không phải điểm trong.',
                  en: 'An angle consists of two rays sharing origin O (vertex and sides). Points on the sides are not interior points.'
                },
                svg: picParts,
                alt: { vi: 'Đỉnh O, hai cạnh Ox Oy, điểm trong M và điểm ngoài N của góc', en: 'Vertex O, sides Ox Oy, interior point M, and exterior point N' }
              },
              {
                text: {
                  vi: 'Đo góc: đặt tâm thước trùng đỉnh O, một cạnh qua vạch 0°, đọc số đo trên đúng vòng bắt đầu từ 0°.',
                  en: 'Place protractor center on vertex O, align one side with 0°, and read along the scale starting at 0°.'
                },
                svg: picProtractor,
                alt: { vi: 'Đặt thước đo góc đo góc 60 độ đọc từ vạch 0 độ bên phải', en: 'Protractor measuring a 60-degree angle starting from 0 degrees on the right' }
              },
              {
                text: {
                  vi: 'Phân loại: góc nhọn (0° < α < 90°), góc vuông (90°), góc tù (90° < α < 180°), góc bẹt (180°).',
                  en: 'Types: acute (0° < α < 90°), right (90°), obtuse (90° < α < 180°), straight (180°).'
                },
                svg: picTypes,
                alt: { vi: 'Minh hoạ đúng tỉ lệ bốn loại góc: 45 độ nhọn, 90 độ vuông, 130 độ tù và 180 độ bẹt', en: 'Scale drawings of acute 45°, right 90°, obtuse 130°, and straight 180° angles' }
              },
              {
                text: {
                  vi: 'Mỗi góc có số đo không vượt quá 180°; ta so sánh hai góc bằng cách so sánh số đo của chúng.',
                  en: 'Every angle measures at most 180°; we compare two angles by comparing their degree measures.'
                },
                svg: picCompare,
                alt: { vi: 'Thứ tự tăng dần số đo các góc đặc biệt và tính bất biến theo độ dài cạnh', en: 'Ascending order of special angles and independence of ray length' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Hai lỗi phổ biến nhất: (1) đọc nhầm vòng trong và vòng ngoài trên thước đo góc (nhìn ước lượng nhọn hay tù trước khi chốt số!); (2) nghĩ vẽ cạnh dài hơn thì góc lớn hơn.',
              en: 'Two top traps: (1) reading the wrong protractor scale (always eyeball acute vs obtuse first!); (2) thinking longer drawn rays make a larger angle.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6an-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cho các góc có số đo 63°; 90°; 135°; 180°. Góc nào là góc tù?',
                en: 'Given angles measuring 63°, 90°, 135°, and 180°, which one is an obtuse angle?'
              },
              explain: {
                vi: 'Góc tù có số đo lớn hơn 90° và nhỏ hơn 180°. Trong bốn góc đã cho, chỉ có 135° thoả mãn 90° < 135° < 180°.',
                en: 'An obtuse angle lies strictly between 90° and 180°. Only 135° satisfies 90° < 135° < 180°.'
              },
              options: [
                {
                  text: { vi: '63°', en: '63°' },
                  feedback: { vi: '63° nhỏ hơn 90° nên là góc nhọn.', en: '63° is less than 90°, so it is acute.' }
                },
                {
                  text: { vi: '135°', en: '135°' },
                  correct: true,
                  feedback: { vi: 'Chính xác! 90° < 135° < 180° nên đây là góc tù.', en: 'Exact! 90° < 135° < 180° makes it an obtuse angle.' }
                },
                {
                  text: { vi: '180°', en: '180°' },
                  feedback: { vi: '180° là góc bẹt (hai tia đối nhau), không phải góc tù.', en: '180° is a straight angle (opposite rays), not obtuse.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt cấu tạo góc, cách đo bằng thước đo độ và bốn loại góc đặc biệt', en: 'Summary of angle parts, protractor use, and four special angle types' }
        },
        keyPoints: [
          {
            text: { vi: 'Góc gồm hai tia chung gốc; hai tia đối nhau tạo góc bẹt.', en: 'An angle is two rays from one vertex; opposite rays form a straight angle.' },
            svg: picParts,
            alt: { vi: 'Đỉnh, cạnh và điểm trong của góc', en: 'Vertex, sides and interior point' }
          },
          {
            text: { vi: 'Đặt tâm thước trùng đỉnh O và đọc đúng vòng từ vạch 0°.', en: 'Align protractor center on O and read from the 0° scale.' },
            svg: picProtractor,
            alt: { vi: 'Đo góc bằng thước đo độ', en: 'Using a protractor' }
          },
          {
            text: { vi: 'Nhọn < 90°; Vuông = 90°; 90° < Tù < 180°; Bẹt = 180°.', en: 'Acute < 90°; Right = 90°; 90° < Obtuse < 180°; Straight = 180°.' },
            svg: picTypes,
            alt: { vi: 'Bốn loại góc đặc biệt', en: 'Four special angles' }
          },
          {
            text: { vi: 'Số đo góc chỉ phụ thuộc độ mở, không phụ thuộc độ dài cạnh.', en: 'Angle measure depends only on opening, never on drawn ray length.' },
            svg: picCompare,
            alt: { vi: 'So sánh số đo góc', en: 'Comparing angle measures' }
          }
        ],
        links: [
          {
            lesson: 'm6-lines',
            note: {
              vi: 'Góc được tạo từ hai tia chung gốc, và góc bẹt 180° chính là hai tia đối nhau từ bài trước.',
              en: 'Angles are built from two rays sharing an origin, and a 180° straight angle is a pair of opposite rays.'
            }
          },
          {
            lesson: 'm7-angles',
            note: {
              vi: 'Sang lớp 7, em sẽ học tiếp hai góc kề bù (tổng bằng góc bẹt 180°) và hai góc đối đỉnh.',
              en: 'In Grade 7, you will build on this with supplementary linear pairs (summing to 180°) and vertical angles.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6an-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Trên mặt đồng hồ, mỗi khoảng giữa hai số liên tiếp ứng với góc 30°. Lúc đúng 4 giờ, góc tạo bởi kim giờ và kim phút bằng bao nhiêu độ và là góc gì?',
              en: 'On a clock face, each hour gap spans 30°. At exactly 4:00, what is the angle between the hour and minute hands, and what kind is it?'
            },
            explain: {
              vi: 'Lúc 4 giờ, hai kim cách nhau 4 khoảng: 4 × 30° = 120°. Vì 90° < 120° < 180° nên đây là góc tù.',
              en: 'At 4:00, the hands span 4 gaps: 4 × 30° = 120°. Since 90° < 120° < 180°, it is obtuse.'
            },
            options: [
              {
                text: { vi: '120° — góc tù', en: '120° — obtuse angle' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 4 × 30° = 120°, lớn hơn 90° và nhỏ hơn 180°.', en: 'Spot on! 4 × 30° = 120°, between 90° and 180°.' }
              },
              {
                text: { vi: '90° — góc vuông', en: '90° — right angle' },
                feedback: { vi: '90° ứng với 3 giờ (3 × 30°), còn 4 giờ mở rộng hơn góc vuông.', en: '90° is at 3:00 (3 × 30°); 4:00 opens wider than a right angle.' }
              },
              {
                text: { vi: '40° — góc nhọn', en: '40° — acute angle' },
                feedback: { vi: 'Mỗi khoảng giờ là 30° (360° : 12), không phải 10°.', en: 'Each hour gap is 30° (360° : 12), not 10°.' }
              }
            ]
          },
          {
            id: 'm6an-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Đo một góc nhọn xOy, Nam đặt tia Ox trùng vạch 0° ở vòng trong. Thấy tia Oy đi qua vạch 60° (vòng trong) và 120° (vòng ngoài), Nam ghi xOy = 120°. Nam sai ở đâu?',
              en: 'Measuring an acute angle xOy, Nam aligns Ox with 0° on the inner scale. Seeing Oy at 60° (inner) and 120° (outer), Nam writes 120°. What is Nam’s mistake?'
            },
            explain: {
              vi: 'Nam đặt vạch 0° ở vòng trong nhưng lại đọc kết quả ở vòng ngoài. Đọc đúng vòng trong thì góc xOy = 60° (khớp với việc đây là góc nhọn).',
              en: 'Nam started at 0° on the inner scale but read from the outer scale. Reading the inner scale gives 60° (matching an acute angle).'
            },
            options: [
              {
                text: { vi: 'Nam đọc nhầm sang vòng ngoài; số đo đúng là 60°', en: 'Nam read the outer scale by mistake; the true measure is 60°' },
                correct: true,
                feedback: { vi: 'Bắt lỗi trúng phóc! Nhìn mắt đã thấy góc nhọn nên số đo không thể là 120°.', en: 'Great catch! Eyeballing shows it is acute, so 120° is immediately impossible.' }
              },
              {
                text: { vi: 'Nam phải lấy trung bình cộng (60° + 120°) : 2 = 90°', en: 'Nam should average (60° + 120°) : 2 = 90°' },
                feedback: { vi: 'Hai vòng luôn có tổng bằng 180°; chỉ cần đọc đúng vòng bắt đầu từ vạch 0°.', en: 'The two scales always sum to 180°; simply read the scale starting at 0°.' }
              },
              {
                text: { vi: 'Thước đo góc bị in ngược nên không đo được góc này', en: 'The protractor is printed backwards and cannot measure this angle' },
                feedback: { vi: 'Mọi thước đo góc chuẩn đều có hai vòng ngược chiều để đo được cả từ trái lẫn phải.', en: 'Every standard protractor has dual scales so you can measure from either side.' }
              }
            ]
          },
          {
            id: 'm6an-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cho góc xOy không phải góc bẹt và một điểm P nằm trên cạnh Ox (P khác O). Điểm P có phải là điểm trong của góc xOy không?',
              en: 'Given a non-straight angle xOy and point P lying on side Ox (P ≠ O), is P an interior point of angle xOy?'
            },
            explain: {
              vi: 'Theo định nghĩa, các điểm nằm trên hai cạnh của góc (và các điểm bên ngoài) không phải là điểm trong của góc.',
              en: 'By definition, points lying on the sides of an angle (as well as outside points) are not interior points.'
            },
            options: [
              {
                text: { vi: 'Không, vì các điểm nằm trên hai cạnh không phải điểm trong của góc', en: 'No, because points on the sides are not interior points of the angle' },
                correct: true,
                feedback: { vi: 'Chính xác! Điểm trong phải nằm hẳn bên trong phần mở giữa hai tia Ox và Oy.', en: 'Exact! An interior point must lie strictly inside the opening between Ox and Oy.' }
              },
              {
                text: { vi: 'Có, vì điểm P thuộc góc xOy nên tự động là điểm trong', en: 'Yes, because P belongs to angle xOy so it is automatically interior' },
                feedback: { vi: 'Điểm trên cạnh thuộc biên của góc, chứ không nằm bên trong góc.', en: 'Points on a side lie on the boundary, not inside the angle.' }
              },
              {
                text: { vi: 'Chỉ là điểm trong khi góc xOy là góc tù', en: 'Only interior when angle xOy is obtuse' },
                feedback: { vi: 'Dù là góc nhọn, vuông hay tù, điểm nằm trên cạnh không bao giờ là điểm trong.', en: 'Whether acute, right, or obtuse, points on the sides are never interior.' }
              }
            ]
          },
          {
            id: 'm6an-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu mở chiếc compa từ góc 55° rộng thêm 45° nữa thì góc mới tạo bởi hai chân compa thuộc loại góc nào?',
              en: 'If you open a compass from 55° by an extra 45°, what kind of angle do its two legs now form?'
            },
            explain: {
              vi: 'Số đo góc mới là 55° + 45° = 100°. Vì 90° < 100° < 180° nên góc mới chuyển từ góc nhọn sang góc tù.',
              en: 'The new angle measures 55° + 45° = 100°. Since 90° < 100° < 180°, it becomes an obtuse angle.'
            },
            options: [
              {
                text: { vi: 'Góc tù (100°)', en: 'Obtuse angle (100°)' },
                correct: true,
                feedback: { vi: 'Rất nhanh! 55° + 45° = 100°, vượt qua góc vuông 90° thành góc tù.', en: 'Quick work! 55° + 45° = 100°, passing 90° into an obtuse angle.' }
              },
              {
                text: { vi: 'Góc vuông (90°)', en: 'Right angle (90°)' },
                feedback: { vi: '55° + 45° = 100°, đã lớn hơn góc vuông 10° rồi.', en: '55° + 45° = 100°, which is 10° past a right angle.' }
              },
              {
                text: { vi: 'Vẫn là góc nhọn', en: 'Still an acute angle' },
                feedback: { vi: 'Góc nhọn phải nhỏ hơn 90°, trong khi 100° > 90°.', en: 'An acute angle must be under 90°, while 100° > 90°.' }
              }
            ]
          },
          {
            id: 'm6an-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Sắp xếp bốn góc sau theo thứ tự số đo tăng dần: A = 92°, B = 89°, C = 180°, D = 90°.',
              en: 'Order these four angles from smallest to largest: A = 92°, B = 89°, C = 180°, D = 90°.'
            },
            explain: {
              vi: 'So sánh số đo: 89° < 90° < 92° < 180°, nên thứ tự tăng dần là B < D < A < C (nhọn < vuông < tù < bẹt).',
              en: 'Comparing degrees: 89° < 90° < 92° < 180°, so B < D < A < C (acute < right < obtuse < straight).'
            },
            options: [
              {
                text: { vi: 'B < D < A < C', en: 'B < D < A < C' },
                correct: true,
                feedback: { vi: 'Chính xác! Đúng thứ tự kinh điển: nhọn (89°) < vuông (90°) < tù (92°) < bẹt (180°).', en: 'Correct! The classic order: acute (89°) < right (90°) < obtuse (92°) < straight (180°).' }
              },
              {
                text: { vi: 'D < B < A < C', en: 'D < B < A < C' },
                feedback: { vi: '89° nhỏ hơn 90° nên B phải đứng trước D.', en: '89° is smaller than 90°, so B comes before D.' }
              },
              {
                text: { vi: 'B < A < D < C', en: 'B < A < D < C' },
                feedback: { vi: '90° (D) nhỏ hơn 92° (A) nên D đứng trước A.', en: '90° (D) is smaller than 92° (A), so D precedes A.' }
              }
            ]
          },
          {
            id: 'm6an-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Góc bẹt xOy 180 độ bị tia Oz chia thành góc xOz 60 độ và góc yOz 120 độ', en: 'Straight angle xOy (180°) split by ray Oz into 60° and 120° angles' }
            },
            prompt: {
              vi: 'Nhắc nhẹ sang lớp 7 (Góc ở vị trí đặc biệt): góc bẹt xOy = 180° bị tia Oz chia thành góc xOz = 60° và góc yOz. Góc yOz bằng bao nhiêu độ?',
              en: 'Previewing Grade 7 Angles: straight angle xOy = 180° is split by ray Oz into xOz = 60° and yOz. What is the measure of angle yOz?'
            },
            explain: {
              vi: 'Hai góc hợp lại thành góc bẹt 180° nên yOz = 180° − 60° = 120° (lên lớp 7 ta gọi đây là hai góc kề bù).',
              en: 'Together they form the 180° straight angle, so yOz = 180° − 60° = 120° (called a linear pair in Grade 7).'
            },
            options: [
              {
                text: { vi: '120°', en: '120°' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! 60° + 120° = 180° — bước đệm nhẹ nhàng cho bài Góc lớp 7.', en: 'Great! 60° + 120° = 180° — a smooth stepping stone to Grade 7 Angles.' }
              },
              {
                text: { vi: '30°', en: '30°' },
                feedback: { vi: '30° = 90° − 60° chỉ đúng nếu xOy là góc vuông, còn đây là góc bẹt 180°.', en: '30° = 90° − 60° fits a right angle, whereas xOy is a 180° straight angle.' }
              },
              {
                text: { vi: '60°', en: '60°' },
                feedback: { vi: '60° + 60° = 120°, chưa đủ bằng góc bẹt 180°.', en: '60° + 60° = 120°, short of the 180° straight angle.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng số đo góc và phân loại góc vào an toàn đặt thang, đồng hồ và đếm góc.',
          en: 'Apply angle measures and classification to ladder safety, clocks, and counting angles.'
        },
        questions: [
          {
            id: 'm6an-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Theo khuyến nghị an toàn khi đặt thang dựa tường, góc nghiêng giữa chân thang và mặt đất nên đạt khoảng 75° để thang không bị trượt hay lật ngửa. Góc 75° thuộc loại góc nào?',
              en: 'For safe ladder placement against a wall, the angle between the ladder and the ground should be about 75° to avoid slipping or tipping. What kind of angle is 75°?'
            },
            explain: {
              vi: 'Vì 0° < 75° < 90° nên góc 75° là góc nhọn (nhỏ hơn góc vuông 15°).',
              en: 'Since 0° < 75° < 90°, 75° is an acute angle (15° less than a right angle).'
            },
            options: [
              {
                text: { vi: 'Góc nhọn', en: 'Acute angle' },
                correct: true,
                feedback: { vi: 'Chính xác! 75° nhỏ hơn 90° nên là góc nhọn.', en: 'Correct! 75° is less than 90°, so it is acute.' }
              },
              {
                text: { vi: 'Góc vuông', en: 'Right angle' },
                feedback: { vi: 'Góc vuông đúng bằng 90° — dựng thang 90° sát tường rất dễ bị lật ngửa!', en: 'A right angle is 90° — standing a ladder straight up at 90° tips backward!' }
              },
              {
                text: { vi: 'Góc tù', en: 'Obtuse angle' },
                feedback: { vi: 'Góc tù phải lớn hơn 90°, còn 75° nhỏ hơn 90°.', en: 'An obtuse angle exceeds 90°, whereas 75° is smaller.' }
              }
            ]
          },
          {
            id: 'm6an-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Vào đúng 3 giờ và đúng 6 giờ, kim giờ và kim phút trên mặt đồng hồ lần lượt tạo thành hai loại góc đặc biệt nào?',
              en: 'At exactly 3:00 and 6:00, which two special angles do the hour and minute hands form respectively?'
            },
            explain: {
              vi: 'Lúc 3 giờ: 3 × 30° = 90° (góc vuông). Lúc 6 giờ: 6 × 30° = 180° (hai kim tạo hai tia đối nhau — góc bẹt).',
              en: 'At 3:00: 3 × 30° = 90° (right angle). At 6:00: 6 × 30° = 180° (opposite rays — straight angle).'
            },
            options: [
              {
                text: { vi: 'Góc nhọn và góc tù', en: 'Acute and obtuse' },
                feedback: { vi: '3 giờ đúng bằng 90° (vuông) và 6 giờ đúng bằng 180° (bẹt).', en: '3:00 is exactly 90° (right) and 6:00 is exactly 180° (straight).' }
              },
              {
                text: { vi: 'Góc vuông (90°) và góc bẹt (180°)', en: 'Right angle (90°) and straight angle (180°)' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Hai mốc giờ quen thuộc cho ta đúng hai góc chuẩn 90° và 180°.', en: 'Right! Those two familiar times show the exact 90° and 180° benchmarks.' }
              },
              {
                text: { vi: 'Góc vuông (90°) và góc tù (150°)', en: 'Right angle (90°) and obtuse angle (150°)' },
                feedback: { vi: '150° là lúc 5 giờ, còn 6 giờ hai kim thẳng hàng tạo góc 180°.', en: '150° occurs at 5:00; at 6:00 the hands form a 180° straight line.' }
              }
            ]
          },
          {
            id: 'm6an-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Cho ba tia chung gốc Oa, Ob, Oc (không có hai tia nào đối nhau). Hỏi có tất cả bao nhiêu góc tạo thành từ hai trong ba tia đó? Hãy kể tên đủ các góc đó và cho biết nếu tia Ob nằm giữa Oa, Oc với aOb = 40°, bOc = 65° thì góc aOc là loại góc gì.',
              en: 'Given three rays Oa, Ob, Oc sharing origin O (no two opposite), how many angles can be formed from pairs of these rays? Name all of them, and if Ob lies between Oa and Oc with aOb = 40° and bOc = 65°, classify angle aOc.'
            },
            explain: {
              vi: 'Có 3 góc: aOb, bOc và aOc. Góc aOc = 40° + 65° = 105°; vì 90° < 105° < 180° nên aOc là góc tù.',
              en: 'There are 3 angles: aOb, bOc, and aOc. Angle aOc = 40° + 65° = 105°; since 90° < 105° < 180°, aOc is obtuse.'
            },
            model: {
              vi: 'Ba tia chung gốc Oa, Ob, Oc tạo thành tất cả 3 góc: góc aOb, góc bOc và góc aOc. Khi tia Ob nằm giữa Oa và Oc, số đo góc aOc = 40° + 65° = 105°. Vì 90° < 105° < 180° nên góc aOc là góc tù.',
              en: 'Three rays Oa, Ob, Oc form 3 angles in total: aOb, bOc, and aOc. With Ob between Oa and Oc, angle aOc = 40° + 65° = 105°. Since 90° < 105° < 180°, angle aOc is an obtuse angle.'
            },
            points: [
              { vi: 'Đếm đúng 3 góc và kể đủ tên: aOb, bOc, aOc.', en: 'Count 3 angles and name all three: aOb, bOc, aOc.' },
              { vi: 'Tính đúng aOc = 40° + 65° = 105°.', en: 'Compute aOc = 40° + 65° = 105°.' },
              { vi: 'Phân loại đúng 105° là góc tù (90° < 105° < 180°).', en: 'Classify 105° as an obtuse angle (90° < 105° < 180°).' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6an-r1',
            front: { vi: 'Định nghĩa góc và các thành phần của góc xOy?', en: 'Definition and parts of angle xOy?' },
            back: { vi: 'Góc là hình gồm hai tia chung gốc. Gốc chung O là đỉnh, hai tia Ox và Oy là hai cạnh của góc.', en: 'An angle is formed by two rays sharing an origin O (vertex); rays Ox and Oy are its sides.' }
          },
          {
            id: 'm6an-r2',
            front: { vi: 'Góc bẹt là gì và có số đo bao nhiêu độ?', en: 'What is a straight angle and what is its measure?' },
            back: { vi: 'Là góc tạo bởi hai tia đối nhau; có số đo bằng 180°.', en: 'An angle formed by two opposite rays; it measures 180°.' }
          },
          {
            id: 'm6an-r3',
            front: { vi: 'Điểm nằm trên cạnh của góc có phải điểm trong của góc không?', en: 'Is a point on a side of an angle an interior point?' },
            back: { vi: 'Không! Chỉ các điểm nằm hẳn bên trong phần mở giữa hai cạnh mới là điểm trong.', en: 'No! Only points strictly inside the opening between the two sides are interior points.' }
          },
          {
            id: 'm6an-r4',
            front: { vi: 'Ba bước đo góc bằng thước đo góc?', en: 'Three steps to measure an angle with a protractor?' },
            back: { vi: '(1) Tâm thước trùng đỉnh O; (2) Một cạnh đi qua vạch 0°; (3) Đọc vạch cạnh kia trên đúng vòng bắt đầu từ 0°.', en: '(1) Center on vertex O; (2) Align one ray with 0°; (3) Read the other ray on the scale starting from 0°.' }
          },
          {
            id: 'm6an-r5',
            front: { vi: 'Phân loại góc nhọn, góc vuông, góc tù theo số đo?', en: 'Classify acute, right, and obtuse angles by degrees?' },
            back: { vi: 'Góc nhọn: 0° < α < 90°; góc vuông: α = 90°; góc tù: 90° < α < 180°.', en: 'Acute: 0° < α < 90°; right: α = 90°; obtuse: 90° < α < 180°.' }
          },
          {
            id: 'm6an-r6',
            front: { vi: 'Kéo dài hai cạnh của góc có làm tăng số đo góc không?', en: 'Does extending the sides of an angle increase its measure?' },
            back: { vi: 'Không! Độ lớn của góc chỉ phụ thuộc vào độ mở giữa hai tia cạnh.', en: 'No! Angle size depends solely on the opening between its two rays.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
