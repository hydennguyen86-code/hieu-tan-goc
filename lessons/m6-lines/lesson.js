/* Lesson: m6-lines — Điểm, đường thẳng, tia, đoạn thẳng, trung điểm (Toán 6 KNTT · Chương VIII Bài 32–35). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): M(200,48) equidistant from A(140,128) and B(260,128).
   * Exact scale 1 cm = 20 px: AB = 120 px (6 cm), MA = MB = sqrt(60^2 + 80^2) = 100 px (5 cm). */
  var picHook = card([
    '<line x1="140" y1="128" x2="260" y2="128" stroke="#1d4ed8" stroke-width="3"/>',
    '<line x1="200" y1="48" x2="140" y2="128" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="5 3"/>',
    '<line x1="200" y1="48" x2="260" y2="128" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="5 3"/>',
    /* Equal-length tick marks on MA and MB */
    '<line x1="164" y1="84" x2="176" y2="92" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="236" y1="84" x2="224" y2="92" stroke="#0f766e" stroke-width="2.2"/>',

    '<circle cx="140" cy="128" r="5.5" fill="#1d4ed8"/>',
    '<circle cx="260" cy="128" r="5.5" fill="#1d4ed8"/>',
    '<circle cx="200" cy="48" r="6" fill="#dc2626"/>',

    '<text x="122" y="134" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">A</text>',
    '<text x="278" y="134" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">B</text>',
    '<text x="200" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">M</text>',
    '<text x="142" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">5 cm</text>',
    '<text x="258" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">5 cm</text>',
    '<text x="200" y="152" text-anchor="middle" font-size="18" font-weight="700" fill="#1e3a8a">6 cm</text>',

    T(200, 184, 'MA = MB = 5 cm: M là trung điểm?', 'MA = MB = 5 cm: is M midpoint?', { size: 18, weight: 700, fill: '#334155' })
  ].join(''), 220);

  /* Chain 1: Point on/off line, collinearity, parallel & intersecting lines. */
  var picPointLine = card([
    '<line x1="24" y1="54" x2="194" y2="54" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<circle cx="88" cy="54" r="5" fill="#1d4ed8"/>',
    '<circle cx="148" cy="24" r="5" fill="#dc2626"/>',
    '<text x="34" y="42" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">d</text>',
    '<text x="88" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">M ∈ d</text>',
    '<text x="164" y="34" font-size="18" font-weight="700" fill="#dc2626">N ∉ d</text>',

    /* Parallel lines a // b on right */
    '<line x1="226" y1="36" x2="374" y2="36" stroke="#0f766e" stroke-width="2.4"/>',
    '<line x1="226" y1="74" x2="374" y2="74" stroke="#0f766e" stroke-width="2.4"/>',
    '<text x="234" y="28" font-size="18" font-style="italic" font-weight="700" fill="#0f766e">a</text>',
    '<text x="234" y="98" font-size="18" font-style="italic" font-weight="700" fill="#0f766e">b</text>',
    '<text x="330" y="61" text-anchor="middle" font-size="18" font-weight="700" fill="#065f46">a // b</text>',

    '<rect x="16" y="112" width="368" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 136, 'Qua 2 điểm: chỉ 1 đường thẳng', 'Through 2 points: 1 unique line', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 184, 'Cắt nhau (1 điểm) · Song song (0)', 'Intersect (1 pt) · Parallel (0)', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 230);

  /* Chain 2: Point O on line xy creating opposite rays Ox and Oy. */
  var picRay = card([
    '<line x1="28" y1="74" x2="200" y2="74" stroke="#dc2626" stroke-width="3"/>',
    '<line x1="200" y1="74" x2="372" y2="74" stroke="#1d4ed8" stroke-width="3"/>',
    '<polygon points="24,74 36,67 36,81" fill="#dc2626"/>',
    '<polygon points="376,74 364,67 364,81" fill="#1d4ed8"/>',
    '<circle cx="200" cy="74" r="6" fill="#0f172a"/>',

    '<text x="42" y="54" font-size="18" font-style="italic" font-weight="700" fill="#dc2626">x</text>',
    '<text x="200" y="54" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">O</text>',
    '<text x="358" y="54" text-anchor="end" font-size="18" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>',
    '<text x="114" y="104" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">Ox</text>',
    '<text x="286" y="104" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">Oy</text>',

    '<rect x="16" y="118" width="368" height="106" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 142, 'Hai tia đối nhau: Ox và Oy', 'Opposite rays: Ox and Oy', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 190, 'Chung gốc O + tạo đường thẳng xy', 'Shared origin O + straight line xy', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 236);

  /* Chain 3: Segment AC with point B between A and C (AB = 4 cm = 160 px, BC = 2 cm = 80 px, scale 40 px/cm). */
  var picSegment = card([
    '<line x1="80" y1="68" x2="320" y2="68" stroke="#1d4ed8" stroke-width="3.2"/>',
    '<circle cx="80" cy="68" r="6" fill="#1d4ed8"/>',
    '<circle cx="240" cy="68" r="6" fill="#dc2626"/>',
    '<circle cx="320" cy="68" r="6" fill="#1d4ed8"/>',

    '<text x="80" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">A</text>',
    '<text x="240" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">B</text>',
    '<text x="320" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">C</text>',
    '<text x="160" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">4 cm</text>',
    '<text x="280" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">2 cm</text>',

    '<rect x="16" y="114" width="368" height="86" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 140, 'B nằm giữa A và C:', 'B lies between A and C:', { size: 18, weight: 700, fill: '#065f46' }),
    '<text x="200" y="188" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">AB + BC = AC  (4 + 2 = 6 cm)</text>'
  ].join(''), 214);

  /* Chain 4: True midpoint M of AB with SGK equal-segment tick marks (AM = MB = 120 px). */
  var picMidpoint = card([
    '<line x1="80" y1="68" x2="320" y2="68" stroke="#0f766e" stroke-width="3.2"/>',
    '<line x1="140" y1="58" x2="140" y2="78" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="260" y1="58" x2="260" y2="78" stroke="#dc2626" stroke-width="2.4"/>',
    '<circle cx="80" cy="68" r="6" fill="#0f766e"/>',
    '<circle cx="200" cy="68" r="6.5" fill="#dc2626"/>',
    '<circle cx="320" cy="68" r="6" fill="#0f766e"/>',

    '<text x="80" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">A</text>',
    '<text x="200" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">M</text>',
    '<text x="320" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">B</text>',

    '<rect x="16" y="102" width="368" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 126, 'Trung điểm M cần đủ 2 điều kiện', 'Midpoint M needs 2 conditions', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 174, 'M giữa A, B & MA = MB = AB/2', 'M between A,B & MA=MB=AB/2', { size: 18, weight: 700, fill: '#0f172a' })
  ].join(''), 220);

  /* Connect figure (m6li-p6): Number line (m6-integers) as opposite rays Ox, Ox' with 0 as midpoint of -4 and +4.
   * Exact scale: x=56 is -4, x=200 is 0, x=344 is +4 (36 px per unit). */
  var picConnect = card([
    '<line x1="28" y1="74" x2="372" y2="74" stroke="#334155" stroke-width="2.8"/>',
    '<polygon points="24,74 36,67 36,81" fill="#334155"/>',
    '<polygon points="376,74 364,67 364,81" fill="#334155"/>',
    '<circle cx="56" cy="74" r="6" fill="#dc2626"/>',
    '<circle cx="200" cy="74" r="6.5" fill="#0f766e"/>',
    '<circle cx="344" cy="74" r="6" fill="#1d4ed8"/>',

    '<text x="56" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#dc2626">A (−4)</text>',
    '<text x="200" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">O (0)</text>',
    '<text x="344" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">B (+4)</text>',
    '<text x="128" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">OA = 4</text>',
    '<text x="272" y="102" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">OB = 4</text>',

    '<rect x="16" y="118" width="368" height="72" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 144, 'Trục số ℤ: hai tia đối chung gốc O', 'Integer line: opposite rays at O', { size: 18, weight: 700, fill: '#065f46' })
  ].join(''), 204);

  /* Summary diagram: 3 stacked boxes. */
  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Điểm & đường thẳng', 'Points & lines', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 74, 'M ∈ d; 2 điểm → 1 đường thẳng; a // b', 'M ∈ d; 2 points → 1 line; a // b', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 136, 'Tia & hai tia đối nhau', 'Rays & opposite rays', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 176, 'Đọc gốc trước (Ox); đối: chung gốc', 'Name origin first; same origin', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 238, 'Đoạn thẳng & trung điểm', 'Segments & midpoints', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 278, 'B giữa A,C: AB+BC=AC; MA=MB=AB/2', 'Between: AB+BC=AC; MA=MB=AB/2', { size: 18, fill: '#1e293b' })
  ].join(''), 318);

  root.KL.registerLesson({
    id: 'm6-lines',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Một điểm M cách đều hai đầu mút A và B (MA = MB = 5 cm), nhưng vì sao M vẫn có thể không phải trung điểm của đoạn AB?',
      en: 'Point M is equally far from A and B (MA = MB = 5 cm), yet why might M still NOT be the midpoint of segment AB?'
    },
    terms: [
      { vi: 'ba điểm thẳng hàng', en: 'collinear points' },
      { vi: 'hai tia đối nhau', en: 'opposite rays' },
      { vi: 'đoạn thẳng', en: 'line segment' },
      { vi: 'trung điểm của đoạn thẳng', en: 'midpoint of a segment' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Trung điểm của đoạn thẳng', en: 'The midpoint of a segment' }, url: 'https://www.youtube.com/watch?v=FtVG_MJofKM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Điểm nằm giữa hai điểm. Tia', en: 'Points between two points. Rays' }, url: 'https://www.youtube.com/watch?v=t86tXtdnmhc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đoạn thẳng, độ dài', en: 'Segments and length' }, url: 'https://www.youtube.com/watch?v=ajwHBKCkj08' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Points lines rays and line segments geometry', en: 'Points lines rays and line segments geometry' },
        url: 'https://www.youtube.com/results?search_query=points+lines+rays+line+segments+geometry+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Midpoint of a line segment explained', en: 'Midpoint of a line segment explained' },
        url: 'https://www.youtube.com/results?search_query=midpoint+of+a+line+segment+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Cho đoạn thẳng AB dài 6 cm. Bạn An lấy một điểm M nằm phía trên đoạn thẳng AB sao cho MA = 5 cm và MB = 5 cm, rồi kết luận M là trung điểm của AB.',
          en: 'Given segment AB of length 6 cm, An places point M above segment AB with MA = 5 cm and MB = 5 cm, and calls M the midpoint of AB.'
        },
        prompt: {
          vi: 'Kết luận của An đúng hay sai, và vì sao?',
          en: 'Is An’s conclusion right or wrong, and why?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Điểm M nằm ngoài đoạn AB dài 6 cm nhưng có MA = MB = 5 cm',
            en: 'Point M lying off 6 cm segment AB with MA = MB = 5 cm'
          }
        },
        options: [
          { text: { vi: 'Đúng vì chỉ cần MA = MB là đủ khẳng định M là trung điểm', en: 'Right because MA = MB alone is enough for a midpoint' } },
          { text: { vi: 'Sai vì M không nằm giữa A và B (ba điểm A, M, B không thẳng hàng)', en: 'Wrong because M is not between A and B (A, M, B are not collinear)' } },
          { text: { vi: 'Sai chỉ vì 5 cm là số lẻ không chia hết cho 2', en: 'Wrong only because 5 cm is an odd number' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Kết luận của An sai! Trung điểm M của AB bắt buộc thoả mãn cả hai điều kiện: nằm giữa A, B (thẳng hàng) và cách đều A, B (MA = MB = AB/2 = 3 cm).',
          en: 'An is wrong! The midpoint M of AB must satisfy BOTH conditions: lying between A and B (collinear) AND being equidistant (MA = MB = AB/2 = 3 cm).'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo điểm M chạy dọc theo đoạn thẳng AB (hoặc kéo lên trên đoạn AB) để quan sát độ dài MA, MB và kiểm tra khi nào M thật sự là trung điểm.',
          en: 'Drag point M along segment AB (or lift it off AB) to watch MA and MB and see when M truly becomes the midpoint.'
        },
        widget: 'm6-lines/midpoint-lab',
        tasks: [
          {
            id: 'on-segment',
            text: { vi: 'Đặt M nằm trên đoạn AB (không ở chính giữa) và kiểm tra MA + MB = AB.', en: 'Place M on segment AB (off-center) and verify MA + MB = AB.' },
            auto: true
          },
          {
            id: 'find-midpoint',
            text: { vi: 'Kéo M đến đúng trung điểm của AB sao cho MA = MB = AB / 2.', en: 'Slide M to the exact midpoint of AB where MA = MB = AB / 2.' },
            auto: true
          },
          {
            id: 'off-line',
            text: { vi: 'Nâng M lên khỏi đường thẳng AB sao cho MA = MB nhưng M không còn là trung điểm.', en: 'Lift M off line AB so MA = MB holds yet M is no longer the midpoint.' },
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
                  vi: 'Qua hai điểm phân biệt chỉ có đúng một đường thẳng. Hai đường thẳng phân biệt hoặc cắt nhau hoặc song song.',
                  en: 'Exactly one line passes through two distinct points. Two distinct lines either intersect or are parallel.'
                },
                svg: picPointLine,
                alt: { vi: 'Điểm thuộc và không thuộc đường thẳng cùng hai đường thẳng song song', en: 'Points on/off a line and two parallel lines' }
              },
              {
                text: {
                  vi: 'Tia gốc O viết gốc trước (tia Ox). Hai tia đối nhau phải chung gốc và tạo thành một đường thẳng.',
                  en: 'A ray names its origin first (ray Ox). Opposite rays share an origin and form a straight line.'
                },
                svg: picRay,
                alt: { vi: 'Hai tia đối nhau Ox và Oy chung gốc O tạo thành đường thẳng xy', en: 'Opposite rays Ox and Oy sharing origin O to form line xy' }
              },
              {
                text: {
                  vi: 'Đoạn thẳng AB gồm A, B và các điểm giữa chúng. Nếu B nằm giữa A, C thì AB + BC = AC.',
                  en: 'Segment AB holds A, B, and points between. If B is between A and C, then AB + BC = AC.'
                },
                svg: picSegment,
                alt: { vi: 'Đoạn thẳng AC có B nằm giữa với AB = 4 cm và BC = 2 cm', en: 'Segment AC with B between A and C: AB = 4 cm and BC = 2 cm' }
              },
              {
                text: {
                  vi: 'Trung điểm M của đoạn AB là điểm nằm giữa A, B và cách đều A, B (MA = MB = AB / 2).',
                  en: 'Midpoint M of AB lies between A and B and is equidistant from them (MA = MB = AB / 2).'
                },
                svg: picMidpoint,
                alt: { vi: 'Trung điểm M chia đoạn AB thành hai phần bằng nhau có kí hiệu gạch đôi', en: 'Midpoint M dividing segment AB into two equal halves with tick marks' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba lỗi hay gặp: (1) viết ngược tên tia Ox thành xO; (2) gọi hai tia khác gốc là đối nhau; (3) thấy MA = MB mà quên kiểm tra M có nằm giữa A, B không.',
              en: 'Three traps: (1) writing ray Ox backwards as xO; (2) calling rays with different origins opposite; (3) assuming MA = MB without checking M is between A and B.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6li-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cho điểm O nằm giữa hai điểm A và B trên đường thẳng xy. Hai tia nào sau đây là hai tia đối nhau?',
                en: 'Point O lies between A and B on line xy. Which pair of rays are opposite rays?'
              },
              explain: {
                vi: 'Hai tia OA và OB có chung gốc O và hợp lại tạo thành đường thẳng AB (xy), nên OA và OB là hai tia đối nhau.',
                en: 'Rays OA and OB share origin O and combine to form line AB (xy), so they are opposite rays.'
              },
              options: [
                {
                  text: { vi: 'Tia OA và tia OB', en: 'Ray OA and ray OB' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Chúng chung gốc O và hướng về hai phía ngược nhau trên cùng đường thẳng.', en: 'Exact! They share origin O and point in opposite directions along the line.' }
                },
                {
                  text: { vi: 'Tia AO và tia BO', en: 'Ray AO and ray BO' },
                  feedback: { vi: 'Tia AO có gốc A, tia BO có gốc B — hai tia khác gốc không thể đối nhau!', en: 'Ray AO starts at A and ray BO starts at B — different origins cannot be opposite!' }
                },
                {
                  text: { vi: 'Tia AB và tia AO', en: 'Ray AB and ray AO' },
                  feedback: { vi: 'Vì O nằm giữa A và B nên tia AB và tia AO trùng nhau (cùng hướng), không đối nhau.', en: 'Since O is between A and B, rays AB and AO coincide rather than oppose.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt điểm, đường thẳng, tia, đoạn thẳng và trung điểm', en: 'Summary of points, lines, rays, segments and midpoints' }
        },
        keyPoints: [
          {
            text: { vi: 'Qua hai điểm phân biệt luôn có duy nhất một đường thẳng.', en: 'Two distinct points determine exactly one straight line.' },
            svg: picPointLine,
            alt: { vi: 'Điểm và đường thẳng', en: 'Points and lines' }
          },
          {
            text: { vi: 'Hai tia đối nhau phải chung gốc và tạo thành đường thẳng.', en: 'Opposite rays share an origin and form a straight line.' },
            svg: picRay,
            alt: { vi: 'Hai tia đối nhau', en: 'Opposite rays' }
          },
          {
            text: { vi: 'Khi B nằm giữa A và C thì AB + BC = AC.', en: 'When B is between A and C, AB + BC = AC.' },
            svg: picSegment,
            alt: { vi: 'Độ dài đoạn thẳng', en: 'Segment length addition' }
          },
          {
            text: { vi: 'Trung điểm M nằm giữa A, B và MA = MB = AB/2.', en: 'Midpoint M lies between A, B with MA = MB = AB/2.' },
            svg: picMidpoint,
            alt: { vi: 'Trung điểm đoạn thẳng', en: 'Midpoint of a segment' }
          }
        ],
        links: [
          {
            lesson: 'm6-integers',
            note: {
              vi: 'Trục số nguyên chính là một đường thẳng có gốc O chia thành hai tia đối nhau (tia dương và tia âm).',
              en: 'The integer number line is a straight line split at origin O into opposite positive and negative rays.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6li-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho đoạn thẳng AB dài 10 cm. Gọi M là trung điểm của AB, rồi gọi N là trung điểm của MB. Độ dài đoạn NB bằng bao nhiêu?',
              en: 'Segment AB has length 10 cm. M is the midpoint of AB, and N is the midpoint of MB. What is the length of NB?'
            },
            explain: {
              vi: 'M là trung điểm AB nên MB = 10 : 2 = 5 cm. N là trung điểm MB nên NB = 5 : 2 = 2,5 cm.',
              en: 'Since M is the midpoint of AB, MB = 10 : 2 = 5 cm. Since N is the midpoint of MB, NB = 5 : 2 = 2.5 cm.'
            },
            options: [
              {
                text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: '5 cm là độ dài MB; N là trung điểm của MB nên phải chia đôi lần nữa.', en: '5 cm is MB; N is the midpoint of MB so halve it once more.' }
              },
              {
                text: { vi: '2,5 cm', en: '2.5 cm' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 10 : 2 = 5 cm rồi 5 : 2 = 2,5 cm.', en: 'Spot on! 10 : 2 = 5 cm, then 5 : 2 = 2.5 cm.' }
              },
              {
                text: { vi: '7,5 cm', en: '7.5 cm' },
                feedback: { vi: '7,5 cm là độ dài AN (5 + 2,5), còn đề hỏi đoạn NB.', en: '7.5 cm is AN (5 + 2.5), whereas the question asks for NB.' }
              }
            ]
          },
          {
            id: 'm6li-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho ba điểm A, B, C thẳng hàng theo thứ tự đó. Hùng nói: "Tia AB và tia BC là hai tia đối nhau vì chúng cùng nằm trên một đường thẳng." Hùng sai ở đâu?',
              en: 'Points A, B, C are collinear in that order. Hung says: "Rays AB and BC are opposite rays because they lie on one line." What is Hung’s error?'
            },
            explain: {
              vi: 'Tia AB có gốc A, còn tia BC có gốc B (khác gốc nhau, thậm chí cùng hướng sang phải). Hai tia đối nhau phải chung gốc và ngược hướng, chẳng hạn BA và BC.',
              en: 'Ray AB starts at A while ray BC starts at B (different origins, same direction). Opposite rays must share an origin and point oppositely, like BA and BC.'
            },
            options: [
              {
                text: { vi: 'Tia AB và BC không chung gốc (và cùng hướng); đúng phải là BA và BC', en: 'Rays AB and BC have different origins (and same direction); BA and BC are opposite' },
                correct: true,
                feedback: { vi: 'Bắt lỗi quá chuẩn! Muốn đối nhau, hai tia bắt buộc phải chung một gốc B.', en: 'Great catch! Opposite rays must share the exact same origin B.' }
              },
              {
                text: { vi: 'Ba điểm A, B, C không thể tạo thành hai tia nào đối nhau', en: 'Three collinear points A, B, C cannot form any opposite rays' },
                feedback: { vi: 'Tại điểm nằm giữa B, hai tia BA và BC chính là một cặp tia đối nhau!', en: 'At the middle point B, rays BA and BC do form an opposite pair!' }
              },
              {
                text: { vi: 'Hùng viết sai thứ tự chữ: tia AB thực ra chính là tia BA', en: 'Hung miswrote the letters: ray AB is actually the same as ray BA' },
                feedback: { vi: 'Tia có gốc cố định ở chữ cái đầu tiên, nên tia AB (gốc A) hoàn toàn khác tia BA (gốc B).', en: 'A ray’s first letter fixes its origin, so ray AB (origin A) differs from ray BA (origin B).' }
              }
            ]
          },
          {
            id: 'm6li-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Điểm khác nhau cốt lõi giữa đường thẳng AB, tia AB và đoạn thẳng AB là gì?',
              en: 'What is the core difference between line AB, ray AB, and segment AB?'
            },
            explain: {
              vi: 'Đường thẳng AB kéo dài vô tận hai phía; tia AB bị giới hạn ở gốc A và kéo dài vô tận về phía B; đoạn thẳng AB bị giới hạn ở cả hai đầu mút A và B nên có độ dài hữu hạn.',
              en: 'Line AB extends forever both ways; ray AB starts at A and extends past B; segment AB ends at both A and B with finite length.'
            },
            options: [
              {
                text: { vi: 'Đường thẳng vô tận 2 phía; tia có 1 gốc A; đoạn thẳng có 2 đầu mút A, B', en: 'Line extends both ways; ray has 1 origin A; segment has 2 endpoints A, B' },
                correct: true,
                feedback: { vi: 'Chính xác! Chỉ có đoạn thẳng mới đo được độ dài hữu hạn.', en: 'Exact! Only a line segment has a finite measurable length.' }
              },
              {
                text: { vi: 'Cả ba hình đều có cùng độ dài bằng khoảng cách giữa A và B', en: 'All three shapes share the same length equal to distance AB' },
                feedback: { vi: 'Đường thẳng và tia kéo dài vô tận nên không có độ dài hữu hạn.', en: 'Lines and rays extend infinitely and have no finite length.' }
              },
              {
                text: { vi: 'Tia AB có hai đầu mút còn đoạn thẳng AB chỉ có một gốc', en: 'Ray AB has two endpoints while segment AB has one origin' },
                feedback: { vi: 'Em bị đảo ngược: tia có 1 gốc, còn đoạn thẳng mới có 2 đầu mút.', en: 'That is reversed: a ray has 1 origin, while a segment has 2 endpoints.' }
              }
            ]
          },
          {
            id: 'm6li-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trên đoạn thẳng AC dài 12 cm, điểm B nằm giữa A và C với AB = 4 cm. Nếu dịch điểm B dọc theo AC về phía C thêm 2 cm, nhận xét nào đúng?',
              en: 'On 12 cm segment AC, B lies between A and C with AB = 4 cm. If B moves 2 cm toward C along AC, which statement holds?'
            },
            explain: {
              vi: 'Khi dịch B về phía C thêm 2 cm: AB mới = 4 + 2 = 6 cm, BC mới = 12 − 6 = 6 cm. Vậy B trở thành trung điểm của đoạn AC.',
              en: 'Moving B 2 cm toward C gives AB = 6 cm and BC = 12 − 6 = 6 cm, so B becomes the midpoint of AC.'
            },
            options: [
              {
                text: { vi: 'AB tăng lên 6 cm, BC giảm còn 6 cm và B trở thành trung điểm của AC', en: 'AB rises to 6 cm, BC drops to 6 cm, and B becomes the midpoint of AC' },
                correct: true,
                feedback: { vi: 'Quá chuẩn! AB = BC = 6 cm và B nằm giữa A, C nên B là trung điểm AC.', en: 'Spot on! AB = BC = 6 cm with B between A and C makes B the midpoint.' }
              },
              {
                text: { vi: 'Cả AB và BC đều tăng thêm 2 cm nên AC dài thành 16 cm', en: 'Both AB and BC grow by 2 cm, making AC 16 cm long' },
                feedback: { vi: 'A và C đứng yên nên tổng AB + BC = AC luôn giữ nguyên 12 cm.', en: 'A and C stay fixed, so AB + BC = AC remains 12 cm.' }
              },
              {
                text: { vi: 'AB giảm còn 2 cm còn BC tăng lên 10 cm', en: 'AB shrinks to 2 cm while BC grows to 10 cm' },
                feedback: { vi: 'Dịch B về phía C tức là đi xa A hơn, nên AB phải tăng lên 6 cm.', en: 'Moving B toward C moves it away from A, so AB increases to 6 cm.' }
              }
            ]
          },
          {
            id: 'm6li-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Vì thước thẳng bị gãy đầu vạch 0, Hoa đặt điểm A trùng vạch 3 cm thì thấy điểm B trùng vạch 11,5 cm. Đoạn thẳng AB dài bao nhiêu?',
              en: 'With a broken ruler missing 0, Hoa aligns A with 3 cm and reads B at 11.5 cm. What is the length of segment AB?'
            },
            explain: {
              vi: 'Độ dài đoạn thẳng AB là hiệu hai số chỉ trên thước: 11,5 − 3 = 8,5 cm.',
              en: 'Segment length is the difference of readings: 11.5 − 3 = 8.5 cm.'
            },
            options: [
              {
                text: { vi: '8,5 cm', en: '8.5 cm' },
                correct: true,
                feedback: { vi: 'Chính xác! Luôn lấy vạch cuối trừ vạch đầu: 11,5 − 3 = 8,5 cm.', en: 'Correct! Always subtract the starting mark: 11.5 − 3 = 8.5 cm.' }
              },
              {
                text: { vi: '11,5 cm', en: '11.5 cm' },
                feedback: { vi: '11,5 cm chỉ đúng khi điểm A đặt ở vạch 0; ở đây A đặt ở vạch 3 cm.', en: '11.5 cm only works when A is at 0; here A starts at 3 cm.' }
              },
              {
                text: { vi: '14,5 cm', en: '14.5 cm' },
                feedback: { vi: 'Em phải trừ đi đoạn 3 cm không dùng tới, không cộng thêm.', en: 'Subtract the unused 3 cm instead of adding it.' }
              }
            ]
          },
          {
            id: 'm6li-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Trục số nguyên với điểm A ở âm 4, gốc O ở 0 và điểm B ở dương 4', en: 'Integer number line with A at −4, origin O at 0, and B at +4' }
            },
            prompt: {
              vi: 'Nối với bài Số nguyên: trên trục số, điểm A biểu diễn −4 và điểm B biểu diễn +4. Điểm nào là trung điểm của đoạn thẳng AB?',
              en: 'Connecting to Integers: on a number line, A is at −4 and B is at +4. Which point is the midpoint of segment AB?'
            },
            explain: {
              vi: 'Gốc O (biểu diễn số 0) nằm giữa A và B trên trục số, và có OA = OB = 4 đơn vị, nên O là trung điểm của đoạn thẳng AB.',
              en: 'Origin O (at 0) lies between A and B with OA = OB = 4 units, so O is the midpoint of AB.'
            },
            options: [
              {
                text: { vi: 'Điểm O (số 0) vì O nằm giữa A, B và OA = OB = 4', en: 'Point O (0) because O lies between A, B and OA = OB = 4' },
                correct: true,
                feedback: { vi: 'Tuyệt vời! Hai số đối nhau trên trục số luôn có gốc O làm trung điểm.', en: 'Great! Opposite numbers on a number line always have origin O as their midpoint.' }
              },
              {
                text: { vi: 'Điểm biểu diễn số +2 vì 4 : 2 = 2', en: 'Point +2 because 4 : 2 = 2' },
                feedback: { vi: '+2 là trung điểm của đoạn OB (từ 0 đến 4), không phải đoạn AB dài 8 đơn vị.', en: '+2 is the midpoint of OB (0 to 4), not the 8-unit segment AB.' }
              },
              {
                text: { vi: 'Không có trung điểm vì −4 là số âm không có độ dài', en: 'No midpoint exists because −4 is negative' },
                feedback: { vi: 'Độ dài đoạn thẳng luôn dương: OA = 4 và OB = 4 nên AB = 8 đơn vị.', en: 'Segment length is always positive: OA = 4 and OB = 4, so AB = 8 units.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng đường thẳng qua hai điểm, độ dài đoạn thẳng và trung điểm vào sân thể thao và đời sống.',
          en: 'Apply unique lines, segment lengths, and midpoints to sports fields and everyday tools.'
        },
        questions: [
          {
            id: 'm6li-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi kẻ đường biên thẳng trên sân bóng đá, người ta chỉ cần đóng đúng 2 cái cọc ở hai đầu rồi căng chặt sợi dây qua 2 cọc đó. Cơ sở hình học của cách làm này là gì?',
              en: 'To paint a straight touchline on a football pitch, workers drive 2 stakes at the ends and stretch a tight string between them. Which geometric fact explains this?'
            },
            explain: {
              vi: 'Có một và chỉ một đường thẳng đi qua hai điểm phân biệt, nên hai cọc cố định xác định duy nhất một đường biên thẳng.',
              en: 'Exactly one straight line passes through two distinct points, so two stakes uniquely fix the line.'
            },
            options: [
              {
                text: { vi: 'Qua hai điểm phân biệt có một và chỉ một đường thẳng', en: 'Exactly one straight line passes through two distinct points' },
                correct: true,
                feedback: { vi: 'Chính xác! Đây là ứng dụng quen thuộc của thợ xây, nông dân và sân thể thao.', en: 'Correct! Builders, farmers, and groundskeepers rely on this every day.' }
              },
              {
                text: { vi: 'Hai điểm bất kì luôn tạo thành hai đường thẳng song song', en: 'Any two points always create two parallel lines' },
                feedback: { vi: 'Hai điểm phân biệt chỉ xác định một đường thẳng duy nhất nối qua chúng.', en: 'Two distinct points determine a single line passing through them.' }
              },
              {
                text: { vi: 'Đường thẳng chỉ có thể vẽ khi biết trung điểm trước', en: 'A line can only be drawn after finding its midpoint' },
                feedback: { vi: 'Chỉ cần hai đầu mút là sợi dây căng đã tạo thẳng ngay mà không cần tìm trung điểm.', en: 'Only the two end stakes are needed to pull the string straight.' }
              }
            ]
          },
          {
            id: 'm6li-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một chiếc bập bênh có thanh gỗ thẳng dài 3,6 m. Để bập bênh cân bằng, trục đỡ phải đặt tại trung điểm thanh gỗ. Trục đỡ cách mỗi đầu thanh gỗ bao nhiêu mét?',
              en: 'A seesaw uses a straight 3.6 m wooden plank. To balance, the pivot is placed at the plank’s midpoint. How far is the pivot from each end?'
            },
            explain: {
              vi: 'Trung điểm chia đoạn thẳng 3,6 m thành hai phần bằng nhau: 3,6 : 2 = 1,8 m.',
              en: 'The midpoint splits 3.6 m into two equal halves: 3.6 : 2 = 1.8 m.'
            },
            options: [
              {
                text: { vi: '1,8 m', en: '1.8 m' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 3,6 : 2 = 1,8 m tính từ mỗi đầu ghế ngồi.', en: 'Right! 3.6 : 2 = 1.8 m from each seat end.' }
              },
              {
                text: { vi: '1,3 m', en: '1.3 m' },
                feedback: { vi: '1,3 + 1,3 = 2,6 m, nhỏ hơn độ dài thanh gỗ 3,6 m.', en: '1.3 + 1.3 = 2.6 m, shorter than the 3.6 m plank.' }
              },
              {
                text: { vi: '7,2 m', en: '7.2 m' },
                feedback: { vi: '7,2 m là nhân đôi thay vì chia đôi độ dài thanh gỗ.', en: '7.2 m doubles instead of halving the plank length.' }
              }
            ]
          },
          {
            id: 'm6li-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Trên một con đường thẳng, nhà Minh (A), hiệu sách (B) và trường học (C) nằm theo đúng thứ tự đó. Biết nhà Minh cách trường 1,2 km và hiệu sách nằm đúng chính giữa đoạn đường từ nhà đến trường. Tính khoảng cách từ nhà Minh đến hiệu sách (theo mét) và giải thích vì sao.',
              en: 'Along a straight road, Minh’s house (A), a bookstore (B), and school (C) lie in that order. House to school is 1.2 km, and the bookstore is at the midpoint. Find the distance from house to bookstore in meters and explain.'
            },
            explain: {
              vi: 'Đổi 1,2 km = 1 200 m. Vì B là trung điểm của đoạn AC nên AB = AC : 2 = 1 200 : 2 = 600 m.',
              en: 'Convert 1.2 km = 1 200 m. Since B is the midpoint of AC, AB = 1 200 : 2 = 600 m.'
            },
            model: {
              vi: 'Bước 1: Đổi AC = 1,2 km = 1 200 m. Bước 2: Vì ba vị trí A, B, C thẳng hàng theo thứ tự đó và B ở chính giữa nên B là trung điểm của đoạn thẳng AC. Bước 3: Khoảng cách từ nhà Minh đến hiệu sách là AB = AC : 2 = 1 200 : 2 = 600 m.',
              en: 'Step 1: Convert AC = 1.2 km = 1 200 m. Step 2: Since A, B, C are collinear in order with B centered, B is the midpoint of AC. Step 3: Distance AB = AC : 2 = 1 200 : 2 = 600 m.'
            },
            points: [
              { vi: 'Đổi đúng 1,2 km = 1 200 m.', en: 'Convert 1.2 km = 1 200 m.' },
              { vi: 'Xác định đúng B là trung điểm đoạn thẳng AC.', en: 'Identify B as the midpoint of segment AC.' },
              { vi: 'Tính đúng AB = 1 200 : 2 = 600 m.', en: 'Compute AB = 1 200 : 2 = 600 m.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6li-r1',
            front: { vi: 'Có bao nhiêu đường thẳng đi qua hai điểm phân biệt A và B?', en: 'How many straight lines pass through two distinct points A and B?' },
            back: { vi: 'Có một và chỉ một đường thẳng đi qua hai điểm phân biệt A và B.', en: 'There is one and only one straight line through two distinct points A and B.' }
          },
          {
            id: 'm6li-r2',
            front: { vi: 'Khi nào ba điểm A, B, C được gọi là thẳng hàng?', en: 'When are three points A, B, C called collinear?' },
            back: { vi: 'Khi cả ba điểm cùng thuộc một đường thẳng.', en: 'When all three points lie on the same straight line.' }
          },
          {
            id: 'm6li-r3',
            front: { vi: 'Điều kiện để hai tia Ox và Oy là hai tia đối nhau?', en: 'Conditions for rays Ox and Oy to be opposite rays?' },
            back: { vi: 'Phải có chung gốc O và hợp lại tạo thành một đường thẳng xy.', en: 'They must share origin O and together form a straight line xy.' }
          },
          {
            id: 'm6li-r4',
            front: { vi: 'Khi điểm B nằm giữa A và C, độ dài ba đoạn thẳng liên hệ thế nào?', en: 'When B lies between A and C, how are the three segment lengths related?' },
            back: { vi: 'AB + BC = AC.', en: 'AB + BC = AC.' }
          },
          {
            id: 'm6li-r5',
            front: { vi: 'Hai điều kiện bắt buộc để M là trung điểm của đoạn thẳng AB?', en: 'Two mandatory conditions for M to be the midpoint of segment AB?' },
            back: { vi: '(1) M nằm giữa A và B; và (2) M cách đều A, B (MA = MB = AB / 2).', en: '(1) M lies between A and B; and (2) M is equidistant from A and B (MA = MB = AB / 2).' }
          },
          {
            id: 'm6li-r6',
            front: { vi: 'Hai đường thẳng song song có bao nhiêu điểm chung?', en: 'How many common points do two parallel lines have?' },
            back: { vi: 'Không có điểm chung nào (0 điểm chung); kí hiệu a // b.', en: 'No common points (0 points); written a // b.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
