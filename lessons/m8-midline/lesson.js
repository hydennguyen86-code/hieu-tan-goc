/* Lesson: m8-midline — Đường trung bình của tam giác (Toán 8 KNTT · Chương IV Bài 16). */
(function (root) {
  'use strict';
  var card = root.KL.svg.card;

  function biSvg(x, y, vi, en, opts) {
    opts = opts || {};
    var viSz = opts.size || 21;
    var enSz = opts.enSize || Math.max(18, Math.round(viSz * 0.86));
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#0f172a';
    var enFill = opts.enFill || '#475569';
    var weight = opts.weight || 700;
    var gap = Math.ceil(viSz * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + viSz + '" font-weight="' + weight + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enSz + '" font-weight="600" fill="' + enFill + '">' + en + '</text>' +
      '</g>';
  }

  /* Hook figure (distinct from all why-chain figures): side BC crosses the pond, A, D, E stay on dry ground.
   * Exact coords: A(200,26), B(62,168), C(338,168); midpoints D(131,97), E(269,97). */
  var picHook = card([
    '<ellipse cx="200" cy="168" rx="84" ry="26" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>',
    '<polygon points="200,26 62,168 338,168" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="131" y1="97" x2="269" y2="97" stroke="#0f766e" stroke-width="3"/>',
    '<circle cx="200" cy="26" r="4" fill="#1d4ed8"/>',
    '<circle cx="131" cy="97" r="4.5" fill="#0f766e"/>',
    '<circle cx="269" cy="97" r="4.5" fill="#0f766e"/>',
    '<circle cx="62" cy="168" r="4" fill="#1d4ed8"/>',
    '<circle cx="338" cy="168" r="4" fill="#1d4ed8"/>',
    '<text x="200" y="18" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="121" y="100" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="279" y="100" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">E</text>',
    '<text x="52" y="178" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="348" y="178" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="200" y="124" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">DE = 17 m</text>',
    '<text x="200" y="162" text-anchor="middle" font-size="21" font-weight="700" fill="#0369a1">BC = ?</text>',
    biSvg(200, 216, 'D, E là trung điểm AB, AC', 'D, E: midpoints of AB, AC', { size: 21, fill: '#334155' })
  ].join(''), 260);

  /* Chain 1: Midline (two midpoints) vs Median (vertex to midpoint). */
  var picDef = card([
    /* Left: Midline DE on A(98,38), B(32,158), C(164,158) => D(65,98), E(131,98) */
    '<polygon points="98,38 32,158 164,158" fill="#ecfdf5" stroke="#0f766e" stroke-width="2.2"/>',
    '<line x1="65" y1="98" x2="131" y2="98" stroke="#0f766e" stroke-width="3.2"/>',
    '<circle cx="65" cy="98" r="4" fill="#0f766e"/><circle cx="131" cy="98" r="4" fill="#0f766e"/>',
    '<text x="98" y="30" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="55" y="96" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="141" y="96" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">E</text>',
    biSvg(98, 198, '✓ Trung bình', 'Midline', { size: 21, enSize: 18, fill: '#0f766e' }),

    '<line x1="200" y1="14" x2="200" y2="236" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',

    /* Right: Median AM on A(302,38), B(236,158), C(368,158) => M(302,158) */
    '<polygon points="302,38 236,158 368,158" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.2"/>',
    '<line x1="302" y1="38" x2="302" y2="158" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 3"/>',
    '<circle cx="302" cy="158" r="4" fill="#dc2626"/>',
    '<text x="302" y="30" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="311" y="152" text-anchor="start" font-size="21" font-weight="700" fill="#dc2626">M</text>',
    biSvg(302, 198, '✗ Trung tuyến', 'Median', { size: 21, enSize: 18, fill: '#dc2626' })
  ].join(''), 244);

  /* Chain 2: Proof of DE // BC and DE = 1/2 BC via parallelogram DEMB.
   * A(156,24), B(56,164), C(344,164); D(106,94), E(250,94), M(200,164). */
  var picProof = card([
    '<polygon points="156,24 56,164 344,164" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polygon points="106,94 250,94 200,164 56,164" fill="#dbeafe" fill-opacity="0.55" stroke="none"/>',
    '<line x1="106" y1="94" x2="250" y2="94" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="250" y1="94" x2="200" y2="164" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="5 3"/>',
    '<circle cx="106" cy="94" r="4" fill="#0f766e"/>',
    '<circle cx="250" cy="94" r="4" fill="#0f766e"/>',
    '<circle cx="200" cy="164" r="4" fill="#7c3aed"/>',
    '<text x="156" y="18" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="47" y="172" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="353" y="172" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="97" y="94" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="260" y="92" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">E</text>',
    '<text x="200" y="186" text-anchor="middle" font-size="21" font-weight="700" fill="#7c3aed">M</text>',
    '<text x="200" y="210" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">DE = BM = 1/2 BC</text>',
    biSvg(200, 238, 'Hình bình hành DEMB', 'Parallelogram DEMB', { size: 21, fill: '#0f766e' })
  ].join(''), 280);

  /* Chain 3: Converse note — through midpoint D of AB and parallel to BC => hits midpoint E of AC.
   * A(174,24), B(60,164), C(340,164); D(117,94), E(257,94). */
  var picConverse = card([
    '<polygon points="174,24 60,164 340,164" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="88" y1="94" x2="294" y2="94" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="140" y1="54" x2="152" y2="62" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="82" y1="124" x2="94" y2="132" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="217.7" y1="51.7" x2="208.7" y2="62.4" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="222.3" y1="55.6" x2="213.3" y2="66.3" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="300.7" y1="121.7" x2="291.7" y2="132.4" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="305.3" y1="125.6" x2="296.3" y2="136.3" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="174" y="18" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="51" y="172" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="349" y="172" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="108" y="87" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="267" y="87" text-anchor="start" font-size="21" font-weight="700" fill="#15803d">E</text>',
    biSvg(200, 206, 'Qua trung điểm D và // BC', 'Through midpoint D & // BC', { size: 21, fill: '#0f766e' })
  ].join(''), 250);

  /* Check figure (m8ml-c1): Triangle PQR with midpoints I of PQ and K of PR (no formula printed).
   * P(170,26), Q(58,166), R(342,166) => I(114,96), K(256,96). */
  var picC1 = card([
    '<polygon points="170,26 58,166 342,166" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="114" y1="96" x2="256" y2="96" stroke="#0f766e" stroke-width="3"/>',
    '<circle cx="114" cy="96" r="4" fill="#0f766e"/>',
    '<circle cx="256" cy="96" r="4" fill="#0f766e"/>',
    '<line x1="136" y1="56" x2="148" y2="66" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="80" y1="126" x2="92" y2="136" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="215.1" y1="53.7" x2="206.3" y2="64.5" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="219.7" y1="57.5" x2="210.9" y2="68.3" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="301.1" y1="123.7" x2="292.3" y2="134.5" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="305.7" y1="127.5" x2="296.9" y2="138.3" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="170" y="20" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">P</text>',
    '<text x="49" y="174" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">Q</text>',
    '<text x="351" y="174" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">R</text>',
    '<text x="104" y="94" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">I</text>',
    '<text x="267" y="92" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">K</text>',
    biSvg(200, 206, 'I, K là trung điểm PQ, PR', 'I, K: midpoints of PQ, PR', { size: 21, fill: '#1e3a8a' })
  ].join(''), 250);

  /* Connect figure (m8ml-p6): Varignon parallelogram MNPQ inside quad ABCD.
   * A(76,60), B(236,28), C(344,128), D(132,164).
   * Midpoints: M(156,44), N(290,78), P(238,146), Q(104,112). */
  var picConnect = card([
    '<polygon points="76,60 236,28 344,128 132,164" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>',
    '<line x1="76" y1="60" x2="344" y2="128" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>',
    '<polygon points="156,44 290,78 238,146 104,112" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.6"/>',
    '<text x="66" y="66" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="236" y="21" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="353" y="136" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="132" y="184" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="152" y="36" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">M</text>',
    '<text x="298" y="74" text-anchor="start" font-size="21" font-weight="700" fill="#1d4ed8">N</text>',
    '<text x="243" y="170" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">P</text>',
    '<text x="94" y="122" text-anchor="end" font-size="21" font-weight="700" fill="#1d4ed8">Q</text>',
    biSvg(200, 212, 'M, N, P, Q là trung điểm 4 cạnh', 'M, N, P, Q: 4 side midpoints', { size: 21, fill: '#1e3a8a' })
  ].join(''), 256);

  /* Summary figure: 3 real mini triangle diagrams paired with concise labels */
  var picSummary = card([
    /* Row 1: Midline joins 2 midpoints */
    '<polygon points="72,18 24,84 120,84" fill="#ecfdf5" stroke="#0f766e" stroke-width="2"/>',
    '<line x1="48" y1="51" x2="96" y2="51" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="48" cy="51" r="3.5" fill="#0f766e"/><circle cx="96" cy="51" r="3.5" fill="#0f766e"/>',
    biSvg(262, 46, 'Nối 2 trung điểm cạnh', 'Joins 2 side midpoints', { size: 21, enSize: 18, fill: '#0f766e' }),

    /* Row 2: Parallel & half base */
    '<polygon points="72,110 24,176 120,176" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>',
    '<line x1="48" y1="143" x2="96" y2="143" stroke="#1d4ed8" stroke-width="2.8"/>',
    '<polyline points="68,139 76,143 68,147" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>',
    '<polyline points="68,172 76,176 68,180" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>',
    '<text x="262" y="150" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">DE // BC · DE = ½ BC</text>',

    /* Row 3: Midpoint converse */
    '<polygon points="72,202 24,268 120,268" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
    '<line x1="34" y1="235" x2="112" y2="235" stroke="#b45309" stroke-width="2.6"/>',
    '<circle cx="48" cy="235" r="3.5" fill="#dc2626"/><circle cx="96" cy="235" r="3.5" fill="#15803d"/>',
    '<line x1="55.1" y1="215" x2="64.9" y2="222" stroke="#dc2626" stroke-width="2"/>',
    '<line x1="31.1" y1="248" x2="40.9" y2="255" stroke="#dc2626" stroke-width="2"/>',
    '<text x="40" y="229" text-anchor="end" font-size="21" font-weight="700" fill="#b91c1c">D</text>',
    '<text x="104" y="229" text-anchor="start" font-size="21" font-weight="700" fill="#15803d">E</text>',
    biSvg(262, 230, 'Qua D, // BC ⇒ EA = EC', 'Through D, // BC ⇒ EA = EC', { size: 21, enSize: 18, fill: '#92400e' })
  ].join(''), 284);

  root.KL.registerLesson({
    id: 'm8-midline',
    version: 2,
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
          vi: 'Giả sử hai cột mốc B và C nằm hai bên bờ một hồ nước. Đứng tại điểm A trên bãi cỏ rộng cách xa mép nước, em đánh dấu trung điểm D của AB, trung điểm E của AC và đo trên bãi cỏ được DE = 17 m.',
          en: 'Suppose markers B and C sit on opposite banks of a pond. Standing at A on open grass well back from the water, you mark midpoints D of AB and E of AC and measure DE = 17 m on dry ground.'
        },
        prompt: {
          vi: 'Không cần chèo thuyền qua hồ, em tính khoảng cách BC bằng bao nhiêu mét?',
          en: 'Without crossing the pond, what is the distance BC?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Tam giác ABC có D, E là trung điểm AB, AC; cạnh BC băng qua hồ nước',
            en: 'Triangle ABC with midpoints D and E of AB and AC; side BC crosses the pond'
          }
        },
        options: [
          { text: { vi: '17 m, hai đoạn nằm trong cùng tam giác', en: '17 m, both segments share the triangle' } },
          { text: { vi: '34 m, gấp đôi đường nối hai trung điểm', en: '34 m, double the segment joining midpoints' } },
          { text: { vi: '25,5 m, lớn hơn đoạn DE đúng một nửa', en: '25.5 m, one and a half times segment DE' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Đúng là 34 m! Đoạn DE nối trung điểm hai cạnh AB và AC (đường trung bình) luôn song song và bằng đúng một nửa BC, nên BC = 2 × 17 = 34 m.',
          en: 'It is 34 m! Segment DE joining midpoints of AB and AC (a midline) is always parallel to and half of BC, so BC = 2 × 17 = 34 m.'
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
                  vi: 'AD/AB = AE/AC = 1/2 nên DE // BC (Thalès đảo). M là trung điểm BC: hình bình hành DEMB cho DE = BC/2.',
                  en: 'AD/AB = AE/AC = 1/2 gives DE // BC (converse Thales). With midpoint M of BC, parallelogram DEMB gives DE = BC/2.'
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
              figure: {
                svg: picC1,
                alt: {
                  vi: 'Tam giác PQR có I là trung điểm cạnh PQ và K là trung điểm cạnh PR',
                  en: 'Triangle PQR with midpoint I of PQ and midpoint K of PR'
                }
              },
              prompt: {
                vi: 'Tam giác PQR có I là trung điểm PQ, K là trung điểm PR như hình. Vì sao góc PIK bằng góc PQR?',
                en: 'In triangle PQR, I is the midpoint of PQ and K is the midpoint of PR, as shown. Why is angle PIK equal to angle PQR?'
              },
              explain: {
                vi: 'I, K là trung điểm PQ, PR nên IK là đường trung bình, IK // QR. Đường thẳng PQ cắt hai đường song song nên hai góc đồng vị PIK và PQR bằng nhau.',
                en: 'I and K are midpoints of PQ and PR, so IK is a midline and IK // QR. Line PQ crosses the two parallel lines, so corresponding angles PIK and PQR are equal.'
              },
              options: [
                {
                  text: { vi: 'Vì IK // QR', en: 'Because IK // QR' },
                  correct: true,
                  feedback: { vi: 'Đúng! IK là đường trung bình nên IK // QR, và hai góc đồng vị bằng nhau.', en: 'Correct! IK is a midline, so IK // QR, and corresponding angles are equal.' }
                },
                {
                  text: { vi: 'Vì IK = 1/2 QR', en: 'Because IK = 1/2 QR' },
                  feedback: { vi: 'IK = 1/2 QR là đúng, nhưng độ dài không cho biết hai góc bằng nhau.', en: 'IK = 1/2 QR is true, but a length does not show that the angles are equal.' }
                },
                {
                  text: { vi: 'Vì IP = IQ', en: 'Because IP = IQ' },
                  feedback: { vi: 'IP = IQ chỉ nói I là trung điểm PQ. Cần dùng thêm trung điểm K.', en: 'IP = IQ only says that I is the midpoint of PQ. You also need midpoint K.' }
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
              vi: 'Ôn lại năm dấu hiệu nhận biết hình bình hành trước khi làm câu nối bài.',
              en: 'Review the five parallelogram tests before the connecting question.'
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
              vi: 'Tam giác nhọn ABC có M là trung điểm BC, BC = 16 cm. Lan nói: "AM là đường trung bình nên AM = 8 cm." Câu sửa nào đúng?',
              en: 'Acute triangle ABC has M as the midpoint of BC, and BC = 16 cm. Lan says: "AM is a midline, so AM = 8 cm." Which correction is right?'
            },
            explain: {
              vi: 'A là đỉnh nên AM là đường trung tuyến, không phải đường trung bình. Trong tam giác nhọn, AM luôn dài hơn nửa BC (ở đây AM > 8 cm), và dài bao nhiêu còn tuỳ vị trí đỉnh A.',
              en: 'A is a vertex, so AM is a median, not a midline. In an acute triangle, AM is always longer than half of BC (here AM > 8 cm), and its exact length depends on where A is.'
            },
            options: [
              {
                text: { vi: 'AM là trung tuyến, chưa tính được độ dài', en: 'AM is a median; its length is not known yet' },
                correct: true,
                feedback: { vi: 'Đúng! AM nối một đỉnh với trung điểm cạnh đối, nên không có quy tắc "bằng nửa cạnh".', en: 'Correct! AM joins a vertex to the opposite midpoint, so the "half the side" rule does not apply.' }
              },
              {
                text: { vi: 'AM là đường trung bình, nhưng dài 16 cm', en: 'AM is a midline, but it is 16 cm long' },
                feedback: { vi: 'Đường trung bình nối trung điểm hai cạnh, còn A là đỉnh. Độ dài 16 cm là của BC.', en: 'A midline joins the midpoints of two sides, but A is a vertex. 16 cm is the length of BC.' }
              },
              {
                text: { vi: 'AM là trung tuyến, nhưng vẫn dài 8 cm', en: 'AM is a median, but it is still 8 cm long' },
                feedback: { vi: 'Trung tuyến bằng nửa BC chỉ khi góc A vuông, mà tam giác này nhọn.', en: 'A median equals half of BC only when angle A is a right angle, but this triangle is acute.' }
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
              vi: 'Đường thẳng qua trung điểm D của AB và song song BC thì đi qua trung điểm của AC. Vậy E là trung điểm AC và AC = 2 × 7 = 14 cm.',
              en: 'A line through midpoint D of AB parallel to BC passes through the midpoint of AC. So E is the midpoint of AC, and AC = 2 × 7 = 14 cm.'
            },
            options: [
              {
                text: { vi: '7 cm', en: '7 cm' },
                feedback: { vi: '7 cm chỉ là đoạn AE; cạnh AC gồm AE và EC.', en: '7 cm is only AE; side AC is made of AE and EC.' }
              },
              {
                text: { vi: '14 cm', en: '14 cm' },
                correct: true,
                feedback: { vi: 'Đúng! E là trung điểm AC nên AC = 2 × 7 = 14 cm.', en: 'Correct! E is the midpoint of AC, so AC = 2 × 7 = 14 cm.' }
              },
              {
                text: { vi: '3,5 cm', en: '3.5 cm' },
                feedback: { vi: 'Em đã chia đôi AE. AE là một phần của AC nên AC phải dài hơn 7 cm.', en: 'You halved AE. AE is part of AC, so AC must be longer than 7 cm.' }
              }
            ]
          },
          {
            id: 'm8ml-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Tam giác ABC có D, E, F lần lượt là trung điểm của AB, AC, BC. Nếu nối ba điểm này thành tam giác DEF thì chu vi của nó so với chu vi tam giác ABC thế nào?',
              en: 'In triangle ABC, D, E, F are the midpoints of AB, AC, BC. If you join them to form triangle DEF, how does its perimeter compare with that of ABC?'
            },
            explain: {
              vi: 'DE = 1/2 BC, EF = 1/2 AB, DF = 1/2 AC vì đều là đường trung bình. Cộng lại, chu vi ΔDEF bằng 1/2 chu vi ΔABC.',
              en: 'DE = 1/2 BC, EF = 1/2 AB, and DF = 1/2 AC because all are midlines. Adding them, the perimeter of ΔDEF is 1/2 that of ΔABC.'
            },
            options: [
              {
                text: { vi: 'Chỉ còn một nửa', en: 'One half as long' },
                correct: true,
                feedback: { vi: 'Đúng! Mỗi cạnh của ΔDEF bằng nửa một cạnh của ΔABC nên chu vi cũng bằng nửa.', en: 'Correct! Each side of ΔDEF is half a side of ΔABC, so the perimeter is half too.' }
              },
              {
                text: { vi: 'Chỉ còn một phần tư', en: 'One quarter as long' },
                feedback: { vi: '1/4 là tỉ số diện tích của hai tam giác, không phải tỉ số chu vi.', en: 'One quarter is the ratio of the areas, not of the perimeters.' }
              },
              {
                text: { vi: 'Chỉ còn một phần ba', en: 'One third as long' },
                feedback: { vi: 'Có ba trung điểm, nhưng mỗi cạnh giảm còn 1/2 chứ không phải 1/3.', en: 'There are three midpoints, but each side becomes 1/2, not 1/3.' }
              }
            ]
          },
          {
            id: 'm8ml-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tam giác ABC có D, E, F lần lượt là trung điểm của AB, AC, BC. Biết DE = 6 cm, AB = 10 cm, AC = 14 cm. Chu vi tam giác DEF bằng bao nhiêu?',
              en: 'In triangle ABC, D, E, F are the midpoints of AB, AC, BC. Given DE = 6 cm, AB = 10 cm, AC = 14 cm, what is the perimeter of triangle DEF?'
            },
            explain: {
              vi: 'EF = AB : 2 = 5 cm và DF = AC : 2 = 7 cm vì đều là đường trung bình. DE = 6 cm đã là một cạnh của ΔDEF, nên chu vi ΔDEF = 6 + 5 + 7 = 18 cm.',
              en: 'EF = AB / 2 = 5 cm and DF = AC / 2 = 7 cm because both are midlines. DE = 6 cm is already a side of ΔDEF, so the perimeter of ΔDEF is 6 + 5 + 7 = 18 cm.'
            },
            options: [
              {
                text: { vi: '9 cm', en: '9 cm' },
                feedback: { vi: '9 cm là nửa của 6 + 5 + 7. DE, EF, DF đã là ba cạnh của ΔDEF nên không chia đôi lần nữa.', en: '9 cm is half of 6 + 5 + 7. DE, EF, DF are already the sides of ΔDEF, so do not halve again.' }
              },
              {
                text: { vi: '18 cm', en: '18 cm' },
                correct: true,
                feedback: { vi: 'Đúng! DE = 6 cm, EF = 5 cm, DF = 7 cm nên chu vi là 6 + 5 + 7 = 18 cm.', en: 'Correct! DE = 6 cm, EF = 5 cm, DF = 7 cm, so the perimeter is 6 + 5 + 7 = 18 cm.' }
              },
              {
                text: { vi: '15 cm', en: '15 cm' },
                feedback: { vi: 'Em đã chia đôi cả DE = 6 cm thành 3 cm, trong khi DE đã là cạnh của ΔDEF rồi.', en: 'You also halved DE = 6 cm to 3 cm, even though DE is already a side of ΔDEF.' }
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
              vi: 'Nối với bài Hình bình hành: tứ giác lồi ABCD có M, N, P, Q lần lượt là trung điểm AB, BC, CD, DA. Kẻ đường chéo AC. Điều gì cho biết MNPQ là hình bình hành?',
              en: 'Connecting to Parallelograms: in convex quadrilateral ABCD, M, N, P, Q are the midpoints of AB, BC, CD, DA. Draw diagonal AC. What shows that MNPQ is a parallelogram?'
            },
            explain: {
              vi: 'MN là đường trung bình của ΔABC, QP là đường trung bình của ΔADC, nên cả hai cùng song song với AC và bằng 1/2 AC. Do đó MN // QP và MN = QP, MNPQ là hình bình hành.',
              en: 'MN is a midline of ΔABC and QP is a midline of ΔADC, so both are parallel to AC and half of it. Therefore MN // QP and MN = QP, and MNPQ is a parallelogram.'
            },
            options: [
              {
                text: { vi: 'MN và QP cùng song song và bằng 1/2 AC', en: 'MN and QP are parallel, each equal to 1/2 AC' },
                correct: true,
                feedback: { vi: 'Đúng! MN và QP là đường trung bình của ΔABC và ΔADC, nên vừa song song vừa bằng nhau.', en: 'Correct! MN and QP are midlines of ΔABC and ΔADC, so they are both parallel and equal.' }
              },
              {
                text: { vi: 'MN và NP cùng song song và bằng 1/2 AC', en: 'MN and NP are parallel, each equal to 1/2 AC' },
                feedback: { vi: 'NP là đường trung bình của ΔBCD nên NP // BD, còn MN // AC. Hai cạnh kề này không song song.', en: 'NP is a midline of ΔBCD, so NP // BD, while MN // AC. These two adjacent sides are not parallel.' }
              },
              {
                text: { vi: 'MP và NQ cùng song song và bằng 1/2 AC', en: 'MP and NQ are parallel, each equal to 1/2 AC' },
                feedback: { vi: 'MP và NQ là hai đường chéo của MNPQ, chúng cắt nhau nên không song song.', en: 'MP and NQ are the diagonals of MNPQ; they cross, so they are not parallel.' }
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
              vi: 'Giả sử hai cây B, C ở hai bên ao sen. Từ A trên bãi đất khô, cách xa mép ao, nhóm em và người lớn đo AB = 40 m, AC = 52 m; D trên AB, E trên AC: AD = 20 m, AE = 26 m, DE = 22,5 m. BC dài bao nhiêu?',
              en: 'Suppose trees B and C are on opposite sides of a lotus pond. From A on dry ground well back from the water, your team and an adult measure AB = 40 m, AC = 52 m; D on AB, E on AC: AD = 20 m, AE = 26 m, DE = 22.5 m. How long is BC?'
            },
            explain: {
              vi: 'AD = 20 = 40 : 2 và AE = 26 = 52 : 2 nên D, E là trung điểm AB, AC. DE là đường trung bình của tam giác ABC, vì vậy BC = 2 × 22,5 = 45 m.',
              en: 'AD = 20 = 40 / 2 and AE = 26 = 52 / 2, so D and E are the midpoints of AB and AC. DE is a midline of triangle ABC, so BC = 2 × 22.5 = 45 m.'
            },
            options: [
              {
                text: { vi: '11,25 m', en: '11.25 m' },
                feedback: { vi: 'Em đã chia đôi DE. BC là cạnh thứ ba nên dài hơn đường trung bình DE.', en: 'You halved DE. BC is the third side, so it is longer than midline DE.' }
              },
              {
                text: { vi: '45 m', en: '45 m' },
                correct: true,
                feedback: { vi: 'Đúng! D, E là trung điểm nên BC = 2 × 22,5 = 45 m.', en: 'Correct! D and E are midpoints, so BC = 2 × 22.5 = 45 m.' }
              },
              {
                text: { vi: '33,75 m', en: '33.75 m' },
                feedback: { vi: 'D, E là trung điểm nên BC gấp 2 lần DE, không phải gấp 1,5 lần.', en: 'D and E are midpoints, so BC is 2 times DE, not 1.5 times.' }
              }
            ]
          },
          {
            id: 'm8ml-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử giá vẽ chữ A có hai chân AB = AC = 120 cm, B và C cách nhau 84 cm. Trên mỗi chân, thanh ngang 1 gắn cách A 60 cm, thanh ngang 2 gắn cách A 40 cm. Thanh nào là đường trung bình và dài bao nhiêu?',
              en: 'Suppose an A-frame easel has legs AB = AC = 120 cm, with B and C 84 cm apart. On each leg, brace 1 is fixed 60 cm from A and brace 2 is fixed 40 cm from A. Which brace is the midline, and how long is it?'
            },
            explain: {
              vi: '60 = 120 : 2 nên thanh 1 nối trung điểm hai chân và là đường trung bình, dài 84 : 2 = 42 cm. Thanh 2 ở 1/3 mỗi chân nên không phải đường trung bình.',
              en: '60 = 120 / 2, so brace 1 joins the midpoints of the legs. It is the midline, 84 / 2 = 42 cm long. Brace 2 is 1/3 of the way down each leg, so it is not the midline.'
            },
            options: [
              {
                text: { vi: 'Thanh 1, dài 42 cm', en: 'Brace 1, 42 cm long' },
                correct: true,
                feedback: { vi: 'Đúng! 60 cm là nửa của 120 cm nên thanh 1 nối hai trung điểm và dài 84 : 2 = 42 cm.', en: 'Correct! 60 cm is half of 120 cm, so brace 1 joins the midpoints and is 84 / 2 = 42 cm long.' }
              },
              {
                text: { vi: 'Thanh 2, dài 28 cm', en: 'Brace 2, 28 cm long' },
                feedback: { vi: 'Thanh 2 đúng là dài 28 cm, nhưng 40 cm chỉ bằng 1/3 của 120 cm nên nó không nối hai trung điểm.', en: 'Brace 2 is indeed 28 cm long, but 40 cm is only 1/3 of 120 cm, so it does not join the midpoints.' }
              },
              {
                text: { vi: 'Thanh 1, dài 60 cm', en: 'Brace 1, 60 cm long' },
                feedback: { vi: '60 cm là khoảng cách từ A tới đầu thanh. Độ dài thanh bằng nửa BC.', en: '60 cm is the distance from A to the end of the brace. The brace itself is half of BC.' }
              }
            ]
          },
          {
            id: 'm8ml-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử hai cọc B, C ở hai phía của một bồn hoa lớn giữa sân trường, em không được bước vào bồn. Hãy trình bày cách dùng thêm cọc, thước dây và đường trung bình để tìm khoảng cách BC.',
              en: 'Suppose stakes B and C stand on opposite sides of a large flower bed in the school yard, and you must not step into it. Explain how to find distance BC with extra stakes, a tape measure, and the midline theorem.'
            },
            explain: {
              vi: 'Chọn điểm A sao cho hai đoạn AB, AC không đi qua bồn hoa. Đo AB, AC, đánh dấu trung điểm D của AB và E của AC, đo DE rồi nhân đôi: BC = 2 × DE.',
              en: 'Pick a point A so that segments AB and AC do not cross the flower bed. Measure AB and AC, mark midpoints D of AB and E of AC, measure DE, and double it: BC = 2 × DE.'
            },
            model: {
              vi: 'Bước 1: Chọn điểm A sao cho hai đoạn AB, AC không đi qua bồn hoa. Bước 2: Đo AB, AC rồi cắm cọc tại trung điểm D của AB và trung điểm E của AC. Bước 3: Đo DE trên sân trống. Vì DE là đường trung bình của ΔABC nên BC = 2 × DE.',
              en: 'Step 1: Pick a point A so that segments AB and AC do not cross the flower bed. Step 2: Measure AB and AC, and stake midpoints D of AB and E of AC. Step 3: Measure DE on open ground. Since DE is a midline of ΔABC, BC = 2 × DE.'
            },
            points: [
              { vi: 'Chọn điểm A sao cho AB, AC không đi qua bồn hoa.', en: 'Choose point A so that AB and AC do not cross the bed.' },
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
            front: { vi: 'Nối trung điểm bốn cạnh của một tứ giác lồi bất kì ta được hình gì?', en: 'What shape is formed by joining the four side midpoints of any convex quadrilateral?' },
            back: { vi: 'Luôn là một hình bình hành (vì hai đường trung bình ứng với cùng một đường chéo song song và bằng nhau).', en: 'Always a parallelogram (two midlines sharing a diagonal are both parallel and equal).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
