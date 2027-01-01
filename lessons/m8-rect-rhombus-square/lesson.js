/* Lesson: m8-rect-rhombus-square — Hình chữ nhật, hình thoi và hình vuông (Toán 8 KNTT · Chương III Bài 13–14). */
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

  /* Hook figure (distinct from all why-chain figures!): wooden doorframe checked with tape measure (does NOT print answer) */
  var picHook = card([
    '<rect x="92" y="22" width="216" height="128" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="8"/>',
    '<rect x="100" y="30" width="200" height="112" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>',
    '<line x1="100" y1="30" x2="300" y2="142" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 4"/>',
    '<line x1="300" y1="30" x2="100" y2="142" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="7 4"/>',
    '<text x="68" y="34" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="316" y="34" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="316" y="152" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="68" y="152" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="200" y="184" text-anchor="middle" font-size="21" font-weight="700" fill="#92400e">AB = CD · AD = BC · AC = BD</text>',
    biSvg(200, 214, 'Bốn góc có bằng 90°?', 'Are all four corners 90°?', { size: 21, fill: '#15803d' })
  ].join(''), 256);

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
    '<text x="86" y="38" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="298" y="38" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="298" y="150" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="150" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="193" y="72" font-size="21" font-weight="700" fill="#0f172a">O</text>',
    '<text x="200" y="182" text-anchor="middle" font-size="21" font-weight="700" fill="#dc2626">OA = OB = OC = OD</text>',
    biSvg(200, 212, 'Hình chữ nhật: 4 góc 90°', 'Rectangle: 4 right angles', { size: 21, fill: '#1d4ed8' })
  ].join(''), 256);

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
    '<text x="193" y="25" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="298" y="102" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="193" y="178" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="88" y="102" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="178" y="88" font-size="21" font-weight="700" fill="#0f172a">O</text>',
    '<text x="200" y="202" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">AC ⊥ BD</text>',
    biSvg(200, 232, 'Hình thoi: 4 cạnh bằng nhau', 'Rhombus: 4 equal sides', { size: 21, fill: '#15803d' })
  ].join(''), 274);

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
    '<text x="116" y="30" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="270" y="30" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="270" y="160" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="116" y="160" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="176" y="49" font-size="21" font-weight="700" fill="#7e22ce">45°</text>',
    '<text x="200" y="186" text-anchor="middle" font-size="21" font-weight="700" fill="#dc2626">AC = BD · AC ⊥ BD</text>',
    biSvg(200, 216, 'Vuông: 90°, 4 cạnh bằng nhau', 'Square: 90°, 4 equal sides', { size: 21, fill: '#7e22ce' })
  ].join(''), 258);

  /* Chain 4: Inclusion hierarchy Venn diagram */
  var picVenn = card([
    '<rect x="12" y="12" width="376" height="248" rx="14" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>',
    biSvg(200, 40, 'Hình bình hành', 'Parallelograms', { size: 21, fill: '#334155' }),
    '<ellipse cx="136" cy="162" rx="112" ry="78" fill="#dbeafe" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>',
    '<ellipse cx="264" cy="162" rx="112" ry="78" fill="#dcfce7" fill-opacity="0.65" stroke="#15803d" stroke-width="2"/>',
    biSvg(82, 152, 'Chữ nhật', 'Rectangle', { size: 21, enSize: 18, fill: '#1d4ed8' }),
    biSvg(318, 152, 'Hình thoi', 'Rhombus', { size: 21, enSize: 18, fill: '#15803d' }),
    biSvg(200, 152, 'Vuông', 'Square', { size: 21, enSize: 18, fill: '#7e22ce' })
  ].join(''), 272);

  /* Check figure (m8rr-c1): unnamed quadrilateral MNPQ with 4 right angles (does NOT mark diagonals equal) */
  /* Exact coords: M(100,38), N(300,38), P(300,152), Q(100,152) -> 200 x 114, I(200,95) */
  var picC1 = card([
    '<polygon points="100,38 300,38 300,152 100,152" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<polyline points="116,38 116,54 100,54" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="284,38 284,54 300,54" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="284,152 284,136 300,136" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="116,152 116,136 100,136" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="100" y1="38" x2="300" y2="152" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>',
    '<line x1="300" y1="38" x2="100" y2="152" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 3"/>',
    '<circle cx="200" cy="95" r="4" fill="#0f172a"/>',
    '<text x="74" y="42" font-size="21" font-weight="700" fill="#0f172a">M</text>',
    '<text x="308" y="42" font-size="21" font-weight="700" fill="#0f172a">N</text>',
    '<text x="308" y="160" font-size="21" font-weight="700" fill="#0f172a">P</text>',
    '<text x="74" y="160" font-size="21" font-weight="700" fill="#0f172a">Q</text>',
    '<text x="196" y="82" font-size="21" font-weight="700" fill="#0f172a">I</text>',
    biSvg(200, 198, 'Tứ giác MNPQ có 4 góc vuông', 'Quad MNPQ with 4 right angles', { size: 21, fill: '#1e3a8a' })
  ].join(''), 242);

  /* Practice 6 figure (m8rr-p6): unnamed quadrilateral EFGH with 4 equal sides (does NOT mark right angle at intersection) */
  /* Exact coords: E(200,32), F(292,94), G(200,156), H(108,94) -> 4 equal sides sqrt(92^2+62^2) */
  var picP6 = card([
    '<polygon points="200,32 292,94 200,156 108,94" fill="#ecfdf5" stroke="#15803d" stroke-width="2.4"/>',
    '<line x1="200" y1="32" x2="200" y2="156" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>',
    '<line x1="108" y1="94" x2="292" y2="94" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 3"/>',
    '<line x1="150" y1="59" x2="158" y2="67" stroke="#15803d" stroke-width="2.5"/>',
    '<line x1="242" y1="67" x2="250" y2="59" stroke="#15803d" stroke-width="2.5"/>',
    '<line x1="242" y1="121" x2="250" y2="129" stroke="#15803d" stroke-width="2.5"/>',
    '<line x1="150" y1="129" x2="158" y2="121" stroke="#15803d" stroke-width="2.5"/>',
    '<text x="193" y="24" font-size="21" font-weight="700" fill="#0f172a">E</text>',
    '<text x="300" y="100" font-size="21" font-weight="700" fill="#0f172a">F</text>',
    '<text x="193" y="176" font-size="21" font-weight="700" fill="#0f172a">G</text>',
    '<text x="86" y="100" font-size="21" font-weight="700" fill="#0f172a">H</text>',
    '<text x="178" y="116" font-size="21" font-weight="700" fill="#0f172a">K</text>',
    biSvg(200, 206, 'Tứ giác EFGH: 4 cạnh bằng nhau', 'Quad EFGH: 4 equal sides', { size: 21, fill: '#15803d' })
  ].join(''), 248);

  /* Connect figure (m8rr-p5): exact 8:6 rectangle (160 x 120) -> diagonal AC = 10 cm via Pythagoras */
  var picConnect = card([
    '<polygon points="110,44 270,44 270,164 110,164" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polygon points="110,44 270,44 270,164" fill="#fef3c7" fill-opacity="0.65"/>',
    '<line x1="110" y1="44" x2="270" y2="164" stroke="#dc2626" stroke-width="2.6"/>',
    '<polyline points="256,44 256,58 270,58" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<text x="86" y="46" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="278" y="46" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="278" y="174" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="86" y="174" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="190" y="32" text-anchor="middle" font-size="21" font-weight="700" fill="#1d4ed8">8 cm</text>',
    '<text x="284" y="112" font-size="21" font-weight="700" fill="#1d4ed8">6 cm</text>',
    '<text x="122" y="138" font-size="21" font-weight="700" fill="#dc2626">AC = ?</text>',
    biSvg(200, 206, 'ΔABC vuông tại B', 'Right triangle ABC at B', { size: 21, fill: '#b91c1c' })
  ].join(''), 250);

  /* Summary figure: 3 real shapes (rectangle, rhombus, square) paired with concise labels */
  var picSummary = card([
    /* Rectangle */
    '<rect x="24" y="24" width="112" height="62" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<polyline points="36,24 36,36 24,36" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>',
    '<line x1="24" y1="24" x2="136" y2="86" stroke="#dc2626" stroke-width="1.6"/>',
    '<line x1="136" y1="24" x2="24" y2="86" stroke="#dc2626" stroke-width="1.6"/>',
    biSvg(268, 46, 'Chữ nhật: AC = BD', 'Rectangle: AC = BD', { size: 21, enSize: 18, fill: '#1d4ed8' }),

    /* Rhombus */
    '<polygon points="80,108 136,144 80,180 24,144" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>',
    '<line x1="80" y1="108" x2="80" y2="180" stroke="#0f766e" stroke-width="1.6"/>',
    '<line x1="24" y1="144" x2="136" y2="144" stroke="#0f766e" stroke-width="1.6"/>',
    '<polyline points="80,134 90,134 90,144" fill="none" stroke="#dc2626" stroke-width="1.8"/>',
    biSvg(268, 138, 'Thoi: AC ⊥ BD', 'Rhombus: AC ⊥ BD', { size: 21, enSize: 18, fill: '#15803d' }),

    /* Square */
    '<rect x="48" y="200" width="64" height="64" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.2"/>',
    '<polyline points="58,200 58,210 48,210" fill="none" stroke="#7e22ce" stroke-width="1.8"/>',
    '<line x1="48" y1="200" x2="112" y2="264" stroke="#dc2626" stroke-width="1.6"/>',
    '<line x1="112" y1="200" x2="48" y2="264" stroke="#dc2626" stroke-width="1.6"/>',
    biSvg(268, 226, 'Vuông: cả hai', 'Square: both', { size: 21, enSize: 18, fill: '#7e22ce' })
  ].join(''), 284);

  root.KL.registerLesson({
    id: 'm8-rect-rhombus-square',
    version: 2,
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
          { text: { vi: 'Hình bình hành có AC = BD là hình chữ nhật', en: 'A parallelogram with AC = BD is a rectangle' } },
          { text: { vi: 'Mọi hình bình hành vốn đều có bốn góc vuông', en: 'Every parallelogram already has four right angles' } },
          { text: { vi: 'Hai đường chéo bằng nhau chứng tỏ là hình thoi', en: 'Equal diagonals prove the frame is a rhombus' } },
          { text: { vi: 'Đo đường chéo chỉ cho biết chu vi khung cửa', en: 'Measuring diagonals only checks the perimeter' } }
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
            text: { vi: 'Tắt điều kiện góc vuông, rồi bật riêng điều kiện "4 cạnh bằng nhau (AC ⊥ BD)" để tạo hình thoi.', en: 'Turn off the right-angle condition, then toggle only "4 equal sides (AC ⊥ BD)" to form a rhombus.' },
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
                alt: { vi: 'Hình vuông ABCD với 4 góc vuông, 4 cạnh bằng nhau và đường chéo chia mỗi góc thành hai góc 45°', en: 'Square ABCD with 4 right angles, 4 equal sides, and diagonals splitting each angle into two 45° angles' }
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
              figure: {
                svg: picC1,
                alt: {
                  vi: 'Tứ giác MNPQ có bốn góc vuông với hai đường chéo MP và NQ cắt nhau tại I',
                  en: 'Quadrilateral MNPQ with four right angles and diagonals MP, NQ meeting at I'
                }
              },
              prompt: {
                vi: 'Tứ giác MNPQ có bốn góc vuông, hai đường chéo cắt nhau tại I như hình. Vì sao tam giác IMN cân tại I?',
                en: 'Quadrilateral MNPQ has four right angles and its diagonals meet at I, as shown. Why is triangle IMN isosceles at I?'
              },
              explain: {
                vi: 'MNPQ có bốn góc vuông nên là hình chữ nhật: MP = NQ và I là trung điểm mỗi đường. Do đó IM = MP : 2 = NQ : 2 = IN, tam giác IMN cân tại I.',
                en: 'MNPQ has four right angles, so it is a rectangle: MP = NQ and I is the midpoint of each. So IM = MP / 2 = NQ / 2 = IN, and triangle IMN is isosceles at I.'
              },
              options: [
                {
                  text: { vi: 'MP = NQ và I là trung điểm của chúng', en: 'MP = NQ and I is the midpoint of both' },
                  correct: true,
                  feedback: { vi: 'Đúng! IM và IN là nửa của hai đường chéo bằng nhau nên IM = IN.', en: 'Correct! IM and IN are halves of equal diagonals, so IM = IN.' }
                },
                {
                  text: { vi: 'MP ⊥ NQ và I là trung điểm của chúng', en: 'MP ⊥ NQ and I is the midpoint of both' },
                  feedback: { vi: 'Hai đường chéo của hình chữ nhật này không vuông góc; vuông góc cũng không cho IM = IN.', en: 'The diagonals of this rectangle are not perpendicular, and being perpendicular would not give IM = IN.' }
                },
                {
                  text: { vi: 'MP là tia phân giác của góc QMN', en: 'MP bisects angle QMN' },
                  feedback: { vi: 'Đường chéo chỉ chia đôi góc vuông khi bốn cạnh bằng nhau; ở hình này MN dài hơn NP.', en: 'A diagonal bisects the right angle only if all sides are equal; here MN is longer than NP.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Hình minh họa tóm tắt hình chữ nhật, hình thoi và hình vuông', en: 'Illustrated summary of rectangle, rhombus, and square properties' }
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
              vi: 'Lan thấy tứ giác EFGH có hai đường chéo EG ⊥ FH và cắt nhau tại trung điểm mỗi đường, rồi kết luận ngay EFGH là hình vuông. Lan sai ở đâu?',
              en: 'Lan sees that quadrilateral EFGH has diagonals EG ⊥ FH that bisect each other, and at once concludes EFGH is a square. Where is Lan wrong?'
            },
            explain: {
              vi: 'EG và FH cắt nhau tại trung điểm mỗi đường nên EFGH là hình bình hành; thêm EG ⊥ FH thì là hình thoi. Ví dụ EG = 14 cm, FH = 18 cm vẫn thoả đề mà không phải hình vuông.',
              en: 'EG and FH bisect each other, so EFGH is a parallelogram; with EG ⊥ FH it is a rhombus. For example, EG = 14 cm and FH = 18 cm fit the facts, yet EFGH is not a square.'
            },
            options: [
              {
                text: { vi: 'Mới đủ để kết luận là hình thoi', en: 'It is only enough to prove a rhombus' },
                correct: true,
                feedback: { vi: 'Đúng! Cắt nhau tại trung điểm cho hình bình hành, thêm vuông góc cho hình thoi; chưa có gì về các góc.', en: 'Correct! Bisecting gives a parallelogram and perpendicular gives a rhombus; nothing is known about the angles yet.' }
              },
              {
                text: { vi: 'Mới đủ để kết luận là hình chữ nhật', en: 'It is only enough to prove a rectangle' },
                feedback: { vi: 'Hình chữ nhật cần một góc vuông ở đỉnh, còn góc vuông trong đề nằm giữa hai đường chéo.', en: 'A rectangle needs a right angle at a vertex; the right angle here is between the diagonals.' }
              },
              {
                text: { vi: 'Chưa đủ để kết luận là hình bình hành', en: 'It does not prove a parallelogram' },
                feedback: { vi: 'Hai đường chéo cắt nhau tại trung điểm mỗi đường đã đủ cho hình bình hành.', en: 'Diagonals that bisect each other are already enough for a parallelogram.' }
              }
            ]
          },
          {
            id: 'm8rr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Kéo dài hai cạnh đối của một hình vuông thêm cùng một đoạn, hai cạnh kia và bốn góc vuông giữ nguyên. Hai đường chéo mất tính chất nào?',
              en: 'Two opposite sides of a square are lengthened by the same amount, while the other two sides and all four right angles stay the same. Which property do the diagonals lose?'
            },
            explain: {
              vi: 'Hình vuông trở thành hình chữ nhật có hai cạnh kề khác nhau. Hai đường chéo vẫn bằng nhau và cắt nhau tại trung điểm mỗi đường, nhưng không còn vuông góc vì hình không còn là hình thoi.',
              en: 'The square becomes a rectangle with unequal adjacent sides. Its diagonals are still equal and bisect each other, but they are no longer perpendicular because the shape is not a rhombus.'
            },
            options: [
              {
                text: { vi: 'Vuông góc với nhau', en: 'Being perpendicular' },
                correct: true,
                feedback: { vi: 'Đúng! Hình mới là hình chữ nhật có hai cạnh kề khác nhau nên hai đường chéo không còn vuông góc.', en: 'Correct! The new shape is a rectangle with unequal adjacent sides, so its diagonals are no longer perpendicular.' }
              },
              {
                text: { vi: 'Dài bằng nhau', en: 'Being equal' },
                feedback: { vi: 'Bốn góc vẫn vuông nên hình mới là hình chữ nhật, hai đường chéo vẫn bằng nhau.', en: 'All four angles are still right angles, so the shape is a rectangle and its diagonals stay equal.' }
              },
              {
                text: { vi: 'Cắt nhau tại trung điểm', en: 'Bisecting each other' },
                feedback: { vi: 'Các cạnh đối vẫn song song và bằng nhau nên hai đường chéo vẫn cắt nhau tại trung điểm.', en: 'Opposite sides are still parallel and equal, so the diagonals still bisect each other.' }
              }
            ]
          },
          {
            id: 'm8rr-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tứ giác lồi PQRS có bốn cạnh bằng nhau và P̂ = Q̂. Tên gọi chính xác nhất của PQRS là gì?',
              en: 'Convex quadrilateral PQRS has four equal sides and ∠P = ∠Q. What is the most exact name for PQRS?'
            },
            explain: {
              vi: 'Bốn cạnh bằng nhau nên PQRS là hình thoi. Hai góc kề một cạnh bù nhau, lại bằng nhau, nên P̂ = Q̂ = 90°. Hình thoi có một góc vuông là hình vuông.',
              en: 'Four equal sides make PQRS a rhombus. Its adjacent angles are supplementary and equal, so ∠P = ∠Q = 90°. A rhombus with a right angle is a square.'
            },
            options: [
              {
                text: { vi: 'Hình vuông', en: 'Square' },
                correct: true,
                feedback: { vi: 'Đúng! PQRS là hình thoi nên P̂ + Q̂ = 180°; hai góc này bằng nhau thì mỗi góc 90°.', en: 'Correct! PQRS is a rhombus, so ∠P + ∠Q = 180°; as they are equal, each is 90°.' }
              },
              {
                text: { vi: 'Hình thoi', en: 'Rhombus' },
                feedback: { vi: 'Đúng là hình thoi, nhưng P̂ = Q̂ còn cho biết thêm. Hãy tính P̂ + Q̂.', en: 'It is a rhombus, but ∠P = ∠Q tells you more. Work out ∠P + ∠Q.' }
              },
              {
                text: { vi: 'Hình chữ nhật', en: 'Rectangle' },
                feedback: { vi: 'PQRS cũng là hình chữ nhật, nhưng bốn cạnh bằng nhau cho một tên chính xác hơn.', en: 'PQRS is a rectangle too, but its four equal sides give a more exact name.' }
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
              vi: 'Quan sát hình chữ nhật ABCD có chiều dài AB = 8 cm và chiều rộng BC = 6 cm. Áp dụng định lí Pythagore, hai đường chéo AC và BD dài bao nhiêu?',
              en: 'In rectangle ABCD with length AB = 8 cm and width BC = 6 cm, apply Pythagoras to find diagonals AC and BD.'
            },
            explain: {
              vi: 'Tam giác ABC vuông tại B nên AC² = 8² + 6² = 64 + 36 = 100 ⇒ AC = 10 cm. Hai đường chéo hình chữ nhật bằng nhau nên BD = AC = 10 cm.',
              en: 'In right ΔABC, AC² = 8² + 6² = 64 + 36 = 100 ⇒ AC = 10 cm. Equal rectangle diagonals give BD = AC = 10 cm.'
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
                feedback: { vi: 'Hai đường chéo hình chữ nhật luôn bằng nhau, nên AC và BD không thể khác nhau.', en: 'The diagonals of a rectangle are always equal, so AC and BD cannot have different lengths.' }
              }
            ]
          },
          {
            id: 'm8rr-p6',
            type: 'mcq',
            kind: 'explain',
            figure: {
              svg: picP6,
              alt: {
                vi: 'Tứ giác EFGH có bốn cạnh bằng nhau, hai đường chéo EG và FH cắt nhau tại K, FH dài hơn EG',
                en: 'Quadrilateral EFGH with four equal sides; diagonals EG and FH meet at K, and FH is longer than EG'
              }
            },
            prompt: {
              vi: 'Tứ giác EFGH có bốn cạnh bằng nhau, hai đường chéo cắt nhau tại K như hình. Tam giác KEF là tam giác gì?',
              en: 'Quadrilateral EFGH has four equal sides and its diagonals meet at K, as shown. What kind of triangle is KEF?'
            },
            explain: {
              vi: 'Bốn cạnh bằng nhau nên EFGH là hình thoi, hai đường chéo vuông góc tại K. Vì vậy tam giác KEF vuông tại K.',
              en: 'Four equal sides make EFGH a rhombus, so its diagonals are perpendicular at K. So triangle KEF is right-angled at K.'
            },
            options: [
              {
                text: { vi: 'Tam giác vuông tại K', en: 'Right-angled at K' },
                correct: true,
                feedback: { vi: 'Đúng! EFGH là hình thoi nên EG ⊥ FH, do đó góc EKF bằng 90°.', en: 'Correct! EFGH is a rhombus, so EG ⊥ FH and angle EKF is 90°.' }
              },
              {
                text: { vi: 'Tam giác cân tại K', en: 'Isosceles at K' },
                feedback: { vi: 'KE = KF chỉ khi hai đường chéo bằng nhau; trong hình, FH dài hơn EG.', en: 'KE = KF only if the diagonals are equal; in the figure FH is longer than EG.' }
              },
              {
                text: { vi: 'Tam giác đều', en: 'Equilateral' },
                feedback: { vi: 'Tam giác đều cần ba góc 60°. Hãy xem góc tạo bởi hai đường chéo tại K.', en: 'An equilateral triangle needs three 60° angles. Look at the angle between the diagonals at K.' }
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
              vi: 'Giả sử bác thợ mộc đóng khung cửa ABCD có AB = CD = 90 cm, AD = BC = 200 cm. Bác đo được AC = 222 cm, BD ≈ 216,6 cm. Bác cần chỉnh thế nào để bốn góc đều vuông?',
              en: 'Suppose a carpenter builds door frame ABCD with AB = CD = 90 cm and AD = BC = 200 cm. He measures AC = 222 cm and BD ≈ 216.6 cm. How should he adjust it so that all four corners are right angles?'
            },
            explain: {
              vi: 'Khung có các cạnh đối bằng nhau nên là hình bình hành. Để có bốn góc vuông thì hai đường chéo phải bằng nhau, khi đó mỗi đường bằng √(90² + 200²) ≈ 219,3 cm. AC đang dài hơn BD nên cần ép A và C lại gần nhau.',
              en: 'Opposite sides are equal, so the frame is a parallelogram. For four right angles the diagonals must be equal, each √(90² + 200²) ≈ 219.3 cm. AC is longer than BD, so A and C must be pushed together.'
            },
            options: [
              {
                text: { vi: 'Ép hai đỉnh A và C lại gần nhau', en: 'Push corners A and C closer together' },
                correct: true,
                feedback: { vi: 'Đúng! AC đang dài hơn. Ép A và C lại thì AC ngắn đi, BD dài ra, tới khi hai đường chéo bằng nhau.', en: 'Correct! AC is the longer one. Pushing A and C together shortens AC and lengthens BD until the diagonals are equal.' }
              },
              {
                text: { vi: 'Ép hai đỉnh B và D lại gần nhau', en: 'Push corners B and D closer together' },
                feedback: { vi: 'BD đang ngắn hơn AC; ép B và D lại càng làm hai đường chéo chênh nhau.', en: 'BD is already shorter than AC; pushing B and D together makes the difference bigger.' }
              },
              {
                text: { vi: 'Cưa ngắn hai cạnh AD và BC đi', en: 'Saw both sides AD and BC shorter' },
                feedback: { vi: 'Cưa đều hai cạnh đối thì khung vẫn là hình bình hành bị lệch, góc chưa vuông.', en: 'Cutting both opposite sides equally still leaves a slanted parallelogram; its corners are still not right angles.' }
              }
            ]
          },
          {
            id: 'm8rr-a2',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một khung diều hình thoi ABCD có hai đường chéo AC = 20 cm và BD = 48 cm cắt nhau tại O. Tính độ dài mỗi cạnh của khung diều và nêu hai tính chất đường chéo hình thoi đã dùng.',
              en: 'Suppose a rhombus kite frame ABCD has diagonals AC = 20 cm and BD = 48 cm meeting at O. Find the length of each side and state the two rhombus diagonal properties you used.'
            },
            explain: {
              vi: 'Hai đường chéo hình thoi cắt nhau tại trung điểm mỗi đường nên OA = 10 cm, OB = 24 cm; chúng vuông góc nên tam giác AOB vuông tại O. Theo Pythagore, AB = √(10² + 24²) = √676 = 26 cm. Mỗi cạnh dài 26 cm.',
              en: 'Rhombus diagonals bisect each other, so OA = 10 cm and OB = 24 cm; they are perpendicular, so triangle AOB is right-angled at O. By Pythagoras, AB = √(10² + 24²) = √676 = 26 cm. Each side is 26 cm.'
            },
            model: {
              vi: 'ABCD là hình thoi nên hai đường chéo cắt nhau tại trung điểm mỗi đường: OA = 20 : 2 = 10 cm, OB = 48 : 2 = 24 cm. Hai đường chéo vuông góc nên tam giác AOB vuông tại O. Theo định lí Pythagore: AB = √(10² + 24²) = √676 = 26 cm. Mỗi cạnh khung diều dài 26 cm.',
              en: 'ABCD is a rhombus, so its diagonals bisect each other: OA = 20 / 2 = 10 cm and OB = 48 / 2 = 24 cm. The diagonals are perpendicular, so triangle AOB is right-angled at O. By Pythagoras, AB = √(10² + 24²) = √676 = 26 cm. Each side of the kite frame is 26 cm.'
            },
            points: [
              { vi: 'Nêu hai tính chất: hai đường chéo cắt nhau tại trung điểm mỗi đường và vuông góc với nhau.', en: 'State both properties: the diagonals bisect each other and are perpendicular.' },
              { vi: 'Tính đúng OA = 10 cm và OB = 24 cm.', en: 'Compute OA = 10 cm and OB = 24 cm.' },
              { vi: 'Dùng định lí Pythagore tính đúng mỗi cạnh dài 26 cm.', en: 'Use Pythagoras to get 26 cm for each side.' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8rr-r1',
            front: { vi: 'Tính chất đường chéo hình chữ nhật và hệ quả trong tam giác vuông?', en: 'Rectangle diagonal property and right-triangle corollary?' },
            back: { vi: 'Hai đường chéo có cùng độ dài và giao điểm là trung điểm mỗi đường; trung tuyến ứng với cạnh huyền tam giác vuông bằng nửa cạnh huyền.', en: 'Both diagonals share the same length and intersect at their midpoints; the median to a right triangle’s hypotenuse equals half the hypotenuse.' }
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
