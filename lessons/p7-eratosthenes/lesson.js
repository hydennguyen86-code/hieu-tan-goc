/* p7-eratosthenes — Đo vòng quanh Trái Đất bằng hai cái bóng
 * Liên môn: KHTN 7 (Bài 15: Chùm sáng song song) × Toán 7 (Hai đường thẳng song song, góc so le trong, tỉ lệ thức).
 * Nguồn lịch sử & số liệu (làm tròn): Khan Academy (Eratosthenes of Cyrene) & Eratosthenes Experiment (eratosthenes.ea.gr).
 *   Syene – Alexandria (~240 TCN): góc α ≈ 7,2° (= 1/50 của 360°), khoảng cách d ≈ 800 km (số làm tròn) → chu vi C ≈ 40 000 km.
 * Luật 70 & 75: tia nắng song song nằm ngang chuẩn (y1 === y2), cọc hướng tâm O, figConnect vẽ đúng góc 10° (x2 = 314, y2 = 181).
 * Luật 76 (đã đính chính): mọi nhãn KL.svg.t trong hình dùng size ≥ 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', SLATE = '#475569';
  var BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', PURPLE = '#7c3aed', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook: Mặt cong Trái Đất với cọc A (không bóng) và cọc B (có bóng) dưới tia nắng song song nằm ngang */
  function figHook() {
    var s = [
      T(320, 32, 'Cùng chính ngọ: cọc A không bóng, cọc B có bóng', 'Same solar noon: stick A no shadow, B has shadow', { size: 20, weight: 800, fill: INK }),
      /* Truly parallel horizontal rays (y1 === y2) */
      '<line x1="30" y1="112" x2="292" y2="112" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5" data-ray="1"/>',
      '<line x1="30" y1="162" x2="310" y2="162" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5" data-ray="2"/>',
      '<line x1="30" y1="212" x2="334" y2="212" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 5" data-ray="3"/>',
      /* Earth arc centered at O(540, 212), R = 170 */
      '<path d="M400,116 A170,170 0 0 0 370,212 A170,170 0 0 0 400,280 L540,212 Z" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>',
      /* Stick A radial along 180 deg */
      '<line x1="370" y1="212" x2="318" y2="212" stroke="' + TEAL + '" stroke-width="4.5"/>',
      /* Stick B radial along 180-28 = 152 deg: surface (390, 132), tip (344, 108) */
      '<line x1="390" y1="132" x2="344" y2="108" stroke="' + RED + '" stroke-width="4.5"/>',
      T(468, 126, 'Cọc B (có bóng)', 'Stick B (shadow)', { size: 20, weight: 800, fill: RED }),
      T(468, 226, 'Cọc A (0° bóng)', 'Stick A (0° shadow)', { size: 20, weight: 800, fill: TEAL })
    ];
    return svgWrap(640, 294, s.join(''));
  }

  /* Why 1 (Luật 77): viewBox 400, chữ >= 21, hình chữ Z góc so le trong */
  function figWhyParallel() {
    var s = [
      T(200, 26, 'Tia song song → so le trong', 'Parallel rays → alt. angles', { size: 21, weight: 800, fill: INK }),
      /* Two horizontal parallel rays */
      '<line x1="20" y1="90" x2="290" y2="90" stroke="#f59e0b" stroke-width="3.5" data-ray="top"/>',
      '<line x1="20" y1="184" x2="360" y2="184" stroke="#f59e0b" stroke-width="3.5" data-ray="bot"/>',
      /* Transversal along radius OB */
      '<line x1="116" y1="70" x2="328" y2="184" stroke="' + RED + '" stroke-width="4"/>',
      '<circle cx="328" cy="184" r="5.5" fill="' + INK + '"/>',
      '<text x="346" y="192" font-size="22" font-weight="800" fill="' + INK + '">O</text>',
      '<text x="196" y="110" font-size="22" font-weight="800" fill="' + PURPLE + '">α</text>',
      '<text x="266" y="174" font-size="22" font-weight="800" fill="' + PURPLE + '">α</text>',
      T(200, 224, 'Góc bóng = góc ở tâm O', 'Shadow = central angle', { size: 21, weight: 800, fill: PURPLE })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Why 2 (Luật 77): viewBox 400, chữ >= 21, tỉ lệ thức phần quạt trên vòng tròn 360° */
  function figWhyRatio() {
    var s = [
      T(200, 26, 'Từ 1 phần quạt ra vòng 360°', 'One wedge to full 360°', { size: 21, weight: 800, fill: INK }),
      '<circle cx="92" cy="150" r="62" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>',
      '<path d="M92,150 L30,150 A62,62 0 0 1 40,114 Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>',
      '<text x="66" y="144" font-size="21" font-weight="800" fill="' + AMBER + '">α</text>',
      '<text x="18" y="128" font-size="21" font-weight="800" fill="' + RED + '">d</text>',
      '<rect x="176" y="82" width="212" height="138" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(282, 126, 'C/d = 360°/α', 'C/d = 360°/α', { size: 21, weight: 800, fill: GREEN }),
      T(282, 182, 'C = d×(360°/α)', 'C = d×(360°/α)', { size: 21, weight: 800, fill: BLUE })
    ];
    return svgWrap(400, 248, s.join(''));
  }

  /* Connect: Hai trường trên cùng kinh tuyến lúc chính ngọ, α = 10° VẼ ĐÚNG GÓC 10° (Luật 75)
   * Tâm O(446, 204), R = 96; cọc A (446, 204) -> (312, 204) dài 134;
   * Cọc B (446, 204) -> (314, 181): dx = 132, dy = 23 => atan2(23, 132) = 9.88° ≈ 10°!
   * Tia nắng c1 đi ngang qua đầu cọc B ở y = 181; nhãn 10° đặt ngoài góc hẹp có vạch chỉ.
   */
  function figConnect() {
    var s = [
      T(320, 32, 'Hai trường cùng kinh tuyến lúc chính ngọ', 'Two schools on one meridian at solar noon', { size: 20, weight: 800, fill: INK }),
      '<line x1="36" y1="181" x2="394" y2="181" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 5" data-ray="c1"/>',
      '<line x1="36" y1="204" x2="310" y2="204" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 5" data-ray="c2"/>',
      '<circle cx="446" cy="204" r="96" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>',
      '<line x1="446" y1="204" x2="312" y2="204" stroke="' + TEAL + '" stroke-width="4" data-connect-stick="A"/>',
      '<line x1="446" y1="204" x2="314" y2="181" stroke="' + RED + '" stroke-width="4" data-connect-stick="B"/>',
      '<circle cx="446" cy="204" r="5" fill="' + INK + '"/>',
      '<text x="458" y="212" font-size="20" font-weight="800" fill="' + INK + '">O</text>',
      /* Small purple arc at O for 10 deg + leader line out to clean label */
      '<path d="M388,204 A58,58 0 0 1 389,194" fill="none" stroke="' + PURPLE + '" stroke-width="2.5"/>',
      '<line x1="388" y1="198" x2="366" y2="144" stroke="' + PURPLE + '" stroke-width="2" stroke-dasharray="4 3"/>',
      '<text x="344" y="136" font-size="22" font-weight="800" fill="' + PURPLE + '">10°</text>',
      /* Question mark for alternate interior shadow angle at stick B tip */
      '<path d="M352,181 A38,38 0 0 1 351,188" fill="none" stroke="' + PURPLE + '" stroke-width="2.5"/>',
      '<line x1="352" y1="184" x2="296" y2="144" stroke="' + PURPLE + '" stroke-width="2" stroke-dasharray="4 3"/>',
      '<text x="276" y="138" font-size="22" font-weight="800" fill="' + PURPLE + '">?</text>',
      T(168, 260, 'Cung AB ≈ 1 110 km', 'Arc AB ≈ 1,110 km', { size: 20, weight: 800, fill: SLATE })
    ];
    return svgWrap(640, 314, s.join(''));
  }

  /* Summary map (Luật 61): Vòng tròn trung tâm + 2 thẻ bên trái & bên phải */
  function figSummaryMap() {
    var s = [
      T(320, 32, 'Bản đồ: Phép đo Eratosthenes', 'Map: Eratosthenes’ Measurement', { size: 22, weight: 800, fill: INK }),
      '<circle cx="320" cy="196" r="76" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>',
      T(320, 186, 'Chu vi C', 'Circ. C', { size: 20, weight: 800, fill: BLUE }),
      '<rect x="18" y="102" width="204" height="186" rx="14" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(120, 154, 'KHTN 7', 'Science 7', { size: 20, weight: 800, fill: AMBER }),
      T(120, 218, 'Tia song song', 'Parallel rays', { size: 20, weight: 700, fill: INK }),
      '<rect x="418" y="102" width="204" height="186" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(520, 154, 'Toán 7', 'Maths 7', { size: 20, weight: 800, fill: GREEN }),
      T(520, 218, 'So le trong', 'Alt. interior', { size: 20, weight: 700, fill: INK })
    ];
    return svgWrap(640, 318, s.join(''));
  }

  /* KeyPoint card (Luật 52, 61, 76): vòng tròn ký hiệu bên trái + chữ trung tính ≥ 18 */
  function figKpCard(accent, sym, vi, en) {
    return '<svg viewBox="0 0 560 112" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="536" height="88" rx="14" fill="#ffffff" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<circle cx="58" cy="56" r="28" fill="' + accent + '"/>' +
      '<text x="58" y="64" text-anchor="middle" font-size="24" font-weight="800" fill="#ffffff">' + sym + '</text>' +
      T(316, 52, vi, en, { size: 24, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'p7-eratosthenes',
    version: 1,
    minutes: 30,
    summary: q(
      'Hơn 2 200 năm trước, không cần vệ tinh hay máy bay, làm sao chỉ hai cây gậy cắm thẳng đứng và góc bóng nắng lại đo được vòng quanh Trái Đất?',
      'Over 2,200 years ago, with no satellites or aircraft, how did two vertical sticks and their shadows measure the distance around Earth?'
    ),
    terms: [
      { vi: 'chùm sáng song song', en: 'parallel light beam', note: q('vì Mặt Trời ở rất xa (~150 triệu km), các tia nắng chiếu tới hai thành phố trên Trái Đất gần như song song nhau', 'because the Sun is vast and far away (~150 million km), sun rays reaching two cities arrive nearly parallel') },
      { vi: 'cùng kinh tuyến & chính ngọ', en: 'same meridian & solar noon', note: q('kinh tuyến: đường nối cực Bắc–Nam; chính ngọ: lúc Mặt Trời lên cao nhất trong ngày', 'meridian: a North–South line between the poles; solar noon: when the Sun is highest that day') },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: q('cặp góc tạo bởi hai tia nắng song song và đường thẳng kéo dài cọc B hướng về tâm Trái Đất nên có số đo bằng nhau', 'equal angles formed where the radial line through stick B crosses two parallel sun rays') },
      { vi: 'tỉ lệ thức vòng tròn', en: 'circle proportion', note: q('C / d = 360° / α: biết khoảng cách cung d và góc ở tâm α thì suy ra chu vi cả vòng Trái Đất C', 'C / d = 360° / α: knowing arc distance d and central angle α yields Earth’s full circumference C') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Đo chu vi Trái Đất bằng một cái bóng', en: 'Measuring Earth with a shadow' }, url: 'https://www.youtube.com/watch?v=pct518Sp-B4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Eratosthenes và cách đo chu vi Trái Đất', en: 'Eratosthenes and Earth\'s circumference' }, url: 'https://www.youtube.com/watch?v=8wHI6Vz56Ys' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: { vi: 'Eratosthenes đo Trái Đất bằng cây gậy', en: 'How Eratosthenes measured Earth with a stick' }, url: 'https://www.youtube.com/watch?v=Lkr8corhtBg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('How Eratosthenes measured the Earth (tiếng Anh)', 'How Eratosthenes measured the Earth (English)'), url: search('how eratosthenes measured the circumference of the earth kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Eratosthenes sticks and shadows experiment (tiếng Anh)', 'Eratosthenes sticks and shadows experiment (English)'), url: search('eratosthenes sticks shadows parallel rays geometry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Vào đúng chính ngọ ngày hạ chí, hai thành phố nằm cách nhau khoảng 800 km (số đã làm tròn) theo hướng Bắc–Nam cùng cắm hai cây gậy thẳng đứng. Ở thành phố A (Syene) gậy không có bóng, còn ở thành phố B (Alexandria) gậy lại có bóng nghiêng rõ rệt. Khác biệt này chứng tỏ điều gì?',
          'At solar noon on the summer solstice, two cities about 800 km apart (a rounded figure) North–South plant identical vertical sticks. Stick A (Syene) casts no shadow while stick B (Alexandria) casts a clear slanted shadow. What does this prove?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Mặt cong Trái Đất dưới chùm tia nắng song song nằm ngang: cọc A không có bóng, cọc B có bóng nghiêng.', 'Curved Earth under parallel horizontal sun rays: stick A has no shadow while stick B casts a shadow.')
        },
        prompt: q('Dưới chùm tia nắng song song lúc chính ngọ, vì sao cọc B có bóng còn cọc A không có bóng?', 'Under parallel sun rays at solar noon, why does stick B cast a shadow while stick A casts none?'),
        options: [
          { text: q('Vì mặt đất cong nên hai cọc thẳng đứng ở A và B nghiêng lệch nhau.', 'Because Earth curves, so vertical sticks at A and B tilt apart.') },
          { text: q('Vì thành phố B nằm ở xa Mặt Trời hơn nhiều so với thành phố A.', 'Because City B sits much farther from the Sun than City A does.') },
          { text: q('Vì tia nắng chiếu từ Mặt Trời tới hai thành phố tỏa rộng ra hai phía.', 'Because sunlight spreads outward strongly between City A and City B.') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Cả hai cây gậy đều cắm thẳng đứng hướng về tâm Trái Đất. Vì mặt Trái Đất cong, hai bán kính hợp nhau một góc α ở tâm — đúng bằng góc nghiêng của bóng nắng tại B!',
          'Correct! Both vertical sticks point toward Earth’s center. Because Earth curves, the two radii meet at a central angle α — equal to the shadow angle at B!'
        )
      },
      explore: {
        intro: q(
          'Hãy dự đoán số phần quạt 18° trên cả vòng tròn 360° để mở khóa cặp góc so le trong màu tím và tỉ số phần quạt, rồi bấm chọn các góc đo khác nhau của thành phố B (12°, 15°, 24°, 30°) để kiểm chứng.',
          'Predict how many 18° wedges fit around 360° to unlock the purple alternate interior angles and wedge ratio, then test different City B angles (12°, 15°, 24°, 30°) to verify.'
        ),
        widget: 'p7-eratosthenes/eratosthenes-lab',
        tasks: [
          { id: 'predict-wedges', auto: true, text: q('Dự đoán đúng số phần quạt 18° trên vòng tròn 360° để mở khóa cặp góc so le trong và các góc đo.', 'Predict how many 18° wedges fit in 360° to unlock alternate interior angles and angle presets.') },
          { id: 'drag-angle', auto: true, text: q('Thử ít nhất 3 góc đo khác nhau của thành phố B (ví dụ 12°, 15°, 24°) để thấy góc bóng luôn bằng góc ở tâm.', 'Test at least 3 City B angles (e.g., 12°, 15°, 24°) to see the shadow angle always match the central angle.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ghép tia sáng song song với góc so le trong và tỉ lệ thức', 'Linking parallel sun rays with alternate interior angles and ratios'),
            items: [
              {
                svg: figWhyParallel(),
                alt: q('Hai tia nắng song song bị đường kéo dài cọc B hướng về tâm O cắt tạo thành hai góc so le trong bằng nhau.', 'Two parallel sun rays cut by the radial line through stick B form equal alternate interior angles.'),
                text: q('Tia nắng song song gặp bán kính cọc B tạo hai góc so le trong bằng nhau: góc bóng = α.', 'Parallel rays and radius OB form equal alternate interior angles: shadow angle = α.')
              },
              {
                svg: figWhyRatio(),
                alt: q('Vòng tròn 360 độ với một phần quạt góc alpha và cung d suy ra tỉ lệ thức C chia d bằng 360 độ chia alpha.', 'Full 360-degree circle with one wedge of angle alpha and arc d yielding C / d = 360° / alpha.'),
                text: q('Khi thỏa đủ điều kiện vị trí và thời điểm đo: C = d × (360° / α).', 'When site alignment and timing conditions hold: C = d × (360° / α).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý số liệu: khoảng cách d ≈ 800 km và góc α ≈ 7,2° của Eratosthenes là số làm tròn lịch sử; phép đo cần chọn đúng vị trí hai điểm và giờ đo.',
              'Data note: Eratosthenes’ d ≈ 800 km and α ≈ 7.2° are rounded historical figures; the method relies on proper site alignment and timing.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p7er-w1',
              type: 'mcq',
              prompt: q('Nhờ tính chất hình học nào mà góc bóng nắng tại cọc B bằng đúng góc ở tâm Trái Đất ∠AOB?', 'Which geometric property guarantees that the shadow angle at stick B equals the central angle ∠AOB?'),
              options: [
                { text: q('Hai góc so le trong tạo bởi hai tia nắng song song và bán kính OB.', 'Alternate interior angles formed by two parallel sun rays and radius OB.'), correct: true, feedback: q('Chính xác! Đường nối tâm O qua cọc B là cát tuyến cắt hai tia nắng song song, tạo cặp góc so le trong bằng nhau.', 'Correct! The radial line through O and stick B acts as a transversal across two parallel rays, making equal alternate interior angles.') },
                { text: q('Hai góc kề bù nằm chung một đỉnh tại chân cây gậy B nên luôn bằng nhau.', 'Supplementary adjacent angles sharing one vertex at stick B so they are equal.'), feedback: q('Hai góc kề bù có tổng 180° và chung đỉnh; còn góc bóng ở B và góc ở tâm O nằm ở hai giao điểm khác nhau.', 'Supplementary angles share a vertex and sum to 180°; the shadow angle at B and central angle at O sit at two different vertices.') },
                { text: q('Hai góc đối đỉnh tại tâm Trái Đất O nên tự động bằng nhau mọi lúc.', 'Vertical angles at Earth’s center O so they are automatically equal.'), feedback: q('Góc bóng nằm ở đỉnh cọc B trên mặt đất, không chung đỉnh O nên không phải cặp góc đối đỉnh.', 'The shadow angle sits at stick B on the surface, not at center O, so they are not vertical angles.') },
                { text: q('Hai góc trong cùng phía của hai đường thẳng song song luôn có số đo bằng nhau.', 'Co-interior angles of two parallel lines always have equal measures.'), feedback: q('Hai góc trong cùng phía bù nhau (tổng 180°), còn góc bóng tại B và góc ở tâm O là cặp góc so le trong (chữ Z).', 'Co-interior angles sum to 180°; the shadow angle at B and central angle at O are alternate interior (Z shape).') }
              ],
              explain: q('Hai tia nắng song song bị đường bán kính qua cọc B cắt tạo nên cặp góc so le trong bằng nhau.', 'Two parallel sun rays cut by the radial line through stick B form equal alternate interior angles.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bản đồ kiến thức với chu vi Trái Đất ở giữa, bên trái là KHTN 7 tia sáng song song, bên phải là Toán 7 góc so le trong.', 'Knowledge map with Earth’s circumference at center, Science 7 parallel rays on left, and Maths 7 alternate interior angles on right.')
        },
        keyPoints: [
          {
            svg: figKpCard(AMBER, '//', 'Ánh nắng tới gần song song', 'Sunlight arrives nearly parallel'),
            alt: q('Khoảng cách tới Mặt Trời rất lớn so với khoảng cách hai thành phố.', 'Distance to the Sun vastly exceeds the gap between two cities.'),
            text: q('Tia nắng tới hai thành phố coi như song song.', 'Sun rays reaching both cities are nearly parallel.')
          },
          {
            svg: figKpCard(PURPLE, 'Z', 'Góc bóng gắn với góc ở tâm', 'Shadow links to central angle'),
            alt: q('Đường bán kính qua cọc cắt hai tia nắng song song.', 'The stick’s radial line crosses two parallel sun rays.'),
            text: q('Cọc hướng tâm nối hai tia nắng tạo góc bằng nhau.', 'Radial sticks link parallel rays into equal angles.')
          },
          {
            svg: figKpCard(GREEN, '360°', 'Điều kiện vị trí & giờ đo', 'Site & timing conditions'),
            alt: q('Phép đo cần đúng điều kiện vị trí hai điểm và thời điểm đo.', 'Measurement requires proper site alignment and timing.'),
            text: q('Cần chọn đúng vị trí hai điểm và thời điểm đo.', 'Requires proper site alignment and measurement timing.')
          }
        ],
        links: [
          {
            lesson: 'p7-light-shadow',
            note: q('Ôn lại đường truyền thẳng của ánh sáng và chùm sáng song song trong KHTN 7 Bài 15.', 'Review straight-line light travel and parallel beams in Science 7 Lesson 15.')
          },
          {
            lesson: 'm7-parallel',
            note: q('Ôn lại tính chất góc so le trong (hình chữ Z) của hai đường thẳng song song trong Toán 7.', 'Review alternate interior angles (Z shape) of parallel lines in Maths 7.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p7er-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Theo số liệu làm tròn của Eratosthenes: hai thành phố trên cùng kinh tuyến cách nhau khoảng d = 800 km, đo đồng thời lúc chính ngọ được góc bóng tại Alexandria là α = 7,2°. Chu vi Trái Đất tính ra bằng bao nhiêu km?',
              'Using Eratosthenes’ rounded figures: two cities on one meridian are about d = 800 km apart, and at simultaneous solar noon Alexandria’s shadow angle is α = 7.2°. What Earth circumference in km does this give?'
            ),
            answer: 40000,
            unit: q('km', 'km'),
            wrongFeedback: q('Tính số phần quạt 360° / 7,2° = 50, rồi nhân với 800 km để ra 40 000 km.', 'Find the number of wedges 360° / 7.2° = 50, then multiply by 800 km to get 40,000 km.'),
            explain: q('Vì 360° / 7,2° = 50 phần quạt, chu vi Trái Đất C = 800 × 50 = 40 000 km.', 'Since 360° / 7.2° = 50 wedges, circumference C = 800 × 50 = 40,000 km.')
          },
          {
            id: 'p7er-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hai bạn ở Hà Nội và Tokyo (chênh nhau hai múi giờ, rất xa theo chiều Đông–Tây) cùng đo bóng cọc vào đúng 12:00 theo đồng hồ Hà Nội rồi thay ngay vào công thức Eratosthenes. Hai bạn đã vi phạm điều kiện nào?',
              'Students in Ha Noi and Tokyo (two time zones apart East–West) measure shadows at 12:00 Ha Noi time and plug straight into Eratosthenes’ formula. Which condition did they break?'
            ),
            options: [
              { text: q('Hai nơi không nằm trên cùng kinh tuyến Bắc–Nam và không cùng chính ngọ địa phương.', 'Both sites are neither on the same North–South meridian nor at local solar noon.'), correct: true, feedback: q('Chính xác! Lúc 12:00 ở Hà Nội thì Tokyo đã là 14:00 chiều; công thức cần hai điểm gần cùng kinh tuyến Bắc–Nam và đo đúng chính ngọ.', 'Correct! At 12:00 in Ha Noi it is already 14:00 in Tokyo; the formula needs nearly the same North–South meridian at solar noon.') },
              { text: q('Hai thành phố phải có một nơi có bóng đúng 0° như Syene thì mới dùng được công thức.', 'One of the two cities must have a 0° shadow like Syene to use the formula.'), feedback: q('Không bắt buộc phải có nơi bóng 0°; lỗi chính là hai nơi lệch kinh tuyến và không cùng chính ngọ.', 'A 0° shadow isn’t required; the real error is mismatched meridians and non-noon timing.') },
              { text: q('Khoảng cách giữa Hà Nội và Tokyo quá lớn nên vượt quá giới hạn đo của phương pháp cổ.', 'The distance between Ha Noi and Tokyo is too large for this ancient method to handle.'), feedback: q('Khoảng cách xa thực ra còn giúp giảm sai số góc; lỗi ở đây là hai nơi lệch nhau theo chiều Đông–Tây và không đo lúc chính ngọ.', 'Greater North–South spacing actually cuts angle error; the problem is East–West offset and non-noon timing.') },
              { text: q('Chỉ cần cùng đo lúc 12:00 theo giờ quốc tế UTC thì hai thành phố không cần cùng kinh tuyến.', 'Measuring together at 12:00 UTC removes any need for both cities to share one meridian.'), feedback: q('Dùng cùng giờ UTC không khắc phục được độ lệch kinh tuyến Đông–Tây; bắt buộc phải gần cùng kinh tuyến và đúng chính ngọ.', 'Using UTC does not fix East–West longitude offset; sites must lie near one North–South meridian at solar noon.') }
            ],
            explain: q('Phép đo Eratosthenes đòi hỏi hai nơi nằm gần cùng một kinh tuyến Bắc–Nam và đo đúng chính ngọ địa phương.', 'Eratosthenes’ method requires both sites to lie near the same North–South meridian and measure at local solar noon.')
          },
          {
            id: 'p7er-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Sơ đồ hai trường học A và B trên cùng kinh tuyến lúc chính ngọ dưới tia nắng song song: góc ở tâm bằng 10 độ và góc bóng tại B đánh dấu hỏi.', 'Two schools A and B on the same meridian at solar noon under parallel rays: central angle is 10 degrees and shadow angle at B has a question mark.')
            },
            prompt: q(
              'Ghép KHTN 7 và Toán 7 từ hình vẽ hai trường cùng kinh tuyến lúc chính ngọ: biết góc ở tâm Trái Đất giữa A và B là 10°, góc bóng nắng đánh dấu "?" tại trường B bằng bao nhiêu độ và vì sao?',
              'Linking Science 7 and Maths 7 from the meridian noon diagram: given a 10° central angle between A and B, what is the marked shadow angle "?" at School B and why?'
            ),
            options: [
              { text: q('10° — đường bán kính OB tạo góc chữ Z đúng bằng góc ở tâm O.', '10° — radius OB makes a Z-angle matching the central angle at O.'), correct: true, feedback: q('Chuẩn xác! Tia nắng song song kết hợp với tính chất góc so le trong (Toán 7) cho ngay góc bóng tại B bằng 10°.', 'Spot on! Parallel sunlight plus alternate interior angles (Maths 7) directly gives a 10° shadow angle at B.') },
              { text: q('170° — góc bóng ở B bù với góc 10° tại tâm O thành góc bẹt 180°.', '170° — the shadow angle at B and 10° at O add up to 180°.'), feedback: q('Hai góc nằm khác đỉnh ở hai phía đường bán kính OB (hình chữ Z) là so le trong nên bằng nhau, không bù nhau.', 'These Z-shaped angles across radius OB are alternate interior (equal), not supplementary.') },
              { text: q('80° — lấy góc vuông 90° trừ bớt đi góc 10° đo tại tâm Trái Đất.', '80° — subtract the 10° angle at Earth’s center from a 90° angle.'), feedback: q('Góc cần tìm là góc giữa cọc thẳng đứng và tia nắng — chính là góc so le trong bằng 10°, không phải 90° − 10°.', 'The angle between the vertical stick and the sun ray is the alternate interior angle (10°), not 90° − 10°.') },
              { text: q('20° — góc bóng đo trên mặt đất luôn lớn gấp đôi góc ở tâm O.', '20° — the surface shadow angle is always twice the angle at O.'), feedback: q('Theo tính chất hai đường thẳng song song, góc so le trong luôn bằng nhau (10°), không gấp đôi.', 'By parallel-line properties, alternate interior angles are equal (10°), never doubled.') }
            ],
            explain: q('Nhờ chùm tia nắng song song (KHTN 7) và cặp góc so le trong (Toán 7), góc bóng tại B bằng đúng góc ở tâm 10°.', 'Using parallel sun rays (Science 7) and alternate interior angles (Maths 7), the shadow angle at B equals the 10° central angle.')
          },
          {
            id: 'p7er-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Tính ngược: dùng chu vi làm tròn Trái Đất C = 40 000 km. Hai trường học trên cùng kinh tuyến đo đồng thời lúc chính ngọ thấy trường A có góc bóng 0°, còn trường B có góc bóng 9°. Hai trường cách nhau khoảng bao nhiêu km?',
              'Inverse calculation: using rounded Earth circumference C = 40,000 km, two schools on one meridian measure 0° at A and 9° at B at simultaneous solar noon. About how many km apart are they?'
            ),
            answer: 1000,
            unit: q('km', 'km'),
            wrongFeedback: q('Tính 9° / 360° = 1/40 vòng tròn, rồi lấy 40 000 / 40 = 1 000 km.', 'Compute 9° / 360° = 1/40 of a circle, then 40,000 / 40 = 1,000 km.'),
            explain: q('d = 40 000 × (9 / 360) = 40 000 / 40 = 1 000 km.', 'd = 40,000 × (9 / 360) = 40,000 / 40 = 1,000 km.')
          },
          {
            id: 'p7er-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử Trái Đất là một mặt phẳng nằm ngang hoàn toàn dưới chùm tia nắng song song. Lúc chính ngọ, bóng của hai cây gậy thẳng đứng giống hệt nhau đặt cách nhau 800 km sẽ thế nào?',
              'Suppose Earth were a completely flat horizontal plane under parallel sun rays. At simultaneous noon, how would shadows of two identical vertical sticks 800 km apart compare?'
            ),
            options: [
              { text: q('Hai cọc song song nhau nên góc bóng và độ dài bóng ở hai nơi bằng nhau.', 'Both sticks stay parallel, so both shadows have equal angles and lengths.'), correct: true, feedback: q('Chính xác! Chính vì mặt Trái Đất cong nên hai cọc thẳng đứng mới nghiêng khác góc so với tia nắng song song.', 'Correct! Only Earth’s curvature tilts the two vertical sticks at different angles to parallel sunlight.') },
              { text: q('Cọc ở xa hơn vẫn tạo góc bóng lệch 7,2° giống hệt trên Trái Đất hình cầu.', 'The farther stick still casts a 7.2° different shadow just like on spherical Earth.'), feedback: q('Trên mặt phẳng nằm ngang dưới tia nắng song song, mọi cọc thẳng đứng đều tạo cùng một góc với tia nắng.', 'On a flat plane under parallel rays, every vertical stick meets sunlight at the exact same angle.') },
              { text: q('Cả hai cây gậy đều hoàn toàn không tạo ra bóng vào mọi giờ trong ngày.', 'Neither stick would cast any visible shadow at any hour of the day.'), feedback: q('Khi tia nắng chiếu xiên, cọc vẫn có bóng — chỉ là hai cọc giống nhau sẽ có bóng dài bằng nhau.', 'Slanted rays still cast shadows — the two identical sticks simply cast identical shadows.') },
              { text: q('Bóng của cây gậy thứ hai sẽ nghiêng lớn hơn nhiều do đặt cách xa 800 km.', 'The second stick’s shadow would slant much more simply from sitting 800 km away.'), feedback: q('Khoảng cách 800 km trên mặt phẳng không làm đổi góc nghiêng giữa cọc thẳng đứng và chùm tia song song.', 'An 800 km horizontal shift on a flat plane does not change the angle with parallel rays.') }
            ],
            explain: q('Trên mặt phẳng dưới chùm tia nắng song song, hai cọc thẳng đứng song song nhau nên góc bóng luôn bằng nhau; độ lệch góc bóng là dấu hiệu Trái Đất cong.', 'On a flat plane under parallel rays, vertical sticks are parallel and cast identical shadows; differing angles show Earth curves.')
          },
          {
            id: 'p7er-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Hai trường cùng kinh tuyến cách nhau đúng d = 1 000 km có góc ở tâm thực là 9° (cho C = 40 000 km). Nếu học sinh đo nhầm góc bóng lệch lên thành 10° (lệch 1°), chu vi tính ra sẽ thế nào?',
              'Two meridian schools exactly d = 1,000 km apart have a true 9° central angle (giving C = 40,000 km). If students misread the shadow angle as 10° (1° off), what happens to the calculated circumference?'
            ),
            options: [
              { text: q('Chỉ còn 36 000 km — bị nhỏ đi 4 000 km vì góc α nằm ở mẫu số.', 'It drops to 36,000 km — 4,000 km too small because α sits in the denominator.'), correct: true, feedback: q('Chuẩn xác! 1 000 × (360° / 10°) = 36 000 km, hụt mất 4 000 km so với 40 000 km dù chỉ đo lệch 1°.', 'Spot on! 1,000 × (360° / 10°) = 36,000 km, short by 4,000 km from just a 1° error.') },
              { text: q('Tăng lên 44 000 km — bị lớn hơn 4 000 km vì góc đo lớn hơn thực tế.', 'It rises to 44,000 km — 4,000 km too large because the angle was read larger.'), feedback: q('Góc α nằm ở mẫu số của 360° / α nên đo α lớn hơn thực tế lại làm chu vi tính ra nhỏ đi, không lớn lên.', 'Angle α sits in the denominator of 360° / α, so overestimating α shrinks the computed circumference.') },
              { text: q('Vẫn giữ gần 40 000 km vì sai lệch 1° chỉ làm kết quả lệch vài trăm km.', 'It stays near 40,000 km because a 1° error only shifts the total by a few hundred km.'), feedback: q('Lệch 1° trên góc 9° là sai số hơn 11%, khiến chu vi hụt hẳn 4 000 km (từ 40 000 xuống 36 000 km).', 'A 1° shift on 9° is over 11% error, dropping the circumference by a full 4,000 km.') },
              { text: q('Giảm một nửa xuống 20 000 km vì góc đo đã tăng thêm đúng 1 độ.', 'It halves to 20,000 km because the measured angle increased by one degree.'), feedback: q('Từ 9° lên 10° chỉ làm số phần giảm từ 40 xuống 36 phần, nên C = 36 000 km chứ không giảm một nửa.', 'Going from 9° to 10° changes 40 wedges to 36 wedges, giving 36,000 km rather than half.') }
            ],
            explain: q('Với d = 1 000 km và α = 10°, C = 1 000 × (360 / 10) = 36 000 km, hụt 4 000 km so với 40 000 km vì α nằm ở mẫu số.', 'With d = 1,000 km and α = 10°, C = 1,000 × (360 / 10) = 36,000 km, 4,000 km below 40,000 km because α is in the denominator.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng phương pháp Eratosthenes và các điều kiện đo đạc vào những thí nghiệm thực tế giữa các trường học ngày nay.', 'Apply Eratosthenes’ method and its strict conditions to modern school collaborations.'),
        questions: [
          {
            id: 'p7er-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Hai trường ở Việt Nam nằm gần cùng một kinh tuyến Bắc–Nam (ví dụ Hà Nội và Vinh) cùng đo góc bóng vào đúng chính ngọ ngày xuân phân: cả hai nơi đều có bóng (ví dụ 21° và 18,7°). Làm sao tìm góc ở tâm giữa hai trường?',
              'Two Vietnamese schools on nearly the same North–South meridian (e.g., Ha Noi and Vinh) measure shadows at equinox solar noon: both have shadows (21° and 18.7°). How do they find the central angle between them?'
            ),
            options: [
              { text: q('Lấy hiệu hai góc bóng cùng hướng lúc chính ngọ: 21° − 18,7° = 2,3°.', 'Subtract the two same-direction noon shadow angles: 21° − 18.7° = 2.3°.'), correct: true, feedback: q('Chuẩn xác! Không nhất thiết một nơi phải có góc bóng 0°; miễn cùng kinh tuyến và chính ngọ, hiệu hai góc bóng cùng hướng chính là góc ở tâm.', 'Spot on! Neither site needs a 0° shadow; on one meridian at solar noon, the difference of same-direction shadow angles equals the central angle.') },
              { text: q('Cộng hai góc bóng lại với nhau: 21° + 18,7° = 39,7°.', 'Add both shadow angles together: 21° + 18.7° = 39.7°.'), feedback: q('Vì cả hai bóng đều đổ về cùng phía Bắc, góc ở tâm giữa hai trường là hiệu (chứ không phải tổng) của hai góc bóng.', 'Since both shadows point north, the central angle is the difference, not the sum.') },
              { text: q('Không tính được vì phương pháp Eratosthenes bắt buộc một nơi có bóng đúng 0°.', 'Impossible, because Eratosthenes’ method strictly requires a 0° shadow at one site.'), feedback: q('Chỉ cần lấy hiệu hai góc bóng đo đồng thời lúc chính ngọ trên cùng kinh tuyến là ra ngay góc ở tâm.', 'Taking the difference of both noon shadow angles on one meridian gives the central angle directly.') },
              { text: q('Lấy trung bình cộng của hai góc bóng: (21° + 18,7°) / 2.', 'Take the average of both shadow angles: (21° + 18.7°) / 2.'), feedback: q('Trung bình cộng cho vĩ độ điểm giữa, không phải góc chênh lệch ở tâm giữa hai trường.', 'The average gives the midpoint angle, not the angular separation between the two schools.') }
            ],
            explain: q('Khi cả hai trường ở cùng một phía so với điểm Mặt Trời thiên đỉnh trên cùng kinh tuyến lúc chính ngọ, góc ở tâm bằng hiệu hai góc bóng (21° − 18,7° = 2,3°).', 'When both schools on one meridian have same-direction noon shadows, the central angle equals their difference (21° − 18.7° = 2.3°).')
          },
          {
            id: 'p7er-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Thước đo góc thủ công của học sinh thường có sai số khoảng 0,5°. Để chu vi Trái Đất tính ra ít bị sai lệch hơn, nên chọn cặp trường trên cùng kinh tuyến cách nhau góc ở tâm 5° hay 15°?',
              'A student protractor has about a 0.5° measurement error. To get a more reliable Earth circumference, should you pick two meridian schools separated by 5° or 15°?'
            ),
            options: [
              { text: q('Chọn cặp cách nhau 15°, vì cùng sai số 0,5° chỉ bằng 1/30 góc thay vì 1/10.', 'Pick 15°: the same 0.5° error is 1/30 of the angle, not 1/10.'), correct: true, feedback: q('Tuyệt vời! Góc đo càng lớn thì cùng một sai số 0,5° gây sai số tương đối càng nhỏ khi nhân lên 360°.', 'Great! A larger angular separation keeps the same 0.5° error to a much smaller relative error when scaled to 360°.') },
              { text: q('Chọn cặp cách nhau 5°, vì hai trường càng gần nhau thì tỉ lệ sai số góc càng nhỏ.', 'Pick the 5° pair, because closer schools reduce the relative angle measurement error.'), feedback: q('Với góc 5°, lệch 0,5° đã là sai số 10% (lệch tới ~4 000 km chu vi), lớn gấp 3 lần so với góc 15°.', 'At 5°, a 0.5° error is already 10% (~4,000 km off), three times worse than at 15°.') },
              { text: q('Cả hai cặp cho độ chính xác như nhau vì sai số thước đo góc đều là 0,5°.', 'Both pairs give identical accuracy since the protractor error is always 0.5°.'), feedback: q('Khi chia 360° cho α, cùng sai số tuyệt đối 0,5° nhưng α nhỏ hơn sẽ phóng đại sai số kết quả nhiều hơn.', 'Dividing 360° by α magnifies a 0.5° error far more when α is small.') },
              { text: q('Chọn cặp đặt cách nhau đúng 100 m trong cùng sân trường để dễ đo trực tiếp.', 'Pick two sticks 100 m apart in one schoolyard to measure distance directly.'), feedback: q('Cách nhau 100 m chỉ tạo góc ở tâm ~0,0009° — nhỏ hơn sai số thước đo hàng trăm lần nên không đo nổi.', '100 m spans only ~0.0009°, hundreds of times smaller than protractor error.') }
            ],
            explain: q('Cùng sai số đo 0,5°, cặp trường cách nhau góc lớn hơn (15°) có sai số tương đối nhỏ hơn gấp 3 lần so với cặp 5°.', 'With a 0.5° error, a 15° separation has one-third the relative error of a 5° separation.')
          },
          {
            id: 'p7er-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trước khi đo bóng nắng lúc chính ngọ, các nhóm học sinh đều dùng dây dọi kiểm tra cây gậy thật thẳng đứng. Vì sao bước này lại rất quan trọng?',
              'Before measuring the solar noon shadow, teams use a plumb line to ensure each stick stands strictly vertical. Why is this step essential?'
            ),
            options: [
              { text: q('Vì chỉ gậy thẳng đứng mới hướng đúng về tâm Trái Đất để đo đúng góc.', 'Because only a vertical stick aligns with Earth’s center to match the angle.'), correct: true, feedback: q('Chính xác! Nếu gậy cắm nghiêng đi 2°, góc bóng đo được sẽ lệch luôn 2° dù tia nắng vẫn song song.', 'Correct! Tilting the stick by 2° shifts the measured shadow angle by 2° even with parallel rays.') },
              { text: q('Vì gậy cắm hơi nghiêng sẽ làm sai lệch phương tia nắng chiếu từ Mặt Trời xuống.', 'Because a slightly tilted stick shifts the direction of incoming rays from the Sun.'), feedback: q('Tia nắng không đổi hướng; chỉ có phương của gậy không còn trùng bán kính hướng tâm Trái Đất nên góc bóng bị lệch.', 'Incoming sun rays do not shift; the stick itself leaves Earth’s radial line, skewing the angle.') },
              { text: q('Vì gậy thẳng đứng mới tạo được bóng có chiều dài đủ lớn để dùng thước đo góc.', 'Because only a vertical stick casts a shadow long enough to read with a protractor.'), feedback: q('Gậy nghiêng vẫn tạo bóng, nhưng góc giữa gậy và tia nắng không còn bằng góc ở tâm Trái Đất.', 'A tilted stick still casts a shadow, yet the angle between stick and ray no longer matches the central angle.') },
              { text: q('Vì dây dọi giúp xác định luôn cả khoảng cách Bắc–Nam giữa hai trường học.', 'Because the plumb line also tells you the North–South distance between schools.'), feedback: q('Dây dọi chỉ xác định phương thẳng đứng hướng tâm Trái Đất, còn khoảng cách d lấy theo bản đồ kinh tuyến.', 'A plumb line only finds true vertical; distance d comes from North–South meridian measurements.') }
            ],
            explain: q('Cọc thẳng đứng theo dây dọi trùng với bán kính hướng tâm Trái Đất; nếu cắm nghiêng, góc đo được không còn bằng góc ở tâm.', 'A plumb-vertical stick aligns with Earth’s radius; any tilt directly corrupts the angle measurement.')
          },
          {
            id: 'p7er-a4',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Trường em muốn phối hợp trực tuyến với một trường bạn để lặp lại phép đo chu vi Trái Đất kiểu Eratosthenes. Hãy nêu ngắn gọn hai điều kiện chọn trường bạn và thời điểm đo, cùng công thức tính chu vi C từ khoảng cách Bắc–Nam d và góc lệch bóng α.',
              'Your school plans an online project with a partner school to repeat Eratosthenes’ measurement of Earth’s circumference. Briefly state the two conditions for choosing the partner school and timing, plus the formula for C from North–South distance d and shadow-angle difference α.'
            ),
            points: [
              q('Hai trường nằm gần cùng kinh tuyến Bắc–Nam (cách xa vài trăm km để giảm sai số).', 'Both schools lie near one North–South meridian (hundreds of km apart).'),
              q('Đo đồng thời vào đúng chính ngọ địa phương bằng cọc thẳng đứng.', 'Measure simultaneously at local solar noon with vertical sticks.'),
              q('Tính chu vi theo tỉ lệ thức C = d × (360° / α).', 'Compute circumference via C = d × (360° / α).')
            ],
            model: q(
              'Chọn trường bạn nằm gần cùng kinh tuyến Bắc–Nam (cách xa vài trăm km để giảm sai số) và cả hai cùng đo góc bóng cọc thẳng đứng vào đúng chính ngọ địa phương. Từ khoảng cách Bắc–Nam d và hiệu góc bóng α, tính chu vi theo C = d × (360° / α).',
              'Pick a partner school near the same North–South meridian (hundreds of km away to cut error) and measure vertical-stick shadows at local solar noon. From North–South distance d and shadow-angle difference α, compute C = d × (360° / α).'
            ),
            explain: q('Nêu đủ hai điều kiện (cùng kinh tuyến Bắc–Nam, đo đúng chính ngọ với cọc thẳng đứng) và công thức C = d × (360° / α).', 'Include both conditions (same North–South meridian, local solar noon with vertical sticks) and C = d × (360° / α).')
          }
        ],
        mission: q(
          'Vào một buổi trưa nắng, cắm thẳng đứng một cây thước hoặc bút chì trên sân phẳng, đánh dấu đầu bóng sau mỗi 15 phút quanh 12 giờ trưa để tìm thời điểm bóng ngắn nhất (chính ngọ địa phương) và thử đo góc tạo bởi tia nắng với thước.',
          'On a sunny midday, stand a ruler vertically on flat ground, mark its shadow tip every 15 minutes around noon to spot the shortest shadow (local solar noon), and estimate the angle between the ruler and sun ray.'
        )
      },
      review: {
        cards: [
          { id: 'p7er-r1', front: q('Vì sao hai cây gậy cắm thẳng đứng ở hai thành phố trên cùng kinh tuyến không song song nhau?', 'Why are vertical sticks in two cities on the same meridian not parallel?'), back: q('Vì bề mặt Trái Đất hình cầu nên cả hai cây gậy đều hướng về tâm Trái Đất O, tạo thành góc ở tâm α.', 'Because Earth is spherical, so both vertical sticks point toward Earth’s center O, forming central angle α.') },
          { id: 'p7er-r2', front: q('Vì sao góc bóng tại B bằng đúng góc ở tâm ∠AOB trong phép đo Eratosthenes?', 'Why does the shadow angle at B equal the central angle ∠AOB?'), back: q('Vì tia nắng Mặt Trời gần như song song, nên đường bán kính qua cọc B tạo cặp góc so le trong bằng nhau.', 'Because sun rays are nearly parallel, so stick B’s radial line forms equal alternate interior angles.') },
          { id: 'p7er-r3', front: q('Nêu hai điều kiện bắt buộc để áp dụng trực tiếp công thức C = d × (360° / α).', 'State the two required conditions to apply C = d × (360° / α) directly.'), back: q('Hai địa điểm gần trên cùng một kinh tuyến Bắc–Nam và đo đồng thời vào chính ngọ địa phương bằng cọc thẳng đứng.', 'Both sites lie near the same North–South meridian and measure simultaneously at local solar noon with vertical sticks.') },
          { id: 'p7er-r4', front: q('Nếu học sinh đo nhầm góc bóng α lớn hơn thực tế (ví dụ 10° thay vì 9°), chu vi Trái Đất tính ra bị lớn lên hay nhỏ đi?', 'If students overestimate shadow angle α (e.g., 10° instead of 9°), is the calculated Earth circumference too large or too small?'), back: q('Bị nhỏ đi, vì α nằm ở mẫu số trong C = d × (360° / α): α lớn hơn thì số phần quạt 360° / α giảm.', 'Too small, because α sits in the denominator of C = d × (360° / α): a larger α yields fewer wedges 360° / α.') },
          { id: 'p7er-r5', front: q('Nếu không có địa điểm nào có bóng 0° lúc chính ngọ, hai trường cùng kinh tuyến tìm góc ở tâm thế nào?', 'If neither school has a 0° shadow at solar noon, how do two meridian schools find the central angle?'), back: q('Lấy hiệu hai góc bóng cùng hướng đo vào chính ngọ địa phương.', 'Subtract the two same-direction shadow angles measured at local solar noon.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
