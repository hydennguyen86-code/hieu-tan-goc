/* b7-egg-incubator — Máy ấp trứng gà giữ gìn sự sống ra sao? (Vòng 2)
 * Liên môn: KHTN 7 (Sinh trưởng, phát triển và sinh sản ở động vật — KNTT) × Toán 7 (Biểu đồ đoạn thẳng, tính ngày lịch).
 * Nguồn tham khảo: FAO — Small-scale poultry production (E.B. Sonaiya & S.E.J. Swan, 2004, Chapter 5: Incubation and Hatching),
 *   SGK KHTN 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 79: thống nhất quy ước ngày đặt trứng là ngày 0 ("14 ngày sau 3/3", "18 ngày sau 5/4", "21 ngày sau 5/4").
 * Luật 72: cân bằng độ dài lựa chọn, không có lựa chọn vô lý.
 * Luật 77: ảnh khối Vì sao và figKpBadge dùng viewBox 400, size 21 (17,85 px >= 17,5 px).
 * Không dùng tỉ lệ nở % (tách hẳn b7-seed-germination).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (khuôn 4 lựa chọn riêng của b7, viewBox 600×280, answer: 1) */
  function figHook() {
    var s = [
      T(200, 28, 'Đảo tay: 3 lần hay 4 lần/ngày?', 'Hand-turn: 3 or 4 times/day?', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="68" width="172" height="156" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(106, 102, '3 lần/ngày', '3 turns/day', { size: 21, weight: 800, fill: GREEN }),
      '<ellipse cx="70" cy="174" rx="22" ry="16" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>',
      '<text x="70" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">X</text>',
      '<text x="106" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + GREEN + '">→</text>',
      '<ellipse cx="142" cy="174" rx="22" ry="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>',
      '<text x="142" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">O</text>',
      '<rect x="208" y="68" width="172" height="156" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(294, 102, '4 lần/ngày', '4 turns/day', { size: 21, weight: 800, fill: RED }),
      '<ellipse cx="258" cy="174" rx="22" ry="16" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>',
      '<text x="258" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">X</text>',
      '<text x="294" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + RED + '">→</text>',
      '<ellipse cx="330" cy="174" rx="22" ry="16" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>',
      '<text x="330" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">X</text>'
    ];
    return svgWrap(400, 246, s.join(''));
  }

  /* Why 1 (Luật 77): viewBox 400×254, size 21 */
  function figWhyTemp() {
    var s = [
      T(200, 32, 'Nhiệt độ ấp quanh 37,5 °C', 'Incubation near 37.5 °C', { size: 21, weight: 800, fill: INK }),
      '<rect x="34" y="94" width="110" height="54" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(89, 118, '35–36 °C', 'Brief cool', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="148" y="94" width="110" height="54" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(203, 118, '37,5 °C', 'Ideal zone', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="262" y="94" width="104" height="54" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(314, 118, '40+ °C', 'Overheat!', { size: 21, weight: 800, fill: RED }),
      T(200, 198, 'Lệch khỏi 37,5 °C đều có hại', 'Drifting from 37.5 °C harms embryos', { size: 21, weight: 800, fill: RED })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Why 2 (Luật 77 & 79): thống nhất ngày đặt trứng là ngày 0 */
  function figWhyCycle() {
    var s = [
      T(200, 32, 'Chu kỳ ~21 ngày (đặt: ngày 0)', 'Cycle ~21 days (set: day 0)', { size: 21, weight: 800, fill: INK }),
      '<rect x="24" y="88" width="222" height="72" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(135, 118, '0–17 ngày: Đảo', 'Days 0–17: Turn', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="256" y="88" width="120" height="72" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(316, 118, '18–21: Nở', '18–21: Hatch', { size: 21, weight: 800, fill: GREEN }),
      T(200, 206, 'Sau 18 ngày: vào giai đoạn nở', 'After 18 d: hatching stage', { size: 21, weight: 800, fill: TEAL })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Connect: Biểu đồ đoạn thẳng nhật ký nhiệt độ máy ấp 6 ngày */
  function figConnect() {
    function py(t) { return (226 - (t - 35) * 23).toFixed(1); }
    var pts = [[52, 37.5], [110, 36.2], [168, 37.4], [226, 40.5], [284, 37.5], [342, 37.6]];
    var poly = pts.map(function (p) { return p[0] + ',' + py(p[1]); }).join(' ');
    var s = [
      T(200, 28, 'Nhiệt độ 6 ngày đầu (giả định)', 'Days 1–6 temp log (sample)', { size: 21, weight: 800, fill: INK }),
      '<line x1="30" y1="' + py(37.5) + '" x2="368" y2="' + py(37.5) + '" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="6 4"/>',
      '<line x1="30" y1="226" x2="368" y2="226" stroke="#64748b" stroke-width="2"/>',
      '<line x1="30" y1="76" x2="30" y2="226" stroke="#64748b" stroke-width="2"/>',
      '<polyline points="' + poly + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>'
    ];
    pts.forEach(function (p, i) {
      var col = p[1] >= 40 ? RED : p[1] < 36.5 ? AMBER : BLUE;
      s.push('<circle cx="' + p[0] + '" cy="' + py(p[1]) + '" r="6" fill="' + col + '"/>');
      s.push('<text x="' + p[0] + '" y="' + (Number(py(p[1])) - 10) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + col + '">' + String(p[1]).replace('.', ',') + '</text>');
      s.push('<text x="' + p[0] + '" y="252" text-anchor="middle" font-size="21" font-weight="700" fill="' + INK + '">N' + (i + 1) + '</text>');
    });
    return svgWrap(400, 274, s.join(''));
  }

  /* Summary map: 2 hàng × 2 ô lưới (khuôn riêng của b7, Luật 61) */
  function figSummaryMap() {
    var s = [
      T(200, 28, 'Bốn trụ cột chăm sóc trứng ấp', 'Four pillars of egg care', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="70" width="174" height="82" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(107, 106, 'Giữ nhiệt đều', 'Steady heat', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="206" y="70" width="174" height="82" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>',
      T(293, 106, 'Đảo đúng lịch', 'Turn on time', { size: 21, weight: 800, fill: GREEN }),
      '<rect x="20" y="168" width="174" height="82" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(107, 204, 'Soi lọc phôi', 'Candle eggs', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="206" y="168" width="174" height="82" rx="12" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2.5"/>',
      T(293, 204, 'Chờ ngày nở', 'Hatching stage', { size: 21, weight: 800, fill: TEAL })
    ];
    return svgWrap(400, 270, s.join(''));
  }

  /* Luật 77 & 61: thẻ ý chính riêng của b7 — thanh màu trên đỉnh + huy hiệu số, viewBox 400×108, size 21 */
  function figKpBadge(num, accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="384" height="92" rx="14" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<rect x="8" y="8" width="384" height="12" rx="6" fill="' + accent + '"/>' +
      '<rect x="22" y="34" width="38" height="44" rx="10" fill="' + accent + '"/>' +
      '<text x="41" y="64" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">' + num + '</text>' +
      T(222, 56, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-egg-incubator',
    version: 3,
    minutes: 30,
    summary: q(
      'Một máy ấp trứng gà cần giữ nhiệt độ, độ ẩm, lịch đảo trứng và soi phôi thế nào trong 21 ngày để phôi phát triển khỏe mạnh?',
      'How does a chicken egg incubator control warmth, humidity, turning, and candling across 21 days so embryos grow safely?'
    ),
    /* Luật 52: định nghĩa trung tính, không lộ đáp án hook hay câu hỏi */
    terms: [
      { vi: 'phôi gà', en: 'chick embryo', note: q('cơ thể gà con đang hình thành bên trong quả trứng được thụ tinh khi có điều kiện ấp phù hợp', 'developing baby chick inside a fertilized egg under proper incubation conditions') },
      { vi: 'đảo trứng', en: 'egg turning', note: q('thay đổi mặt nằm hoặc góc nghiêng của quả trứng trong máy ấp theo lịch đều đặn hằng ngày', 'changing the resting side or tilt of incubating eggs on a regular daily schedule') },
      { vi: 'soi trứng', en: 'egg candling', note: q('chiếu đèn sáng vào đầu to của trứng trong phòng tối để quan sát trạng thái bên trong vỏ', 'shining a bright light through the blunt end in a dark room to inspect inside the shell') },
      { vi: 'khẽ mỏ', en: 'pipping', note: q('thời điểm gà con dùng răng trứng mổ lỗ nhỏ đầu tiên trên vỏ trước khi tách vỏ chui ra', 'the moment a chick pokes its first small hole in the shell before exiting') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Hướng dẫn soi trứng gà ngày 7 bằng đèn pin điện thoại', 'How to candle chicken eggs on Day 7 with a phone light (Vietnamese)'), url: search('hướng dẫn soi trứng gà ấp ngày 7 ngày 14') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Kỹ thuật ấp trứng gà: nhiệt độ, độ ẩm và đảo trứng', 'Chicken egg incubation: temperature, humidity, and turning (Vietnamese)'), url: search('kỹ thuật ấp trứng gà nhiệt độ 37.5 đảo trứng ngày 18') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chicken embryo development and egg candling day 1 to 21 (tiếng Anh)', 'Chicken embryo development and egg candling day 1 to 21 (English)'), url: search('chicken egg candling day 7 day 14 incubation science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bác Năm đánh dấu một mặt vỏ trứng là X, mặt kia là O để đảo trứng bằng tay trong máy ấp nhỏ. Vì sao tài liệu khuyến cáo đảo trứng 3 lần (hoặc 5 lần — số lẻ) mỗi ngày thay vì 4 lần (số chẵn)?',
          'Farmer Nam marks X on one side of each egg and O on the other for hand-turning. Why do guides recommend turning 3 or 5 times (an odd number) per day instead of 4 times (even)?'
        ),
        figure: {
          svg: figHook(),
          alt: q('So sánh đảo trứng 3 lần và 4 lần mỗi ngày (mặt X, mặt O).', 'Comparing 3 turns/day and 4 turns/day (sides X and O).')
        },
        prompt: q('Lợi ích chính của việc đảo trứng một số LẺ lần mỗi ngày (như 3 hoặc 5 lần) là gì?', 'What is the main advantage of turning eggs an ODD number of times daily (such as 3 or 5)?'),
        options: [
          { text: q('Giúp phôi được đảo đủ hai mặt nên lớn nhanh gấp đôi.', 'It turns both sides so the embryo grows twice as fast.') },
          { text: q('Giúp trứng đổi mặt nằm mỗi đêm để phôi không dính vào màng vỏ.', 'It alternates the egg’s overnight resting side so embryos do not stick.') },
          { text: q('Giúp rút ngắn thời gian ấp trứng gà từ 21 ngày xuống còn 14 ngày.', 'It shortens chicken egg incubation from 21 days down to 14 days.') },
          { text: q('Giúp làm ấm lõi trứng nhanh hơn so với cách đảo trứng 4 lần chẵn.', 'It warms the egg center faster than turning an even 4 times daily.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Ban đêm là khoảng nghỉ dài nhất không đảo trứng; đảo số lẻ lần (3 hoặc 5) làm trứng luân phiên nằm mặt X rồi mặt O qua từng đêm để phôi không dính vỏ.',
          'Spot on! Night is the longest gap without turning; an odd count (3 or 5) alternates which side rests down each night so embryos do not stick.'
        )
      },
      explore: {
        intro: q(
          'Bật đèn soi từng quả trứng trong khay sau 7 ngày và sau 14 ngày, quan sát hình ảnh bên trong vỏ rồi tự chọn Giữ lại hay Loại bỏ cho từng quả.',
          'Candle each egg in the tray after 7 days and after 14 days, inspect the image inside the shell, and decide whether to Keep or Remove each egg.'
        ),
        widget: 'b7-egg-incubator/candling-lab',
        tasks: [
          { id: 'inspect-days', auto: true, text: q('Chuyển xem cả mốc sau 7 ngày và sau 14 ngày, đồng thời soi ít nhất 4 quả trứng.', 'Inspect both the 7-day and 14-day views and candle at least 4 eggs.') },
          { id: 'sort-bad-eggs', auto: true, text: q('Tự phân loại đúng: loại bỏ 2 quả hỏng và giữ lại ít nhất 2 quả phôi sống.', 'Sort accurately: remove the 2 bad eggs and keep at least 2 healthy eggs.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt độ chuẩn và mốc chuyển giai đoạn sau 18 ngày', 'Steady temperature and the 18-day milestone'),
            items: [
              {
                svg: figWhyTemp(),
                alt: q('Vùng nhiệt độ ấp chuẩn quanh 37,5 °C; lệch khỏi 37,5 °C đều có hại cho phôi.', 'Ideal incubation near 37.5 °C; drifting from 37.5 °C harms embryos.'),
                text: q('Ấp chuẩn quanh 37,5 °C; lệch khỏi 37,5 °C đều có hại.', 'Incubate near 37.5 °C; drifting from 37.5 °C harms embryos.')
              },
              {
                svg: figWhyCycle(),
                alt: q('Chu kỳ ấp khoảng 21 ngày (tính ngày đặt trứng là ngày 0): đảo trứng 0–17 ngày, sau 18 ngày trứng vào giai đoạn chuẩn bị nở.', '21-day cycle (set day = day 0): turn days 0–17, after 18 days eggs enter the hatching stage.'),
                text: q('Sau 18 ngày ấp (ngày đặt là ngày 0), trứng vào giai đoạn chuẩn bị nở.', 'After 18 days (set day = day 0), eggs enter the hatching stage.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Lưu ý sinh học (FAO): Thời gian ấp gà nhà khoảng 21 ngày (có thể lệch nhẹ nửa ngày tùy giống và nhiệt độ thực tế).',
              'Biology note (FAO): Domestic chicken incubation averages about 21 days (varying slightly with breed and temperature).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7ei-w1',
              type: 'mcq',
              prompt: q('Vì sao sau khi soi trứng và thấy quả có vòng máu đỏ tách rời (phôi đã chết), người ấp cần lấy quả đó ra khỏi máy sớm?', 'Why should an egg showing a detached red blood ring (dead embryo) be removed promptly from the incubator?'),
              options: [
                { text: q('Vì trứng hỏng dễ phân hủy, sinh vi khuẩn lây sang các trứng khỏe.', 'Because dead eggs rot and spread harmful bacteria to healthy eggs.'), correct: true, feedback: q('Chính xác! Môi trường ấm 37,5 °C làm trứng chết phân hủy nhanh; lấy sớm giúp máy ấp sạch và an toàn cho phôi khỏe.', 'Correct! At 37.5 °C dead eggs decompose quickly; removing them protects healthy embryos.') },
                { text: q('Vì trứng hỏng hút hết hơi ẩm trong máy làm các trứng khác bị khô.', 'Because dead eggs absorb all incubator humidity and dry other eggs.'), feedback: q('Trứng hỏng không hút cạn hơi ẩm; nguy cơ thật là bị vi khuẩn phân hủy, sinh khí và dễ vỡ làm bẩn cả khay.', 'Dead eggs do not drain humidity; the real danger is bacterial spoilage, gas buildup, and contamination.') },
                { text: q('Vì phôi chết vẫn tiếp tục lớn chậm rồi nở ra gà con yếu ở ngày 21.', 'Because a dead embryo keeps growing slowly into a weak chick later.'), feedback: q('Vòng máu đỏ nghĩa là phôi đã ngừng sống hẳn, không thể nở nữa nên cần loại bỏ sớm.', 'A blood ring means the embryo is already dead and cannot hatch, so remove it.') },
                { text: q('Vì trứng hỏng cản luồng gió làm nhiệt độ cả máy tăng vượt 40 °C.', 'Because spoiled eggs block airflow and push incubator heat past 40 °C.'), feedback: q('Một quả trứng hỏng không làm máy tăng quá nhiệt; lý do phải bỏ là tránh thối vỡ và nhiễm khuẩn cho cả khay.', 'A dead egg does not overheat the incubator; removing it prevents rotting and bacterial contamination.') }
              ],
              explain: q('Ở nhiệt độ ấm 37,5 °C, trứng chết dễ bị vi khuẩn phân hủy, sinh khí và có thể vỡ làm lây nhiễm cho các quả trứng khỏe.', 'At 37.5 °C, dead eggs quickly decay with bacteria and gas, risking contamination of healthy eggs.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bốn trụ cột ấp trứng: nhiệt độ ổn định, đảo trứng đều tay, soi kiểm tra phôi và chuẩn bị ngày nở.', 'Four pillars of egg incubation: steady warmth, regular turning, candling checks, and hatching stage.')
        },
        keyPoints: [
          {
            svg: figKpBadge('1', BLUE, '#eff6ff', 'Giữ nhiệt độ ổn định', 'Keep heat steady'),
            alt: q('Kiểm soát nhiệt độ ổn định trong suốt quá trình ấp.', 'Keep incubator temperature steady throughout incubation.'),
            text: q('Theo dõi nhiệt độ ổn định suốt kỳ ấp.', 'Monitor steady heat throughout incubation.')
          },
          {
            svg: figKpBadge('2', GREEN, '#f0fdf4', 'Đảo trứng đúng lịch', 'Turn on schedule'),
            alt: q('Đảo trứng đúng lịch giúp phôi phát triển cân đối.', 'Turning eggs on schedule supports balanced embryo growth.'),
            text: q('Đảo trứng đúng lịch trong kỳ ấp.', 'Turn eggs on schedule during incubation.')
          },
          {
            svg: figKpBadge('3', AMBER, '#fffbeb', 'Soi trứng, chờ gà nở', 'Candle & wait hatch'),
            alt: q('Soi trứng lọc quả hỏng và để gà con tự tách vỏ an toàn.', 'Candle to sort eggs and let chicks hatch naturally.'),
            text: q('Soi lọc trứng hỏng và để gà tự tách vỏ.', 'Candle out bad eggs and let chicks hatch naturally.')
          }
        ],
        links: [
          {
            lesson: 'b7-reproduction',
            note: q('Ôn lại bài Sinh sản ở sinh vật (KHTN 7) về thụ tinh và hình thành phôi.', 'Review Reproduction in Living Things (Science 7) on fertilization and embryos.')
          },
          {
            lesson: 'b7-growth',
            note: q('Ôn lại bài Sinh trưởng và phát triển ở sinh vật (KHTN 7) về ảnh hưởng của nhiệt độ.', 'Review Growth and Development (Science 7) on how temperature affects growth.')
          }
        ]
      },
      /* Luật 59: dừng đảo sau 18 ngày chỉ ở 2 câu (p2, a4); p3 tính mốc soi trứng lần 2 (14 ngày sau 3/3 = 17/3);
       * p4 thay bằng ý mới hoàn toàn (lỗ khí trên vỏ trứng & hô hấp phôi) */
      practice: {
        questions: [
          {
            id: 'b7ei-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Biểu đồ đoạn thẳng nhiệt độ máy ấp 6 ngày đầu: ngày 1 là 37,5 °C, ngày 2 tụt 36,2 °C, ngày 3 là 37,4 °C, ngày 4 vọt 40,5 °C, ngày 5 là 37,5 °C, ngày 6 là 37,6 °C.', 'Line chart of incubator temperatures for days 1–6: day 1 37.5 °C, day 2 36.2 °C, day 3 37.4 °C, day 4 40.5 °C, day 5 37.5 °C, day 6 37.6 °C.')
            },
            prompt: q(
              'Nối bài Sinh trưởng và phát triển (KHTN 7 — nhiệt độ là nhân tố ảnh hưởng phôi) với biểu đồ đoạn thẳng 6 ngày trên: ngày nào gây nguy hiểm LỚN NHẤT cho sự phát triển của phôi gà?',
              'Linking Growth and Development (Science 7 — temperature affects embryo growth) with the 6-day line chart: which day posed the GREATEST danger to the embryos?'
            ),
            options: [
              { text: q('Ngày 4 (40,5 °C), vì quá nóng làm hỏng phôi nhanh hơn nguội nhẹ.', 'Day 4 (40.5 °C), because overheating harms embryos far faster.'), correct: true, feedback: q('Chính xác! Trong bài Sinh trưởng và phát triển, mỗi loài có ngưỡng nhiệt phù hợp; mức 40,5 °C vượt chuẩn 37,5 °C tới 3 °C nên nguy hiểm hơn hẳn đợt tụt 36,2 °C.', 'Correct! As in Growth and Development, each species has a safe temperature band; 40.5 °C threatens embryos far more than Day 2’s brief dip to 36.2 °C.') },
              { text: q('Ngày 2 (36,2 °C), vì tụt dưới 37 °C một lúc là toàn bộ phôi chết.', 'Day 2 (36.2 °C), because any brief dip under 37 °C kills embryos.'), feedback: q('Phôi gà chịu được đợt nguội nhẹ ngắn khá tốt (như khi gà mẹ rời ổ ăn), còn quá nóng 40,5 °C mới cực kỳ nguy hiểm.', 'Embryos handle brief mild cooling well (like when a hen leaves to eat), whereas 40.5 °C overheating is far deadlier.') },
              { text: q('Ngày 6 (37,6 °C), vì cao hơn mức 37,5 °C là đã gây sốc nhiệt nặng.', 'Day 6 (37.6 °C), because even 0.1 °C above 37.5 °C causes shock.'), feedback: q('37,6 °C vẫn nằm ngay sát ngưỡng 37,5 °C hoàn toàn an toàn; điểm nguy hiểm nhất trên biểu đồ là đỉnh 40,5 °C ở ngày 4.', '37.6 °C is right in the safe range near 37.5 °C; the real danger is Day 4’s 40.5 °C spike.') },
              { text: q('Cả 6 ngày đều an toàn vì nhiệt độ trung bình cả tuần quanh 37,8 °C.', 'All 6 days are safe because the 6-day average stays near 37.8 °C.'), feedback: q('Nhiệt độ trung bình che mất đỉnh nóng 40,5 °C ở ngày 4 — chỉ một đợt quá nóng là đủ làm hỏng phôi.', 'An average hides Day 4’s 40.5 °C spike — one overheating episode can ruin the embryos.') }
            ],
            explain: q('Trên biểu đồ, ngày 4 vọt tới 40,5 °C (cao hơn chuẩn 3 °C); vượt ngưỡng nhiệt trên làm hỏng phôi nhanh và nặng hơn nguội nhẹ ngắn.', 'On the chart, Day 4 spikes to 40.5 °C; exceeding the upper heat limit harms chick embryos far faster than brief mild cooling.')
          },
          {
            id: 'b7ei-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Minh đặt mẻ trứng gà vào máy sáng ngày 3/3 (coi là ngày 0) và dự định đảo trứng liên tục tới 20 ngày sau (23/3) để phôi không dính vỏ. Kế hoạch của Minh sai ở điểm nào?',
              'Minh sets chicken eggs on March 3 (day 0) and plans to keep turning them until 20 days later (March 23) so embryos never stick. What is wrong with Minh’s plan?'
            ),
            options: [
              { text: q('Cần dừng đảo sau 18 ngày để gà con ổn định vị trí chuẩn bị nở.', 'Stop turning after 18 days so chicks settle into hatching position.'), correct: true, feedback: q('Chính xác! Trong 3 ngày cuối trước khi nở, tiếp tục xoay trứng làm gà con mất phương hướng khi chuẩn bị mổ vỏ.', 'Correct! Turning during the final 3 days disorients chicks trying to get into hatching position.') },
              { text: q('Cần dừng đảo ngay sau 7 ngày ấp kể từ lần soi trứng đầu tiên.', 'Stop turning right after 7 days following the first candling check.'), feedback: q('Sau 7 ngày phôi vẫn đang phát triển nhanh và cần được đảo đều tới mốc 18 ngày.', 'At 7 days the embryo still grows rapidly and needs steady turning until 18 days.') },
              { text: q('Cần đảo trứng cả ở ngày thứ 21 kể cả khi gà con đang khẽ mỏ.', 'Keep turning even on day 21 while chicks are already pipping.'), feedback: q('Đảo trứng khi gà đang khẽ mỏ rất nguy hiểm; phải dừng đảo sau 18 ngày ấp.', 'Turning while chicks pip is dangerous; stop turning after 18 days.') },
              { text: q('Không cần đảo ngày nào cả miễn máy giữ nhiệt độ ổn định 37,5 °C.', 'Skip turning altogether as long as temperature stays at 37.5 °C.'), feedback: q('Không đảo trứng trong 17 ngày đầu khiến phôi dễ dính vào màng vỏ và không phát triển bình thường.', 'Skipping turning during days 0–17 lets the embryo stick to the inner membrane.') }
            ],
            explain: q('Lịch chuẩn cho trứng gà là đảo đều trong 0–17 ngày sau khi đặt, rồi dừng đảo sau 18 ngày.', 'Standard incubation turns eggs through day 17, then stops turning after 18 days.')
          },
          {
            id: 'b7ei-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một mẻ trứng gà được đặt vào máy ấp sáng ngày 3 tháng 3 (coi ngày đặt trứng là ngày 0). Người nuôi hẹn soi kiểm tra phôi lần hai đúng 14 ngày sau ngày đặt trứng. Hỏi lần soi đó rơi vào ngày mấy của tháng 3?',
              'A batch of chicken eggs is placed in the incubator on the morning of March 3 (set day = day 0). The keeper schedules the second candling check exactly 14 days after the set date. On which day of March does it fall?'
            ),
            answer: 17,
            tolerance: 0,
            unit: q('tháng 3', 'March'),
            wrongFeedback: q('Quy ước ngày đặt trứng 3/3 là ngày 0, cộng thêm 14 ngày: 3 + 14 = 17 (tức ngày 17/3).', 'With March 3 as day 0, add 14 days: 3 + 14 = 17 (March 17).'),
            explain: q('3 + 14 = 17 → ngày 17/3 là mốc đúng 14 ngày sau khi đặt trứng để soi kiểm tra phôi lớn gần kín vỏ.', '3 + 14 = 17 → March 17 is exactly 14 days after setting, when healthy embryos fill most of the shell.')
          },
          {
            id: 'b7ei-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Trước khi cho trứng vào máy ấp, một bạn định thoa kín một lớp dầu ăn mỏng lên khắp vỏ trứng để giữ trứng khỏi bị khô. Điều gì sẽ xảy ra với phôi gà bên trong?',
              'Before placing eggs in the incubator, a student plans to coat every eggshell completely in cooking oil to stop drying. What will happen to the chick embryos inside?'
            ),
            options: [
              { text: q('Lớp dầu bít các lỗ khí li ti trên vỏ làm phôi thiếu khí oxygen.', 'Oil plugs microscopic shell pores and starves embryos of fresh oxygen.'), correct: true, feedback: q('Chính xác! Vỏ trứng gà có hàng nghìn lỗ khí nhỏ để trao đổi khí oxygen và carbon dioxide; bít kín lỗ khí sẽ làm phôi ngạt thở.', 'Correct! Eggshells have thousands of tiny pores for oxygen and carbon dioxide exchange; sealing them suffocates embryos.') },
              { text: q('Lớp dầu giúp phôi lớn nhanh hơn vì giữ toàn bộ nước bên trong vỏ.', 'Oil helps embryos grow faster by trapping every drop of moisture.'), feedback: q('Phôi cần trao đổi khí qua lỗ vỏ và thoát hơi nước tự nhiên để túi khí lớn dần; bít dầu làm phôi ngạt.', 'Embryos need gas exchange through shell pores and gradual moisture loss for the air cell; oil suffocates them.') },
              { text: q('Lớp dầu làm vỏ trứng mềm ra ngay nên gà con nở sớm hơn 5 ngày.', 'Oil softens the eggshell right away so chicks hatch 5 days early.'), feedback: q('Dầu không làm mềm vỏ vôi hay giúp nở sớm; nó bịt kín lỗ khí khiến phôi không hô hấp được.', 'Oil does not soften the calcium shell or speed hatching; it blocks air pores and stops embryo respiration.') },
              { text: q('Không ảnh hưởng gì vì phôi gà chỉ cần túi khí có sẵn là đủ tới ngày 21.', 'No harm occurs because the starting air cell lasts all 21 days.'), feedback: q('Túi khí ban đầu rất nhỏ, không đủ oxygen cho suốt 21 ngày; phôi phải hô hấp liên tục qua lỗ khí trên vỏ.', 'The initial air cell is tiny and cannot supply 21 days of oxygen; embryos must breathe through shell pores.') }
            ],
            explain: q('Vỏ trứng có hàng nghìn lỗ khí li ti giúp phôi trao đổi khí oxygen và carbon dioxide; thoa dầu bít lỗ khí sẽ làm phôi ngạt.', 'Eggshells have thousands of tiny pores for gas exchange; coating them in oil blocks oxygen and suffocates embryos.')
          },
          {
            id: 'b7ei-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một chú gà con bắt đầu khẽ mỏ tạo lỗ nhỏ đầu tiên trên vỏ lúc 7 giờ sáng (07:00) và đến 22 giờ tối (22:00) cùng ngày mới tách vỏ chui ra hoàn toàn. Hỏi quá trình nở của chú gà đó kéo dài bao nhiêu giờ?',
              'A chick first pips a tiny hole in its shell at 07:00 and finishes hatching completely at 22:00 the same day. How many hours did the hatching process take?'
            ),
            answer: 15,
            tolerance: 0,
            unit: q('giờ', 'hours'),
            wrongFeedback: q('Lấy giờ nở xong trừ giờ khẽ mỏ: 22 − 7 = 15 giờ. Quá trình này kéo dài nhiều giờ là hoàn toàn bình thường!', 'Subtract start from finish: 22 − 7 = 15 hours. Taking many hours is completely normal!'),
            explain: q('22 − 7 = 15 giờ — gà con cần nhiều giờ nghỉ xen kẽ để hấp thụ túi noãn hoàng và rút khô mạch máu trước khi tách vỏ hẳn.', '22 − 7 = 15 hours — chicks rest in stages while absorbing the yolk sac and drying blood vessels before exiting.')
          },
          {
            id: 'b7ei-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Thấy quả trứng mới khẽ mỏ được 3 giờ mà gà con vẫn nằm yên nghỉ bên trong, nhiều người sốt ruột muốn bóc vỏ giúp. Vì sao KHÔNG nên tự ý bóc vỏ trứng cho gà con?',
              'Seeing an egg pipped for 3 hours while the chick rests inside, many people feel tempted to peel the shell. Why should you NOT peel the shell to help?'
            ),
            options: [
              { text: q('Vì mạch máu màng trong có thể chưa rút khô, bóc sớm dễ gây chảy máu.', 'Because inner-membrane vessels may still be active and bleed if torn.'), correct: true, feedback: q('Chính xác! Gà con nghỉ nhiều giờ sau khi khẽ mỏ để mạch máu rút hết và túi noãn hoàng khép lại; tự bóc vỏ dễ gây rách mạch máu.', 'Correct! Chicks rest after pipping so membrane blood vessels retract and the yolk absorbs; peeling risks tearing vessels.') },
              { text: q('Vì mở nắp bóc vỏ sẽ làm nhiệt độ máy ấp tăng vọt vượt mức 42 °C.', 'Because opening the lid makes incubator temperature spike over 42 °C.'), feedback: q('Mở nắp làm tụt nhiệt và mất độ ẩm chứ không tăng lên 42 °C; nguy cơ lớn nhất khi bóc vỏ là làm rách mạch máu của gà con.', 'Opening the lid loses heat and humidity; the biggest danger of peeling is tearing active blood vessels.') },
              { text: q('Vì gà khỏe nở xong trong 1 giờ, chậm hơn là đã chết.', 'Because healthy chicks hatch within 1 hour; slower ones are dead.'), feedback: q('Gà con khỏe mạnh có răng trứng tự mổ vòng quanh vỏ khi sẵn sàng, thường mất 12–24 giờ sau khi khẽ mỏ.', 'Healthy chicks use their egg tooth to zip out naturally over 12–24 hours after pipping.') },
              { text: q('Vì bóc vỏ sớm làm gà con quên mất cách tự đi lại và tìm thức ăn.', 'Because early peeling makes chicks forget how to walk and peck food.'), feedback: q('Nguy cơ trực tiếp là chảy máu từ mạch máu màng trong chưa rút khô và làm khô dính màng vỏ quanh thân gà.', 'The immediate danger is bleeding from unabsorbed vessels and drying out the shell membrane.') }
            ],
            explain: q('Sau khi khẽ mỏ, gà con cần nhiều giờ để mạch máu màng trong rút khô và hấp thụ túi noãn hoàng; tự bóc vỏ dễ gây chảy máu.', 'After pipping, chicks need hours for membrane vessels to retract and yolk absorption; peeling risks bleeding.')
          }
        ]
      },
      /* Luật 61: thứ tự apply riêng của b7: find-error -> real-world -> real-world -> real-world (nhưng khác s3 & b8) */
      apply: {
        intro: q('Vận dụng kiến thức soi trứng, xử lý sự cố nhiệt độ và lịch 21 ngày vào các tình huống thực tế.', 'Apply candling, temperature troubleshooting, and the 21-day schedule to real incubation scenarios.'),
        questions: [
          {
            id: 'b7ei-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Một bạn nói: "Trong 3 ngày cuối trước khi gà nở, cần tháo hết khay nước để máy thật khô ráo cho vỏ trứng giòn, gà con dễ mổ vỡ hơn!" Câu chỉnh sửa nào đúng nhất?',
              'A student says: "During the final 3 days before hatching, empty the water tray so dry air makes brittle shells break easier!" Which correction is best?'
            ),
            options: [
              { text: q('Cần TĂNG độ ẩm 3 ngày cuối để màng vỏ mềm, không dính chặt gà.', 'The final 3 days need HIGHER humidity so inner membranes stay soft.'), correct: true, feedback: q('Chính xác! Nếu không khí quá khô lúc trứng vừa khẽ mỏ, màng trong vỏ khô cứng và dính chặt vào lông khiến gà con không chui ra được.', 'Correct! Dry air dries out the inner membrane after pipping, trapping the chick inside.') },
              { text: q('Bạn nói đúng: không khí càng khô ráo thì gà con tách vỏ càng nhanh.', 'The student is right: drier air helps chicks break out faster.'), feedback: q('Không khí quá khô làm màng trong bị khô cứng dính vào thân gà con, gây kẹt vỏ nguy hiểm.', 'Overly dry air toughens and glues the inner membrane to the chick, trapping it inside.') },
              { text: q('Độ ẩm không ảnh hưởng gì vì vỏ vôi cứng chặn toàn bộ hơi nước.', 'Humidity never matters because hard shells block all water vapor.'), feedback: q('Vỏ trứng có hàng nghìn lỗ khí trao đổi hơi nước; độ ẩm phù hợp rất quan trọng, đặc biệt trong 3 ngày cuối.', 'Eggshells have thousands of pores; proper humidity matters throughout and especially in the last 3 days.') },
              { text: q('Cần phun nước lạnh trực tiếp lên trứng mỗi giờ cho vỏ mềm hẳn ra.', 'Spray cold water directly onto every egg hourly to soften shells.'), feedback: q('Phun nước lạnh gây sốc nhiệt; chỉ cần thêm nước ấm vào khay ẩm phía dưới để tăng hơi ẩm không khí trong máy.', 'Cold water causes thermal shock; raise air humidity via the warm water tray below the eggs.') }
            ],
            explain: q('Trong 3 ngày cuối trước khi nở cần tăng độ ẩm không khí trong máy để màng vỏ trong luôn mềm, giúp gà con xoay mình thoát vỏ an toàn.', 'Raising air humidity in the final 3 days keeps the inner shell membrane soft so chicks can rotate and hatch safely.')
          },
          {
            id: 'b7ei-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Khi soi trứng sau 14 ngày ấp, bạn thấy một quả trứng có khối tối chiếm phần lớn bên trong, đầu to lộ rõ túi khí sáng và có cử động khẽ. Bạn nên xử lý quả trứng này thế nào?',
              'When candling after 14 days of incubation, an egg looks mostly dark inside with a bright air cell at the blunt end and slight movement. What should you do?'
            ),
            options: [
              { text: q('Giữ lại trong máy vì phôi gà đang lớn khỏe gần kín vỏ trứng.', 'Keep it inside because the healthy chick now fills most of the shell.'), correct: true, feedback: q('Chuẩn xác! Sau 14 ngày, phôi lớn chiếm phần lớn vỏ nên khi soi thấy tối đậm kèm túi khí sáng ở đầu to là hoàn toàn bình thường.', 'Spot on! After 14 days, a healthy chick fills most of the egg, looking dark with a clear air cell at the blunt end.') },
              { text: q('Loại bỏ ngay vì trứng khỏe sau 14 ngày phải trong veo xuyên sáng.', 'Remove it now because a healthy 14-day egg must stay crystal clear.'), feedback: q('Trứng trong veo mới là trứng không có phôi; trứng phôi sống sau 14 ngày sẽ tối đậm dần.', 'Clear eggs have no embryo; healthy 14-day eggs grow dark as the chick fills the space.') },
              { text: q('Đục lỗ nhỏ ở đầu to ngay lúc đó để gà con bên trong dễ thở hơn.', 'Poke a tiny hole at the blunt end right away to help the chick breathe.'), feedback: q('Không được đục vỏ! Vỏ trứng đã có lỗ khí li ti tự nhiên và túi khí bên trong nuôi phôi.', 'Never poke the shell! Microscopic shell pores and the air cell already supply oxygen naturally.') },
              { text: q('Tách riêng ra ngoài nhiệt độ phòng nửa ngày cho phôi bớt chật chội.', 'Leave it outside at room temperature for half a day to give it rest.'), feedback: q('Để ngoài nửa ngày làm phôi mất nhiệt quá lâu; cần đặt lại ngay vào máy ấp giữ ổn định 37,5 °C.', 'Leaving it out for half a day cools it too long; return it promptly to 37.5 °C.') }
            ],
            explain: q('Sau 14 ngày ấp, phôi sống khỏe đã lớn chiếm phần lớn quả trứng nên soi thấy tối đậm kèm túi khí sáng rõ ở đầu to — cần giữ lại ấp tiếp.', 'After 14 days, a live embryo fills most of the egg, appearing dark with a clear air cell — keep incubating it.')
          },
          {
            id: 'b7ei-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Nhà bị mất điện khoảng 1 giờ làm nhiệt độ máy ấp tụt từ 37,5 °C xuống 35,5 °C. Khi có điện trở lại, cách xử lý nào an toàn nhất cho phôi trứng?',
              'A 1-hour power cut drops incubator temperature from 37.5 °C to 35.5 °C. When power returns, what is the safest action for the embryos?'
            ),
            options: [
              { text: q('Giữ nguyên mức 37,5 °C cho máy ấm dần lại, không vặn lên 41 °C.', 'Keep the 37.5 °C setting to warm gently; never crank it to 41 °C.'), correct: true, feedback: q('Chính xác! Mất điện ngắn 1 giờ ở 35,5 °C chỉ có thể làm trứng nở chậm đi chút ít, còn vặn vọt lên 41 °C sẽ làm hỏng phôi ngay.', 'Correct! A brief dip to 35.5 °C may only delay hatch slightly, whereas cranking to 41 °C can kill embryos.') },
              { text: q('Vặn máy lên 41 °C trong 2 giờ để bù lại đúng phần nhiệt vừa mất.', 'Crank the incubator to 41 °C for 2 hours to make up the lost heat.'), feedback: q('Quá nóng 41 °C gây tổn thương phôi nhanh hơn rất nhiều so với đợt nguội 35,5 °C; chỉ giữ đúng 37,5 °C.', '41 °C harms embryos far faster than 35.5 °C; keep the setpoint steadily at 37.5 °C.') },
              { text: q('Bỏ cả khay trứng vì tụt xuống 35,5 °C là toàn bộ phôi đều hỏng.', 'Discard the whole tray because 35.5 °C kills every single embryo.'), feedback: q('Phôi gà chịu được đợt nguội nhẹ ngắn (tương tự gà mẹ ra ngoài ăn), nên vẫn tiếp tục ấp bình thường ở 37,5 °C.', 'Embryos tolerate brief mild cooling well (like a hen stepping off the nest), so continue incubating at 37.5 °C.') },
              { text: q('Mở tung nắp máy ấp thêm 1 giờ để trứng quen dần với không khí phòng.', 'Leave the incubator lid open for 1 more hour so eggs adjust slowly.'), feedback: q('Mở nắp làm mất thêm nhiệt và ẩm không cần thiết; cần đóng kín nắp để máy ổn định lại ở 37,5 °C.', 'Opening the lid wastes more heat and moisture; keep it closed to return smoothly to 37.5 °C.') }
            ],
            explain: q('Nguội nhẹ ngắn 35,5 °C ít nguy hiểm hơn quá nóng; chỉ giữ cài đặt 37,5 °C cho máy phục hồi từ từ, không vặn quá nhiệt.', 'Brief mild cooling to 35.5 °C is far safer than overheating; let the incubator recover smoothly to 37.5 °C.')
          },
          {
            id: 'b7ei-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Nếu đặt mẻ trứng gà vào máy ngày 5 tháng 4 (coi là ngày 0), thì 21 ngày sau 5/4 là ngày dự kiến nở nào và 18 ngày sau 5/4 cần làm 2 việc gì?',
              'If you set chicken eggs on April 5 (day 0), which date is 21 days later (expected hatch), and what 2 steps happen 18 days after April 5?'
            ),
            options: [
              { text: q('Nở dự kiến 26/4; từ 23/4 (sau 18 ngày) dừng đảo và tăng độ ẩm.', 'Hatch near April 26; on April 23 (18 days), stop turning and add moisture.'), correct: true, feedback: q('Chuẩn xác! 5 + 21 = 26 (26/4) và 5 + 18 = 23 (23/4) là hai mốc quan trọng cần ghi rõ trên sổ theo dõi ấp trứng.', 'Spot on! 5 + 21 = 26 (April 26) and 5 + 18 = 23 (April 23) are key calendar milestones to mark.') },
              { text: q('Nở dự kiến 20/4; từ 17/4 tăng tốc đảo trứng lên 6 lần mỗi ngày.', 'Hatch near April 20; on April 17, speed up turning to 6 times daily.'), feedback: q('Chu kỳ ấp trứng gà khoảng 21 ngày (5 + 21 = 26/4), và sau 18 ngày (23/4) phải dừng đảo chứ không đảo thêm.', 'Chicken incubation is ~21 days (5 + 21 = April 26), and after 18 days (April 23) you stop turning.') },
              { text: q('Nở dự kiến 26/4; từ 23/4 hạ nhiệt xuống 30 °C và tháo khay nước.', 'Hatch near April 26; on April 23, drop heat to 30 °C and empty water.'), feedback: q('Ngày nở 26/4 đúng, nhưng sau 18 ngày (23/4) phải giữ nhiệt ấm ổn định, dừng đảo và tăng độ ẩm chứ không hạ xuống 30 °C.', 'April 26 is right, yet after 18 days keep steady warmth, stop turning, and raise humidity instead of cooling to 30 °C.') },
              { text: q('Nở dự kiến 28/4; từ 25/4 bắt đầu bóc nhẹ đầu to từng quả trứng.', 'Hatch near April 28; on April 25, gently peel each egg’s blunt end.'), feedback: q('5 + 21 = 26/4 (không phải 28/4) và tuyệt đối không tự bóc vỏ trứng.', '5 + 21 = April 26 (not 28), and never peel shells by hand.') }
            ],
            explain: q('5/4 (ngày 0) + 21 ngày = 26/4 (ngày dự kiến nở); 18 ngày sau 5/4 là 23/4 để dừng đảo trứng và tăng độ ẩm.', 'April 5 (day 0) + 21 days = April 26 (expected hatch); 18 days later is April 23 to stop turning and raise humidity.')
          }
        ],
        mission: q(
          'Hãy vẽ một tờ lịch 21 ngày cho một mẻ trứng gà giả định đặt vào hôm nay (ngày 0), đánh dấu mốc sau 7 ngày, sau 14 ngày, sau 18 ngày (dừng đảo – tăng ẩm) và sau 21 ngày.',
          'Draw a 21-day calendar for a mock batch set today (day 0), marking 7 days, 14 days, 18 days (stop turning & raise humidity), and 21 days later.'
        )
      },
      review: {
        cards: [
          { id: 'b7ei-r1', front: q('Vì sao khi đảo trứng thủ công nên đảo số LẺ lần mỗi ngày (3 hoặc 5 lần)?', 'Why turn eggs an ODD number of times daily (3 or 5) when hand-turning?'), back: q('Để trứng luân phiên đổi mặt nằm qua từng đêm, tránh nằm mãi một phía làm phôi dính vào màng vỏ.', 'So eggs alternate which side rests down each night, preventing embryos from sticking to the shell membrane.') },
          { id: 'b7ei-r2', front: q('Giữa quá nóng (40+ °C) và nguội nhẹ ngắn (35–36 °C), điều nào nguy hiểm hơn cho phôi gà?', 'Between overheating (40+ °C) and brief mild cooling (35–36 °C), which harms chick embryos faster?'), back: q('Quá nóng nguy hiểm hơn nhiều vì làm hỏng phôi nhanh; còn nguội nhẹ ngắn phôi chịu tốt hơn.', 'Overheating is far more dangerous and harms embryos quickly; brief mild cooling is tolerated much better.') },
          { id: 'b7ei-r3', front: q('Vì sao không được thoa dầu hay bít kín vỏ trứng trước khi ấp?', 'Why must you never coat eggshells with oil before incubation?'), back: q('Vỏ trứng có hàng nghìn lỗ khí li ti để phôi trao đổi khí oxygen; bít lỗ khí sẽ làm phôi ngạt thở.', 'Eggshells have thousands of tiny pores for oxygen exchange; sealing them suffocates the embryo.') },
          { id: 'b7ei-r4', front: q('Sau 18 ngày ấp (tính ngày đặt là ngày 0), cần thay đổi 2 điều gì trong máy ấp?', 'After 18 days of incubation (set day = day 0), what 2 incubator settings change?'), back: q('Dừng đảo trứng để gà con định hướng về túi khí và tăng độ ẩm để màng trong vỏ luôn mềm.', 'Stop turning so chicks orient toward the air cell, and raise humidity to keep inner membranes soft.') },
          { id: 'b7ei-r5', front: q('Vì sao không được tự ý bóc vỏ trứng khi gà con mới khẽ mỏ vài giờ?', 'Why must you not peel the shell a few hours after a chick first pips?'), back: q('Gà nở chậm nhiều giờ để mạch máu màng trong rút khô; tự bóc sớm dễ làm rách mạch gây chảy máu nguy hiểm.', 'Hatching takes many hours while membrane blood vessels retract; peeling early risks fatal bleeding.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
