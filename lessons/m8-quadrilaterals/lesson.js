/* Lesson: m8-quadrilaterals — Tứ giác. Hình thang cân (Toán 8 KNTT · Chương III Bài 10–11). */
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

  /* Hook figure (distinct from all why-chain figures!): 4 paper quad corners meeting around a point (360°) */
  var picHook = card([
    '<path d="M106,126 L184,126 A78,78 0 0,1 128,201 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>',
    '<path d="M106,126 L128,201 A78,78 0 0,1 32,152 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>',
    '<path d="M106,126 L32,152 A78,78 0 0,1 82,52 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>',
    '<path d="M106,126 L82,52 A78,78 0 0,1 184,126 Z" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>',
    '<circle cx="106" cy="126" r="4" fill="#0f172a"/>',
    '<text x="142" y="164" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">∠A</text>',
    '<text x="82" y="178" text-anchor="middle" font-size="21" font-weight="700" fill="#166534">∠B</text>',
    '<text x="68" y="110" text-anchor="middle" font-size="21" font-weight="700" fill="#854d0e">∠C</text>',
    '<text x="136" y="100" text-anchor="middle" font-size="21" font-weight="700" fill="#991b1b">∠D</text>',
    '<rect x="198" y="20" width="190" height="212" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>',
    biSvg(293, 62, 'Ghép 4 góc', 'Join 4 angles', { size: 21, fill: '#0f172a' }),
    biSvg(293, 130, '1 vòng tròn', '1 full turn', { size: 21, fill: '#334155', weight: 600 }),
    biSvg(293, 194, 'Tổng = ?', 'Sum = ?', { size: 21, fill: '#dc2626' })
  ].join(''), 252);

  /* Chain 1: Split convex quadrilateral ABCD by diagonal BD into 2 triangles (180° + 180° = 360°) */
  var picSplit360 = card([
    '<polygon points="78,44 258,36 108,164" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2"/>',
    '<polygon points="258,36 322,150 108,164" fill="#dcfce7" fill-opacity="0.7" stroke="#15803d" stroke-width="2"/>',
    '<line x1="258" y1="36" x2="108" y2="164" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3"/>',
    '<text x="58" y="46" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="266" y="36" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="330" y="158" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="176" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="142" y="92" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">180°</text>',
    '<text x="236" y="132" text-anchor="middle" font-size="21" font-weight="700" fill="#15803d">180°</text>',
    biSvg(200, 208, 'Â + B̂ + Ĉ + D̂ = 360°', '∠A + ∠B + ∠C + ∠D = 360°', { size: 21, fill: '#b91c1c' })
  ].join(''), 252);

  /* Chain 2: Exact isosceles trapezoid ABCD (AB // CD, AB=120, CD=220, h=100 → AD=BC=111.8, AC=BD=197.2) */
  var picIsoTrap = card([
    '<polygon points="140,68 260,68 310,168 90,168" fill="#fef3c7" fill-opacity="0.75" stroke="#b45309" stroke-width="2.2"/>',
    '<line x1="140" y1="68" x2="310" y2="168" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>',
    '<line x1="260" y1="68" x2="90" y2="168" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>',
    '<line x1="108" y1="114" x2="122" y2="122" stroke="#dc2626" stroke-width="2.6"/>',
    '<line x1="292" y1="114" x2="278" y2="122" stroke="#dc2626" stroke-width="2.6"/>',
    '<path d="M114,168 A24,24 0 0,0 101,146" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<path d="M286,168 A24,24 0 0,1 299,146" fill="none" stroke="#15803d" stroke-width="2.4"/>',
    '<text x="118" y="66" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="268" y="66" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="318" y="176" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="66" y="176" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="200" y="34" text-anchor="middle" font-size="21" font-weight="700" fill="#166534">AB // CD · ∠D = ∠C</text>',
    biSvg(200, 206, 'AD = BC và AC = BD', 'Equal legs & diagonals', { size: 21, fill: '#1d4ed8' })
  ].join(''), 250);

  /* Chain 3: Counterexample — parallelogram (AB // CD, AD=BC=111.8, ∠D=63.4°, ∠C=116.6°) */
  var picCounter = card([
    '<polygon points="120,44 290,44 240,144 70,144" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2.2"/>',
    '<line x1="88" y1="90" x2="102" y2="98" stroke="#991b1b" stroke-width="2.6"/>',
    '<line x1="258" y1="90" x2="272" y2="98" stroke="#991b1b" stroke-width="2.6"/>',
    '<text x="100" y="40" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="296" y="40" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="248" y="154" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="48" y="154" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="112" y="134" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">63°</text>',
    '<text x="212" y="134" text-anchor="middle" font-size="21" font-weight="700" fill="#b91c1c">117°</text>',
    biSvg(200, 196, 'AD = BC nhưng D̂ ≠ Ĉ', 'AD = BC, ∠D ≠ ∠C', { size: 21, fill: '#991b1b' })
  ].join(''), 242);

  /* Figure for m8qu-p2: ordinary trapezoid PQRS with PQ // SR, ∠S = 72° and ∠P = 108° (∠R = 50°, so not isosceles) */
  /* P(120,60), S(84.3,170): 110 / 35.7 = tan 72° */
  var picP2 = card([
    '<polygon points="120,60 228,60 320,170 84.3,170" fill="#fef3c7" fill-opacity="0.7" stroke="#b45309" stroke-width="2.4"/>',
    '<polyline points="168,54 177,60 168,66" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<polyline points="196,164 205,170 196,176" fill="none" stroke="#15803d" stroke-width="2.2"/>',
    '<text x="112" y="52" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">P</text>',
    '<text x="236" y="52" font-size="21" font-weight="700" fill="#0f172a">Q</text>',
    '<text x="328" y="178" font-size="21" font-weight="700" fill="#0f172a">R</text>',
    '<text x="74" y="178" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">S</text>',
    '<text x="103" y="160" font-size="21" font-weight="700" fill="#1d4ed8">72°</text>',
    '<text x="126" y="84" font-size="21" font-weight="700" fill="#b91c1c">108°</text>',
    '<text x="200" y="212" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">PQ // SR</text>'
  ].join(''), 232);

  /* Connect figure (m8qu-p5): Isosceles triangle ABC (AB=AC) cut by DE // BC (does NOT print answer) */
  var picConnect = card([
    '<polygon points="200,32 90,168 310,168" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>',
    '<polygon points="151.5,92 248.5,92 310,168 90,168" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="200" y="24" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="130" y="96" font-size="21" font-weight="700" fill="#1d4ed8">D</text>',
    '<text x="256" y="96" font-size="21" font-weight="700" fill="#1d4ed8">E</text>',
    '<text x="68" y="176" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="318" y="176" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    /* equal marks of the given AB = AC, on AD and AE */
    '<line x1="169.5" y1="57.9" x2="181.9" y2="66.1" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="230.5" y1="57.9" x2="218.1" y2="66.1" stroke="#15803d" stroke-width="2.4"/>',
    biSvg(200, 206, 'ΔABC cân tại A · DE // BC', 'Isosceles ΔABC · DE // BC', { size: 21, fill: '#1e3a8a' })
  ].join(''), 250);

  /* Summary figure: real quad with diagonal + real isosceles trapezoid with equal marks */
  var picSummary = card([
    '<polygon points="32,34 140,26 164,104 48,112" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
    '<line x1="140" y1="26" x2="48" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>',
    biSvg(286, 56, 'Tổng góc = 360°', 'Angle sum = 360°', { size: 21, fill: '#1d4ed8' }),

    '<polygon points="56,144 136,144 166,220 26,220" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>',
    '<line x1="56" y1="144" x2="166" y2="220" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>',
    '<line x1="136" y1="144" x2="26" y2="220" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>',
    '<line x1="35" y1="178" x2="47" y2="184" stroke="#dc2626" stroke-width="2.4"/>',
    '<line x1="157" y1="178" x2="145" y2="184" stroke="#dc2626" stroke-width="2.4"/>',
    biSvg(286, 174, 'Hình thang cân', 'Isosceles trapezoid', { size: 21, fill: '#b45309' }),
    '<text x="36" y="142" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="142" y="142" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="172" y="228" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="8" y="228" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="286" y="230" text-anchor="middle" font-size="21" font-weight="700" fill="#15803d">AD = BC, AC = BD</text>'
  ].join(''), 246);

  root.KL.registerLesson({
    id: 'm8-quadrilaterals',
    version: 2,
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
          { text: { vi: '180°, tổng góc tam giác', en: '180°, triangle angle sum' } },
          { text: { vi: '270°, bằng ba góc vuông', en: '270°, three right angles' } },
          { text: { vi: '360°, bằng một vòng tròn', en: '360°, one full turn' } },
          { text: { vi: 'Thay đổi theo độ dài cạnh', en: 'Depends on side lengths' } }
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
                  vi: 'Hình bình hành không có góc vuông: hình thang có hai cạnh bên bằng nhau nhưng góc kề đáy khác nhau, nên không cân.',
                  en: 'A parallelogram with no right angle is a trapezoid with equal legs, but it is not isosceles because its base angles differ.'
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
              vi: 'Dấu hiệu nhận biết hình thang cân: hình thang có hai góc kề một đáy bằng nhau, hoặc có hai đường chéo bằng nhau. Ngoài ra, hai góc kề một cạnh bên của hình thang luôn bù nhau (tổng 180°).',
              en: 'Tests for an isosceles trapezoid: equal base angles or equal diagonals. Also, angles along the same leg of a trapezoid are supplementary (sum 180°).'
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
                  feedback: { vi: 'Kiểm tra lại phép cộng: 105° + 95° + 70° = 270°, rồi lấy 360° trừ tổng đó.', en: 'Recheck the sum: 105° + 95° + 70° = 270°, then subtract from 360°.' }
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
            text: { vi: 'Hình bình hành không có góc vuông: cạnh bên bằng nhau nhưng không cân.', en: 'A parallelogram without right angles has equal legs but is not isosceles.' },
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
              vi: 'Ôn lại tính chất của tam giác cân trước khi làm câu nối bài.',
              en: 'Review the properties of isosceles triangles before the connecting question.'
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
              vi: 'Hai góc kề đáy CD bằng nhau nên Ĉ = D̂ = 65°. Hai góc kề cạnh bên AD bù nhau nên Â = 180° − 65° = 115°.',
              en: 'Base angles on CD are equal, so ∠C = ∠D = 65°. Angles along leg AD are supplementary, so ∠A = 180° − 65° = 115°.'
            },
            options: [
              {
                text: { vi: 'Â = 115° và Ĉ = 65°', en: '∠A = 115° and ∠C = 65°' },
                correct: true,
                feedback: { vi: 'Đúng! Ĉ và D̂ cùng kề đáy CD nên bằng nhau; Â và D̂ kề cạnh bên AD nên bù nhau.', en: 'Correct! ∠C and ∠D share base CD, so they are equal; ∠A and ∠D lie along leg AD, so they sum to 180°.' }
              },
              {
                text: { vi: 'Â = 65° và Ĉ = 115°', en: '∠A = 65° and ∠C = 115°' },
                feedback: { vi: 'Ĉ kề cùng đáy CD với D̂ nên Ĉ bằng D̂, còn Â kề cạnh bên AD nên bù với D̂.', en: '∠C shares base CD with ∠D, so they are equal, while ∠A lies along leg AD, so it is supplementary to ∠D.' }
              },
              {
                text: { vi: 'Â = 65° và Ĉ = 65°', en: '∠A = 65° and ∠C = 65°' },
                feedback: { vi: 'Nếu vậy thì Â + D̂ = 130°, trong khi hai góc kề cạnh bên AD phải có tổng 180°.', en: 'Then ∠A + ∠D = 130°, but the two angles along leg AD must sum to 180°.' }
              }
            ]
          },
          {
            id: 'm8qu-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: picP2,
              alt: {
                vi: 'Hình thang PQRS có PQ song song SR, góc S bằng 72 độ, góc P bằng 108 độ',
                en: 'Trapezoid PQRS with PQ parallel to SR, angle S 72 degrees and angle P 108 degrees'
              }
            },
            prompt: {
              vi: 'Hình thang PQRS (PQ // SR) có Ŝ = 72° và P̂ = 108°. Minh nói: "Ŝ + P̂ = 180° nên PQRS là hình thang cân." Minh sai ở đâu?',
              en: 'Trapezoid PQRS (PQ // SR) has ∠S = 72° and ∠P = 108°. Minh says: "∠S + ∠P = 180°, so PQRS is isosceles." Where is Minh wrong?'
            },
            explain: {
              vi: 'Ŝ và P̂ kề cạnh bên PS nên bù nhau ở mọi hình thang. Muốn biết PQRS có cân không, Minh cần so sánh Ŝ với R̂, hoặc P̂ với Q̂.',
              en: '∠S and ∠P lie along leg PS, so they are supplementary in every trapezoid. To test whether PQRS is isosceles, Minh must compare ∠S with ∠R, or ∠P with ∠Q.'
            },
            options: [
              {
                text: { vi: 'Ŝ và P̂ không kề cùng một đáy', en: '∠S and ∠P are not on the same base' },
                correct: true,
                feedback: { vi: 'Đúng! Ŝ và P̂ kề cạnh bên PS nên luôn bù nhau ở mọi hình thang, chưa nói gì về tính cân.', en: 'Correct! ∠S and ∠P lie along leg PS, so they are supplementary in every trapezoid. That says nothing about being isosceles.' }
              },
              {
                text: { vi: 'Ŝ và P̂ phải bằng nhau mới đúng', en: '∠S and ∠P should have been equal' },
                feedback: { vi: 'Ŝ và P̂ kề cạnh bên PS nên luôn bù nhau. Hai góc cần so sánh phải kề cùng một đáy.', en: '∠S and ∠P lie along leg PS, so they are always supplementary. The angles to compare must share a base.' }
              },
              {
                text: { vi: 'Hai góc đối P̂ và R̂ phải bằng nhau', en: 'Opposite angles P and R must be equal' },
                feedback: { vi: 'Hai góc đối bằng nhau là tính chất của hình bình hành. Ở hình thang cân, hai góc đối bù nhau.', en: 'Equal opposite angles belong to a parallelogram. In an isosceles trapezoid, opposite angles are supplementary.' }
              }
            ]
          },
          {
            id: 'm8qu-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nga muốn vẽ một tứ giác lồi có cả 4 góc đều nhọn (nhỏ hơn 90°). Nếu cộng bốn góc nhọn ấy lại thì tổng sẽ thế nào?',
              en: 'Nga wants to draw a convex quadrilateral with all 4 angles acute (under 90°). What would the sum of those four acute angles be?'
            },
            explain: {
              vi: 'Mỗi góc nhỏ hơn 90° nên tổng nhỏ hơn 4 × 90° = 360°, trái với định lí tổng bốn góc. Vậy một tứ giác lồi có nhiều nhất 3 góc nhọn.',
              en: 'Each angle is under 90°, so the sum is under 4 × 90° = 360°, which contradicts the angle-sum theorem. So a convex quadrilateral has at most 3 acute angles.'
            },
            options: [
              {
                text: { vi: 'Luôn nhỏ hơn 360°', en: 'Always less than 360°' },
                correct: true,
                feedback: { vi: 'Đúng! Tổng không đủ 360° nên Nga không thể vẽ được tứ giác như vậy.', en: 'Correct! The sum falls short of 360°, so Nga cannot draw such a quadrilateral.' }
              },
              {
                text: { vi: 'Vẫn bằng 360°', en: 'Still exactly 360°' },
                feedback: { vi: 'Dù mỗi góc là 89,9°, bốn góc cũng chỉ được 359,6°.', en: 'Even with 89.9° each, four angles give only 359.6°.' }
              },
              {
                text: { vi: 'Có thể lớn hơn 360°', en: 'Possibly more than 360°' },
                feedback: { vi: 'Muốn vượt 360° thì phải có ít nhất một góc lớn hơn 90°.', en: 'To pass 360°, at least one angle would have to be more than 90°.' }
              }
            ]
          },
          {
            id: 'm8qu-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Hình thang ABCD (AB // CD) có số đo bốn góc nào dưới đây là một hình thang cân?',
              en: 'Which set of four angles makes trapezoid ABCD (AB // CD) an isosceles trapezoid?'
            },
            explain: {
              vi: 'Với AB // CD, hai góc kề đáy AB là Â và B̂, hai góc kề đáy CD là Ĉ và D̂. Hình thang có hai góc kề một đáy bằng nhau là hình thang cân.',
              en: 'With AB // CD, the angles on base AB are ∠A and ∠B, and those on base CD are ∠C and ∠D. When the two angles on one base are equal, the trapezoid is isosceles.'
            },
            options: [
              {
                text: { vi: 'Â = 125°, B̂ = 125°, Ĉ = 55°, D̂ = 55°', en: '∠A = 125°, ∠B = 125°, ∠C = 55°, ∠D = 55°' },
                correct: true,
                feedback: { vi: 'Đúng! Hai góc kề đáy AB bằng nhau và hai góc kề đáy CD bằng nhau.', en: 'Correct! The two angles on base AB are equal, and so are the two on base CD.' }
              },
              {
                text: { vi: 'Â = 125°, B̂ = 55°, Ĉ = 125°, D̂ = 55°', en: '∠A = 125°, ∠B = 55°, ∠C = 125°, ∠D = 55°' },
                feedback: { vi: 'Ở đây các góc đối bằng nhau (hình bình hành), còn hai góc kề đáy AB là 125° và 55° thì khác nhau.', en: 'Here opposite angles match (a parallelogram), but the angles on base AB, 125° and 55°, differ.' }
              },
              {
                text: { vi: 'Â = 125°, B̂ = 100°, Ĉ = 80°, D̂ = 55°', en: '∠A = 125°, ∠B = 100°, ∠C = 80°, ∠D = 55°' },
                feedback: { vi: 'Hai góc kề đáy AB là 125° và 100°, không bằng nhau, nên đây chỉ là hình thang thường.', en: 'The angles on base AB are 125° and 100°, not equal, so this is only an ordinary trapezoid.' }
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
                vi: 'Tam giác ABC cân tại A, đoạn DE song song BC cắt AB tại D và AC tại E',
                en: 'Isosceles triangle ABC with apex A; segment DE parallel to BC meets AB at D and AC at E'
              }
            },
            prompt: {
              vi: 'Quan sát hình: ΔABC cân tại A, DE // BC (D ∈ AB, E ∈ AC) nên DECB là hình thang. Điều gì cho biết hình thang này cân?',
              en: 'In the figure, ΔABC is isosceles at A and DE // BC (D on AB, E on AC), so DECB is a trapezoid. What shows that it is isosceles?'
            },
            explain: {
              vi: 'DE // BC nên DECB là hình thang. ΔABC cân tại A nên B̂ = Ĉ, là hai góc kề đáy BC, do đó DECB là hình thang cân.',
              en: 'DE // BC makes DECB a trapezoid. ΔABC is isosceles at A, so ∠B = ∠C. These are the angles on base BC, so DECB is an isosceles trapezoid.'
            },
            options: [
              {
                text: { vi: 'Hai góc kề đáy BC bằng nhau', en: 'The two angles on base BC are equal' },
                correct: true,
                feedback: { vi: 'Đúng! ΔABC cân tại A nên B̂ = Ĉ, và đó là hai góc kề đáy BC của hình thang.', en: 'Correct! ΔABC is isosceles at A, so ∠B = ∠C, and those are the angles on base BC of the trapezoid.' }
              },
              {
                text: { vi: 'Hai góc kề cạnh bên BD bằng nhau', en: 'The two angles along leg BD are equal' },
                feedback: { vi: 'Hai góc kề cạnh bên BD bù nhau; chúng chỉ bằng nhau khi cùng là 90°.', en: 'The angles along leg BD are supplementary; they are equal only if both are 90°.' }
              },
              {
                text: { vi: 'Hai đường chéo BE, CD vuông góc', en: 'Diagonals BE and CD are perpendicular' },
                feedback: { vi: 'Hình không cho điều này. Dấu hiệu là hai đường chéo bằng nhau, không phải vuông góc.', en: 'The figure does not say this. The test needs equal diagonals, not perpendicular ones.' }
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
                text: { vi: 'x = 9', en: 'x = 9' },
                feedback: { vi: 'Hai đường chéo bằng nhau nên 2x + 4 = 18; cần trừ 4 trước khi chia cho 2.', en: 'Diagonals are equal so 2x + 4 = 18; subtract 4 before dividing by 2.' }
              },
              {
                text: { vi: 'x = 7', en: 'x = 7' },
                correct: true,
                feedback: { vi: 'Chuẩn! AC = BD nên 2x + 4 = 18, suy ra x = 7.', en: 'Right! AC = BD so 2x + 4 = 18, giving x = 7.' }
              },
              {
                text: { vi: 'x = 11', en: 'x = 11' },
                feedback: { vi: 'Chuyển vế +4 sang vế phải phải đổi dấu thành −4, không cộng thêm 4.', en: 'Moving +4 across the equals sign changes it to −4, not +4.' }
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
              vi: 'Bác thợ mộc đóng khung cửa sổ hình thang, cạnh trên song song cạnh dưới. Bác chỉ có thước dây. Bác cần so sánh gì để biết khung có phải hình thang cân không?',
              en: 'A carpenter builds a trapezoid window frame with its top parallel to its bottom. With only a tape measure, what should he compare to tell whether it is an isosceles trapezoid?'
            },
            explain: {
              vi: 'Hình thang có hai đường chéo bằng nhau là hình thang cân. Bác thợ kéo thước dây đo hai đường chéo: bằng nhau thì khung cân, khác nhau thì khung lệch (Định lí 3 SGK Toán 8 KNTT).',
              en: 'A trapezoid with equal diagonals is isosceles. The carpenter measures both diagonals: if they are equal the frame is isosceles, otherwise it is not.'
            },
            options: [
              {
                text: { vi: 'Độ dài hai đường chéo', en: 'The lengths of the two diagonals' },
                correct: true,
                feedback: { vi: 'Đúng! Theo Định lí 3, hình thang có hai đường chéo bằng nhau là hình thang cân.', en: 'Correct! A trapezoid with equal diagonals is isosceles.' }
              },
              {
                text: { vi: 'Độ dài hai cạnh bên', en: 'The lengths of the two legs' },
                feedback: { vi: 'Hai cạnh bên bằng nhau vẫn có thể là khung hình bình hành bị nghiêng.', en: 'Equal legs could still belong to a slanted parallelogram frame.' }
              },
              {
                text: { vi: 'Độ dài hai cạnh đáy', en: 'The lengths of the two bases' },
                feedback: { vi: 'Hai đáy không cho biết khung có lệch sang một bên hay không.', en: 'The bases do not show whether the frame leans to one side.' }
              }
            ]
          },
          {
            id: 'm8qu-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một mảnh vườn tứ giác lồi ABCD có Â = 95°, B̂ = 85°, Ĉ = 110°. Tính D̂, giải thích vì sao tổng 4 góc bằng 360°, và xét xem vườn có phải hình thang không.',
              en: 'Suppose a convex quadrilateral garden ABCD has ∠A = 95°, ∠B = 85°, and ∠C = 110°. Find ∠D, explain why the 4 angles sum to 360°, and check if the garden is a trapezoid.'
            },
            explain: {
              vi: 'D̂ = 360° − (95° + 85° + 110°) = 70°. Kẻ một đường chéo chia tứ giác thành 2 tam giác nên tổng bằng 180° + 180° = 360°. Ta có Â + B̂ = 180° nên AD // BC, suy ra mảnh vườn là hình thang.',
              en: '∠D = 360° − (95° + 85° + 110°) = 70°. One diagonal splits it into 2 triangles (360°). Since ∠A + ∠B = 180°, AD // BC, so the garden is a trapezoid.'
            },
            model: {
              vi: 'Góc D̂ = 360° − (95° + 85° + 110°) = 70°. Tổng bốn góc bằng 360° vì kẻ một đường chéo chia tứ giác lồi thành hai tam giác (180° + 180°). Do Â + B̂ = 95° + 85° = 180° (hai góc trong cùng phía bù nhau), nên AD // BC; mảnh vườn là hình thang.',
              en: '∠D = 360° − (95° + 85° + 110°) = 70°. One diagonal splits any convex quadrilateral into two 180° triangles (360°). Since ∠A + ∠B = 95° + 85° = 180° (co-interior supplementary angles), AD // BC, so the garden is a trapezoid.'
            },
            points: [
              { vi: 'Tính đúng D̂ = 360° − (95° + 85° + 110°) = 70°.', en: 'Compute ∠D = 360° − (95° + 85° + 110°) = 70°.' },
              { vi: 'Giải thích tổng 360° nhờ kẻ 1 đường chéo chia tứ giác thành 2 tam giác.', en: 'Explain the 360° sum via one diagonal splitting the quad into 2 triangles.' },
              { vi: 'Nhận ra Â + B̂ = 180° ⇒ AD // BC nên mảnh vườn là hình thang.', en: 'Deduce ∠A + ∠B = 180° ⇒ AD // BC, so the garden is a trapezoid.' }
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
            back: { vi: 'Hình bình hành không có góc vuông vẫn là hình thang có hai cạnh bên bằng nhau nhưng hai góc kề đáy khác nhau.', en: 'A non-rectangular parallelogram is a trapezoid with equal legs yet unequal base angles.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
