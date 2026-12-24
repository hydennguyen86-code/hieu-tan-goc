/* Lesson: m8-thales — Định lí Thalès trong tam giác (Toán 8 KNTT · Chương IV Bài 15). */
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

  /* Hook figure (distinct from all why-chain figures): the canal crosses EC and BC only; A, B, D, E stay on the near bank.
   * To scale, 1 m = 8.5 px: AB = 20 m, AC = 25 m. A(170,26), B(86.4,174), C(322.5,174); t = 8/20 = 0.4 => D(136.6,85.2), E(231,85.2). */
  var picHook = card([
    '<polygon points="310,60 346,60 232,190 196,190" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/>',
    '<polygon points="170,26 86.4,174 322.5,174" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="136.6" y1="85.2" x2="231" y2="85.2" stroke="#0f766e" stroke-width="2.8"/>',
    '<line x1="86.4" y1="174" x2="322.5" y2="174" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="170" cy="26" r="4" fill="#1d4ed8"/>',
    '<circle cx="136.6" cy="85.2" r="4" fill="#0f766e"/>',
    '<circle cx="231" cy="85.2" r="4" fill="#0f766e"/>',
    '<circle cx="86.4" cy="174" r="4" fill="#1d4ed8"/>',
    '<circle cx="322.5" cy="174" r="4" fill="#1d4ed8"/>',
    '<text x="170" y="18" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="127" y="88" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="241" y="86" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">E</text>',
    '<text x="77" y="184" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="332" y="184" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="141" y="54" text-anchor="end" font-size="21" font-weight="700" fill="#1d4ed8">8 m</text>',
    '<text x="213" y="50" text-anchor="start" font-size="21" font-weight="700" fill="#1d4ed8">10 m</text>',
    '<text x="99" y="136" text-anchor="end" font-size="21" font-weight="700" fill="#b45309">12 m</text>',
    '<text x="306" y="148" text-anchor="start" font-size="21" font-weight="700" fill="#dc2626">?</text>',
    '<text x="178" y="140" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">DE // BC</text>',
    biSvg(200, 214, 'Đo trên bờ để tính EC', 'Measure on bank to find EC', { size: 21, fill: '#334155' })
  ].join(''), 256);

  /* Chain 1: Segment ratio & proportional segments. Scale: 1 cm = 14 px (AB=4→56, CD=10→140; EF=2→28, GH=5→70). */
  var picRatios = card([
    '<line x1="24" y1="54" x2="80" y2="54" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="24" y1="100" x2="164" y2="100" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="224" y1="54" x2="252" y2="54" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="224" y1="100" x2="294" y2="100" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>',
    '<text x="24" y="42" font-size="21" font-weight="700" fill="#1d4ed8">AB = 4 cm</text>',
    '<text x="24" y="88" font-size="21" font-weight="700" fill="#0f766e">CD = 10 cm</text>',
    '<text x="224" y="42" font-size="21" font-weight="700" fill="#1d4ed8">EF = 2 cm</text>',
    '<text x="224" y="88" font-size="21" font-weight="700" fill="#0f766e">GH = 5 cm</text>',
    '<rect x="20" y="124" width="360" height="44" rx="8" fill="#eff6ff" stroke="#93c5fd"/>',
    '<text x="200" y="153" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">AB : CD = 2 : 5 = EF : GH</text>',
    biSvg(200, 202, 'Hai cặp đoạn thẳng tỉ lệ', 'Proportional segment pairs', { size: 21, fill: '#334155' })
  ].join(''), 246);

  /* Chain 2: Direct Thales + corollary on scalene triangle A(160,24), B(54,166), C(346,166), t=1/3.
   * M(124.7,71.3), N(222,71.3). */
  var picDirect = card([
    '<polygon points="160,24 54,166 346,166" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="124.7" y1="71.3" x2="222" y2="71.3" stroke="#0f766e" stroke-width="3"/>',
    '<line x1="54" y1="166" x2="346" y2="166" stroke="#0f766e" stroke-width="3"/>',
    '<polyline points="170,66 179,71 170,76" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<polyline points="196,161 205,166 196,171" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<text x="160" y="18" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="45" y="174" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="355" y="174" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="115" y="74" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">M</text>',
    '<text x="232" y="72" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">N</text>',
    '<text x="180" y="128" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">MN // BC</text>',
    '<text x="200" y="198" text-anchor="middle" font-size="21" font-weight="700" fill="#1e3a8a">AM/AB = AN/AC = MN/BC</text>',
    biSvg(200, 228, 'Định lí Thalès và hệ quả', 'Thales theorem & corollary', { size: 21, fill: '#0f766e' })
  ].join(''), 270);

  /* Chain 3: Converse Thales on A(168,26), B(56,162), C(344,162).
   * Parallel cut t=0.4: M(123.2,80.4), N(238.4,80.4). Non-parallel cut t2=0.7: K(291.2,121.2). */
  var picConverse = card([
    '<polygon points="168,26 56,162 344,162" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="123.2" y1="80.4" x2="238.4" y2="80.4" stroke="#15803d" stroke-width="3"/>',
    '<line x1="123.2" y1="80.4" x2="291.2" y2="121.2" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"/>',
    '<text x="168" y="20" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="47" y="170" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="353" y="170" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="113" y="84" text-anchor="end" font-size="21" font-weight="700" fill="#15803d">M</text>',
    '<text x="250" y="80" text-anchor="start" font-size="21" font-weight="700" fill="#15803d">N</text>',
    '<text x="306" y="126" text-anchor="start" font-size="21" font-weight="700" fill="#dc2626">K</text>',
    '<text x="200" y="194" text-anchor="middle" font-size="21" font-weight="700" fill="#15803d">✓ AM/MB = AN/NC ⇒ MN // BC</text>',
    biSvg(200, 224, 'Tỉ số bằng nhau ⇒ song song', 'Equal ratios ⇒ parallel', { size: 21, fill: '#0f766e' })
  ].join(''), 266);

  /* Check figure (m8th-c1): Triangle PQR with ST // QR (renamed vertices, no formula printed).
   * P(160,26), Q(56,166), R(344,166); t=0.4 => S(118.4,82), T(233.6,82). */
  var picC1 = card([
    '<polygon points="160,26 56,166 344,166" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>',
    '<line x1="118.4" y1="82" x2="233.6" y2="82" stroke="#0f766e" stroke-width="3"/>',
    '<polyline points="172,77 181,82 172,87" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<polyline points="196,161 205,166 196,171" fill="none" stroke="#0f766e" stroke-width="2.2"/>',
    '<circle cx="118.4" cy="82" r="4" fill="#0f766e"/>',
    '<circle cx="233.6" cy="82" r="4" fill="#0f766e"/>',
    '<text x="160" y="20" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">P</text>',
    '<text x="47" y="174" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">Q</text>',
    '<text x="353" y="174" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">R</text>',
    '<text x="109" y="84" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">S</text>',
    '<text x="245" y="82" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">T</text>',
    biSvg(200, 206, 'Tam giác PQR có ST // QR', 'Triangle PQR with ST // QR', { size: 21, fill: '#1e3a8a' })
  ].join(''), 250);

  /* Practice 1 figure, to scale, 1 cm = 13.5 px: AB = 12 cm, AC = 16 cm.
   * A(150,26), B(84.1,174), C(307.3,174); t = 3/12 = 0.25 => D(133.5,63), E(189.3,63). */
  var picP1 = card([
    '<polygon points="150,26 84.1,174 307.3,174" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="133.5" y1="63" x2="189.3" y2="63" stroke="#0f766e" stroke-width="2.8"/>',
    '<text x="150" y="19" text-anchor="middle" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="75" y="182" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="317" y="182" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="121" y="74" text-anchor="end" font-size="21" font-weight="700" fill="#0f766e">D</text>',
    '<text x="205" y="72" text-anchor="start" font-size="21" font-weight="700" fill="#0f766e">E</text>',
    '<text x="131" y="48" text-anchor="end" font-size="21" font-weight="700" fill="#1d4ed8">3</text>',
    '<text x="98" y="124" text-anchor="end" font-size="21" font-weight="700" fill="#1d4ed8">9</text>',
    '<text x="182" y="44" text-anchor="start" font-size="21" font-weight="700" fill="#1d4ed8">4</text>',
    '<text x="268" y="122" text-anchor="start" font-size="21" font-weight="700" fill="#dc2626">x</text>',
    biSvg(200, 210, 'Cho DE // BC, tìm x = EC', 'Given DE // BC, find x = EC', { size: 21, fill: '#0f766e' })
  ].join(''), 254);

  /* Connect figure (m8th-p6): parallelogram ABCD with PQ // BC cutting AC at O. To scale, 1 cm = 13 px: AB = 10 cm, AC = 20 cm.
   * A(80,34), B(210,34), C(310.6,154), D(180.6,154); t = 4/10 = 0.4 => P(132,34), Q(232.6,154), O(172.2,82). */
  var picConnect = card([
    '<polygon points="80,34 210,34 310.6,154 180.6,154" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>',
    '<line x1="80" y1="34" x2="310.6" y2="154" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/>',
    '<line x1="132" y1="34" x2="232.6" y2="154" stroke="#0f766e" stroke-width="2.8"/>',
    '<circle cx="172.2" cy="82" r="4.5" fill="#dc2626"/>',
    '<text x="70" y="42" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">A</text>',
    '<text x="220" y="34" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">B</text>',
    '<text x="320" y="162" text-anchor="start" font-size="21" font-weight="700" fill="#0f172a">C</text>',
    '<text x="171" y="164" text-anchor="end" font-size="21" font-weight="700" fill="#0f172a">D</text>',
    '<text x="132" y="26" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">P</text>',
    '<text x="232.6" y="176" text-anchor="middle" font-size="21" font-weight="700" fill="#0f766e">Q</text>',
    '<text x="184" y="78" text-anchor="start" font-size="21" font-weight="700" fill="#dc2626">O</text>',
    biSvg(200, 208, 'Hình bình hành ABCD · PQ // BC', 'Parallelogram ABCD · PQ // BC', { size: 21, fill: '#1e3a8a' })
  ].join(''), 252);

  /* Summary diagram: real mini triangle drawings paired with concise labels */
  var picSummary = card([
    /* Row 1: Direct Thales triangle */
    '<polygon points="68,18 22,88 122,88" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>',
    '<line x1="49" y1="47" x2="90" y2="47" stroke="#0f766e" stroke-width="2.6"/>',
    biSvg(262, 42, 'Thuận: MN // BC', 'Direct: MN // BC', { size: 21, enSize: 18, fill: '#1d4ed8' }),
    '<text x="262" y="92" text-anchor="middle" font-size="21" font-weight="700" fill="#1e293b">AM/AB=AN/AC=MN/BC</text>',

    /* Row 2: Converse Thales triangle */
    '<polygon points="68,116 22,186 122,186" fill="#ecfdf5" stroke="#0f766e" stroke-width="2"/>',
    '<line x1="49" y1="145" x2="90" y2="145" stroke="#15803d" stroke-width="2.6"/>',
    '<line x1="49" y1="145" x2="105" y2="164" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>',
    biSvg(262, 140, 'Đảo: tỉ số bằng ⇒ //', 'Converse: equal ⇒ //', { size: 21, enSize: 18, fill: '#0f766e' }),
    '<text x="262" y="190" text-anchor="middle" font-size="21" font-weight="700" fill="#1e293b">AM/MB = AN/NC</text>',

    /* Row 3: Matching segments */
    '<line x1="24" y1="230" x2="72" y2="230" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>',
    '<line x1="24" y1="256" x2="116" y2="256" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>',
    biSvg(262, 238, 'Ghép đúng cặp đoạn', 'Pair matching segments', { size: 21, enSize: 18, fill: '#92400e' })
  ].join(''), 284);

  root.KL.registerLesson({
    id: 'm8-thales',
    version: 2,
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
          vi: 'Giả sử nhóm em cần biết khoảng cách EC qua một con kênh. A, B, D, E ở bờ gần, C ở bờ bên kia. Trên bãi đất khô, cách xa mép nước, các bạn cắm cọc sao cho DE // BC và đo được AD = 8 m, DB = 12 m, AE = 10 m.',
          en: 'Suppose your team needs distance EC across a canal. A, B, D, E are on the near bank and C is on the far bank. On dry ground well back from the water, you set stakes so that DE // BC and measure AD = 8 m, DB = 12 m, AE = 10 m.'
        },
        prompt: {
          vi: 'Không cần qua bờ bên kia, em dự đoán đoạn EC dài bao nhiêu mét?',
          en: 'Without crossing to the far bank, how many metres long do you predict segment EC is?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Tam giác ABC có DE song song BC; con kênh cắt ngang EC và BC, điểm C ở bờ bên kia',
            en: 'Triangle ABC with DE parallel to BC; the canal crosses EC and BC, with C on the far bank'
          }
        },
        options: [
          { text: { vi: '14 m, lấy đoạn trên cộng thêm đúng 4 m', en: '14 m, adding 4 m to the upper segment' } },
          { text: { vi: '15 m, giữ nguyên cùng tỉ số chia 8 : 12', en: '15 m, keeping the same split ratio 8 : 12' } },
          { text: { vi: '12 m, bằng luôn độ dài đoạn DB đối diện', en: '12 m, equal to the opposite segment DB' } }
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
                alt: { vi: 'Minh hoạ đoạn thẳng tỉ lệ AB : CD = 4 : 10 = 2 : 5 = EF : GH', en: 'Proportional segments AB : CD = 4 : 10 = 2 : 5 = EF : GH' }
              },
              {
                text: {
                  vi: 'Định lí Thalès: M thuộc AB, N thuộc AC, MN // BC thì AM/AB = AN/AC. Hệ quả: MN/BC = AM/AB.',
                  en: "Thales's theorem: with M on AB, N on AC, MN // BC gives AM/AB = AN/AC. Corollary: MN/BC = AM/AB."
                },
                svg: picDirect,
                alt: { vi: 'Tam giác ABC có MN song song BC tạo các đoạn thẳng tương ứng tỉ lệ', en: 'Triangle ABC with MN parallel to BC creating proportional segments' }
              },
              {
                text: {
                  vi: 'Định lí Thalès đảo: M thuộc AB, N thuộc AC, nếu AM/MB = AN/NC (hay AM/AB = AN/AC) thì MN // BC.',
                  en: 'Converse of Thales: with M on AB and N on AC, if AM/MB = AN/NC (or AM/AB = AN/AC), then MN // BC.'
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
              figure: {
                svg: picC1,
                alt: {
                  vi: 'Tam giác PQR có đường thẳng ST song song với cạnh đáy QR',
                  en: 'Triangle PQR with segment ST parallel to base QR'
                }
              },
              prompt: {
                vi: 'Quan sát tam giác PQR có ST // QR trên hình (S thuộc PQ, T thuộc PR). Tỉ lệ thức nào sau đây luôn đúng?',
                en: 'Look at triangle PQR with ST // QR in the figure (S on PQ, T on PR). Which proportion is always true?'
              },
              explain: {
                vi: 'ST // QR nên các đoạn tương ứng trên PQ và PR tỉ lệ. Đoạn dưới trên cả cạnh ở hai bên bằng nhau: SQ / PQ = TR / PR.',
                en: 'ST // QR, so matching segments on PQ and PR are proportional. Lower part over whole side is the same on both sides: SQ / PQ = TR / PR.'
              },
              options: [
                {
                  text: { vi: 'PS / PQ = PT / TR', en: 'PS / PQ = PT / TR' },
                  feedback: { vi: 'Vế trái chia cho cả cạnh PQ, vế phải lại chia cho đoạn dưới TR nên không tương ứng.', en: 'The left divides by whole side PQ, but the right divides by lower part TR, so they do not match.' }
                },
                {
                  text: { vi: 'SQ / PQ = TR / PR', en: 'SQ / PQ = TR / PR' },
                  correct: true,
                  feedback: { vi: 'Đúng! Cả hai vế đều lấy đoạn dưới chia cho cả cạnh.', en: 'Correct! Both sides divide the lower part by the whole side.' }
                },
                {
                  text: { vi: 'PS / TR = PT / SQ', en: 'PS / TR = PT / SQ' },
                  feedback: { vi: 'Mẫu số ở mỗi vế lấy từ cạnh bên kia nên các đoạn không tương ứng.', en: 'Each denominator comes from the other side, so the segments do not match.' }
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
            text: { vi: 'M ∈ AB, N ∈ AC, MN // BC: AM/AB = AN/AC = MN/BC.', en: 'M on AB, N on AC, MN // BC: AM/AB = AN/AC = MN/BC.' },
            svg: picDirect,
            alt: { vi: 'Định lí Thalès thuận và hệ quả', en: 'Direct Thales and corollary' }
          },
          {
            text: { vi: 'M ∈ AB, N ∈ AC, AM/MB = AN/NC thì MN // BC.', en: 'M on AB, N on AC, AM/MB = AN/NC gives MN // BC.' },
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
              alt: { vi: 'Tam giác ABC có DE song song BC với AD = 3, DB = 9, AE = 4 và EC = x', en: 'Triangle ABC with DE parallel to BC, AD = 3, DB = 9, AE = 4, EC = x' }
            },
            prompt: {
              vi: 'Tam giác ABC có D thuộc AB, E thuộc AC, DE // BC. Biết AD = 3 cm, DB = 9 cm, AE = 4 cm. Độ dài x = EC bằng bao nhiêu?',
              en: 'In triangle ABC, D is on AB, E is on AC, and DE // BC. Given AD = 3 cm, DB = 9 cm, AE = 4 cm, what is x = EC?'
            },
            explain: {
              vi: 'Vì DE // BC nên AD / DB = AE / EC, tức 3 / 9 = 4 / x, suy ra x = 4 × 9 : 3 = 12 cm.',
              en: 'Since DE // BC, AD / DB = AE / EC, so 3 / 9 = 4 / x, giving x = 4 × 9 : 3 = 12 cm.'
            },
            options: [
              {
                text: { vi: '10 cm', en: '10 cm' },
                feedback: { vi: 'Em đã cộng thêm hiệu (9 − 3) vào AE thay vì giữ nguyên tỉ số 3 : 9.', en: 'You added the difference (9 − 3) to AE instead of keeping the ratio 3 : 9.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 3 : 9 = 4 : 12 = 1 : 3 nên EC = 12 cm.', en: 'Right! 3 : 9 = 4 : 12 = 1 : 3, so EC = 12 cm.' }
              },
              {
                text: { vi: '16 cm', en: '16 cm' },
                feedback: { vi: '16 cm là độ dài cả cạnh AC (4 + 12), còn đề hỏi riêng đoạn EC.', en: '16 cm is the whole side AC (4 + 12), while the question asks for EC.' }
              }
            ]
          },
          {
            id: 'm8th-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Tam giác ABC có D thuộc AB, E thuộc AC, AD = 3 cm, DB = 7 cm, AE = 9 cm. An viết: "3 / 7 = 9 / EC nên EC = 21 cm." An sai ở đâu?',
              en: 'In triangle ABC, D is on AB and E is on AC, with AD = 3 cm, DB = 7 cm, AE = 9 cm. An writes: "3 / 7 = 9 / EC, so EC = 21 cm." What is wrong?'
            },
            explain: {
              vi: 'Định lí Thalès cần điều kiện DE // BC. Đề chỉ cho D thuộc AB, E thuộc AC, nên chưa tính được EC. Nếu biết thêm DE // BC thì EC = 9 × 7 : 3 = 21 cm.',
              en: 'Thales needs DE // BC. The problem only says D is on AB and E is on AC, so EC cannot be found yet. If DE // BC were also given, EC = 9 × 7 : 3 = 21 cm.'
            },
            options: [
              {
                text: { vi: 'An phải viết 3 / 10 = 9 / EC mới đúng', en: 'An should have written 3 / 10 = 9 / EC' },
                feedback: { vi: '3 / 10 là đoạn trên chia cả cạnh, còn 9 / EC là đoạn trên chia đoạn dưới, nên không tương ứng.', en: '3 / 10 is top over whole side, but 9 / EC is top over lower part, so they do not match.' }
              },
              {
                text: { vi: 'An chưa biết DE có song song BC không', en: 'An does not know whether DE // BC' },
                correct: true,
                feedback: { vi: 'Đúng! Đề không cho DE // BC nên chưa được dùng định lí Thalès; EC có thể là số khác.', en: 'Correct! DE // BC is not given, so Thales cannot be used yet; EC could be another length.' }
              },
              {
                text: { vi: 'An phải lấy 9 cộng thêm hiệu 7 − 3', en: 'An should have added 7 − 3 to 9' },
                feedback: { vi: 'Kể cả khi DE // BC, hai cạnh có cùng tỉ số chứ không có cùng hiệu.', en: 'Even when DE // BC, the two sides share a ratio, not a difference.' }
              }
            ]
          },
          {
            id: 'm8th-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trên hai cạnh AB, AC của tam giác ABC lấy M thuộc AB, N thuộc AC sao cho AM = 10 cm, MB = 14 cm, AN = 15 cm, NC = 21 cm. Kết luận nào đúng?',
              en: 'In triangle ABC, M is on side AB and N is on side AC, with AM = 10 cm, MB = 14 cm, AN = 15 cm, NC = 21 cm. Which conclusion is right?'
            },
            explain: {
              vi: 'AM : MB = 10 : 14 = 5 : 7 và AN : NC = 15 : 21 = 5 : 7. M thuộc AB, N thuộc AC và hai tỉ số bằng nhau nên MN // BC (Thalès đảo).',
              en: 'AM : MB = 10 : 14 = 5 : 7 and AN : NC = 15 : 21 = 5 : 7. M is on AB, N is on AC, and the ratios are equal, so MN // BC (converse of Thales).'
            },
            options: [
              {
                text: { vi: 'MN song song với BC', en: 'MN is parallel to BC' },
                correct: true,
                feedback: { vi: 'Đúng! 10 : 14 = 15 : 21 = 5 : 7, nên MN // BC theo định lí Thalès đảo.', en: 'Correct! 10 : 14 = 15 : 21 = 5 : 7, so MN // BC by the converse of Thales.' }
              },
              {
                text: { vi: 'MN không song song với BC', en: 'MN is not parallel to BC' },
                feedback: { vi: 'AM khác AN không quan trọng. Hãy rút gọn 10 : 14 và 15 : 21 rồi so sánh.', en: 'AM and AN need not be equal. Simplify 10 : 14 and 15 : 21, then compare.' }
              },
              {
                text: { vi: 'Phải biết thêm góc A mới kết luận được', en: 'Angle A is needed to decide' },
                feedback: { vi: 'Định lí Thalès đảo chỉ cần các tỉ số trên hai cạnh, với góc A bất kì.', en: 'The converse of Thales needs only the ratios on two sides, for any angle A.' }
              }
            ]
          },
          {
            id: 'm8th-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Tam giác ABC có AB = 10 cm, AC = 40 cm, D thuộc AB, E thuộc AC, DE // BC, AD = 5 cm. Nếu dời D để AD = 7 cm thì AE phải dài bao nhiêu để DE vẫn song song với BC?',
              en: 'Triangle ABC has AB = 10 cm, AC = 40 cm, D on AB, E on AC, DE // BC, and AD = 5 cm. If D moves so that AD = 7 cm, how long must AE be to keep DE parallel to BC?'
            },
            explain: {
              vi: 'DE // BC khi AD / AB = AE / AC. Với AD = 7 cm: 7 / 10 = AE / 40, suy ra AE = 40 × 7 : 10 = 28 cm. AD thêm 2 cm nhưng AE phải thêm nhiều hơn 2 cm.',
              en: 'DE // BC when AD / AB = AE / AC. With AD = 7 cm: 7 / 10 = AE / 40, so AE = 40 × 7 : 10 = 28 cm. AD grows by 2 cm, but AE must grow by more than 2 cm.'
            },
            options: [
              {
                text: { vi: '28 cm', en: '28 cm' },
                correct: true,
                feedback: { vi: 'Đúng! AE / 40 = 7 / 10 nên AE = 28 cm.', en: 'Correct! AE / 40 = 7 / 10, so AE = 28 cm.' }
              },
              {
                text: { vi: '22 cm', en: '22 cm' },
                feedback: { vi: 'Lúc đầu AE = 20 cm, cộng thêm 2 cm như AD là sai: 22 / 40 khác 7 / 10.', en: 'AE starts at 20 cm. Adding 2 cm as for AD does not work: 22 / 40 is not 7 / 10.' }
              },
              {
                text: { vi: '20 cm', en: '20 cm' },
                feedback: { vi: '20 cm là vị trí cũ của E. Khi D dời mà E đứng yên thì DE hết song song với BC.', en: '20 cm is the old position of E. If D moves and E stays, DE is no longer parallel to BC.' }
              }
            ]
          },
          {
            id: 'm8th-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tam giác ABC có M thuộc AB, N thuộc AC, MN // BC. Biết AM = 5 cm, AB = 15 cm, BC = 18 cm. Độ dài MN bằng bao nhiêu?',
              en: 'In triangle ABC, M is on AB, N is on AC, and MN // BC. Given AM = 5 cm, AB = 15 cm, BC = 18 cm, what is MN?'
            },
            explain: {
              vi: 'Theo hệ quả định lí Thalès: MN / BC = AM / AB = 5 / 15 = 1 / 3, suy ra MN = 18 : 3 = 6 cm.',
              en: 'By the Thales corollary: MN / BC = AM / AB = 5 / 15 = 1 / 3, so MN = 18 : 3 = 6 cm.'
            },
            options: [
              {
                text: { vi: '6 cm', en: '6 cm' },
                correct: true,
                feedback: { vi: 'Đúng! AM : AB = 1 : 3 nên MN = 18 : 3 = 6 cm.', en: 'Correct! AM : AB = 1 : 3, so MN = 18 : 3 = 6 cm.' }
              },
              {
                text: { vi: '9 cm', en: '9 cm' },
                feedback: { vi: 'Em đã dùng AM : MB = 5 : 10. Tỉ số MN / BC phải bằng AM / AB, tức 5 : 15.', en: 'You used AM : MB = 5 : 10. MN / BC must equal AM / AB, which is 5 : 15.' }
              },
              {
                text: { vi: '12 cm', en: '12 cm' },
                feedback: { vi: '12 cm ứng với MB : AB = 10 : 15. Tỉ số phải tính từ đỉnh A.', en: '12 cm comes from MB : AB = 10 : 15. The ratio must start from vertex A.' }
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
              vi: 'Nối với bài Hình bình hành và Tỉ lệ thức: hình bình hành ABCD có P thuộc AB, Q thuộc CD, PQ // BC, PQ cắt AC tại O. Biết AP = 4 cm, PB = 6 cm, AC = 20 cm. AO dài bao nhiêu?',
              en: 'Connecting Parallelograms and Proportions: parallelogram ABCD has P on AB, Q on CD, PQ // BC, and PQ meets AC at O. Given AP = 4 cm, PB = 6 cm, AC = 20 cm, how long is AO?'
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
              vi: 'Giả sử B ở bờ gần, C ở bờ kia con rạch. Trên bãi đất khô, cách xa mép nước, nhóm em cắm cọc A, D thuộc AB, E thuộc AC, DE // BC và đo AD = 12 m, DB = 18 m, DE = 10 m. BC dài bao nhiêu?',
              en: 'Suppose B is on the near bank of a canal and C is on the far bank. On dry ground well back from the water, your team stakes A, D on AB and E on AC with DE // BC, and measures AD = 12 m, DB = 18 m, DE = 10 m. How long is BC?'
            },
            explain: {
              vi: 'AB = 12 + 18 = 30 m. Theo hệ quả định lí Thalès: DE / BC = AD / AB = 12 / 30 = 2 / 5, suy ra BC = 10 × 5 : 2 = 25 m.',
              en: 'AB = 12 + 18 = 30 m. By the Thales corollary: DE / BC = AD / AB = 12 / 30 = 2 / 5, so BC = 10 × 5 : 2 = 25 m.'
            },
            options: [
              {
                text: { vi: '15 m', en: '15 m' },
                feedback: { vi: 'Em đã dùng AD / DB = 12 / 18. Với DE và BC phải dùng AD / AB = 12 / 30.', en: 'You used AD / DB = 12 / 18. For DE and BC you must use AD / AB = 12 / 30.' }
              },
              {
                text: { vi: '25 m', en: '25 m' },
                correct: true,
                feedback: { vi: 'Đúng! AB = 30 m, DE / BC = 12 / 30 = 2 / 5 nên BC = 25 m.', en: 'Correct! AB = 30 m and DE / BC = 12 / 30 = 2 / 5, so BC = 25 m.' }
              },
              {
                text: { vi: '30 m', en: '30 m' },
                feedback: { vi: '30 m là độ dài AB = 12 + 18, không phải BC.', en: '30 m is AB = 12 + 18, not BC.' }
              }
            ]
          },
          {
            id: 'm8th-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử vì kèo mái nhà có dạng tam giác ABC, AB = 300 cm, BC = 270 cm. Bác thợ mộc gắn thanh ngang MN // BC, M thuộc AB, N thuộc AC, với MB = 100 cm. Thanh MN dài bao nhiêu?',
              en: 'Suppose a roof truss is a triangle ABC with AB = 300 cm and BC = 270 cm. A carpenter fits a crossbar MN // BC, with M on AB, N on AC, and MB = 100 cm. How long is MN?'
            },
            explain: {
              vi: 'AM = AB − MB = 300 − 100 = 200 cm. MN // BC nên MN / BC = AM / AB = 200 / 300 = 2 / 3, suy ra MN = 270 × 2 : 3 = 180 cm.',
              en: 'AM = AB − MB = 300 − 100 = 200 cm. As MN // BC, MN / BC = AM / AB = 200 / 300 = 2 / 3, so MN = 270 × 2 : 3 = 180 cm.'
            },
            options: [
              {
                text: { vi: '180 cm', en: '180 cm' },
                correct: true,
                feedback: { vi: 'Đúng! AM = 300 − 100 = 200 cm nên MN = 270 × 200 / 300 = 180 cm.', en: 'Correct! AM = 300 − 100 = 200 cm, so MN = 270 × 200 / 300 = 180 cm.' }
              },
              {
                text: { vi: '90 cm', en: '90 cm' },
                feedback: { vi: 'Em đã dùng MB / AB = 100 / 300. Tỉ số phải tính từ đỉnh A, tức là AM / AB.', en: 'You used MB / AB = 100 / 300. The ratio must start from vertex A: AM / AB.' }
              },
              {
                text: { vi: '135 cm', en: '135 cm' },
                feedback: { vi: '135 cm là một nửa BC, chỉ đúng khi M là trung điểm AB, tức MB = 150 cm.', en: '135 cm is half of BC, which is right only if M is the midpoint of AB, with MB = 150 cm.' }
              }
            ]
          },
          {
            id: 'm8th-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử một người lớn đã dựng thang chữ A trên nền phẳng, chắc; em không trèo lên thang. Chỉ dùng thước dây, em cần đo và so sánh những đoạn nào để biết thanh ngang có song song mặt đất không?',
              en: 'Suppose an adult has set an A-frame ladder on firm, flat ground, and you do not climb it. Using only a tape measure, which lengths would you measure and compare to tell whether the crossbar is parallel to the ground?'
            },
            explain: {
              vi: 'Gọi A là đỉnh thang, M và N là hai đầu thanh ngang, B và C là hai chân thang. Đo AM, AB, AN, AC (chỗ cao nhờ người lớn đo). Nếu AM / AB = AN / AC thì MN // BC theo định lí Thalès đảo, tức là thanh ngang song song mặt đất.',
              en: 'Let A be the top hinge, M and N the ends of the crossbar, and B and C the feet. Measure AM, AB, AN, AC (ask the adult to measure the high parts). If AM / AB = AN / AC, then MN // BC by the converse of Thales, so the crossbar is parallel to the ground.'
            },
            model: {
              vi: 'Gọi đỉnh thang là A, hai đầu thanh ngang là M, N và hai chân thang chạm đất là B, C. Đo AM, AB và AN, AC rồi tính hai tỉ số AM / AB và AN / AC. Theo định lí Thalès đảo, nếu hai tỉ số bằng nhau thì MN // BC (thanh ngang song song mặt đất). Đoạn ở trên cao nhờ người lớn đo.',
              en: 'Label the top hinge A, crossbar ends M and N, and feet B and C. Measure AM, AB, AN, and AC, then compare AM / AB and AN / AC. By the converse of Thales, if the ratios are equal, MN // BC (parallel to the ground). Ask the adult to measure the high parts.'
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
            back: { vi: 'M thuộc AB, N thuộc AC, MN // BC thì MN / BC = AM / AB = AN / AC.', en: 'With M on AB, N on AC and MN // BC: MN / BC = AM / AB = AN / AC.' }
          },
          {
            id: 'm8th-r5',
            front: { vi: 'Định lí Thalès đảo dùng để chứng minh điều gì?', en: "What does the converse of Thales's theorem prove?" },
            back: { vi: 'Chứng minh MN // BC khi M thuộc AB, N thuộc AC và AM / MB = AN / NC (hay AM / AB = AN / AC).', en: 'It proves MN // BC when M is on AB, N is on AC, and AM / MB = AN / NC (or AM / AB = AN / AC).' }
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
