/* Lesson: Tủ kem siêu thị không nắp: sao kem không chảy? (p8-open-freezer), version 1.
 * Physics extension for Grade 8 Natural Science (Sự truyền nhiệt & Khối lượng riêng).
 * Verified sources (read 2026-12-31):
 * - ASHRAE Handbook, ch. 15, https://handbook.ashrae.org/Handbooks/R18/IP/r18_ch15/r18_ch15_ip.aspx [trích]:
 *   infiltration of room air accounts for ~80% of cooling load in open vertical display cases,
 *   while in open horizontal chest freezers infiltration is ~24% and radiation is ~43%.
 * - Carbon Trust, Refrigeration Roadmap, https://www.epa.gov/sites/default/files/documents/refrigerationroadmap.pdf [trích]:
 *   field store measurements show night covers cut cabinet electricity use by 10–20%.
 * - Thí nghiệm vật lý (YouTube, VI, subtitles read 2026-12-31): https://www.youtube.com/watch?v=FPLsMt7rjSc
 *   — two-chamber box with candle and incense showing gas convection currents (adult handles flame).
 * - funsciencedemos (YouTube, EN, subtitles read 2026-12-31): https://www.youtube.com/watch?v=tR_Oc2Ky2vA
 *   — warm red water floats on top while cold blue water sinks underneath.
 * Classroom scenarios and numerical problems use "giả sử" (supposed) figures where noted. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kWh|đồng|giờ|phút|ngày|tuần|câu|hộp|tủ|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kWh|VND|hours?|minutes?|days?|weeks?|cases?|tubs?|freezers?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-open-freezer/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    WARM_BG = '#fff7ed', COLD_BG = '#dbeafe',
    WALL = '#94a3b8', WALL_DARK = '#475569',
    BLUE = '#1d4ed8', SKY = '#2563eb', ORANGE = '#ea580c', RED = '#dc2626',
    GREEN = '#15803d', AMBER = '#d97706', WHITE = '#ffffff';

  function svg(w, h, inner) {
    return '<svg class="kl-svg" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  /* ---------- Lesson figures (Rule 91: size >= 22, clean margins, no leaked answers) ---------- */
  function figHook() {
    return svg(400, 248,
      D.rect(0, 0, 400, 248, WARM_BG, null, 0, 14) +
      D.chestFreezer(82, 82, 236, 102, { coil: true }) +
      KL.svg.t(200, 34, 'Phòng 27 °C · Không nắp?', '27 °C room · No lid?', { size: 22, weight: 800, fill: ORANGE }) +
      KL.svg.t(200, 214, 'Kem −18 °C', 'Ice cream −18 °C', { size: 22, weight: 800, fill: BLUE })
    );
  }

  function figRealNum() {
    return svg(400, 208,
      D.rect(0, 0, 400, 208, '#f8fafc', null, 0, 14) +
      KL.svg.t(200, 28, 'Số đo thực tế ở siêu thị', 'Real store measurements', { size: 22, weight: 800, fill: INK }) +
      D.rect(8, 62, 384, 58, '#eff6ff', SKY, 2, 10) +
      KL.svg.t(200, 86, 'Đứng hở ~80%, nằm ~24%', 'Upright ~80%, chest ~24%', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(8, 132, 384, 58, '#f0fdf4', GREEN, 2, 10) +
      KL.svg.t(200, 156, 'Phủ đêm giảm 10–20% điện', 'Night cover saves 10–20%', { size: 22, weight: 700, fill: GREEN })
    );
  }

  function figC1() {
    return svg(400, 244,
      D.rect(0, 0, 400, 244, WARM_BG, null, 0, 14) +
      D.chestFreezer(24, 92, 156, 86, { coil: true }) +
      D.uprightFreezer(238, 42, 114, 136, { doorOpen: true }) +
      KL.svg.t(102, 208, 'Tủ nằm hở', 'Open chest', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(295, 208, 'Tủ đứng mở?', 'Open upright?', { size: 22, weight: 700, fill: RED })
    );
  }

  function figC2() {
    return svg(400, 238,
      D.rect(0, 0, 400, 238, '#f8fafc', null, 0, 14) +
      D.chestFreezer(32, 84, 138, 82, { coil: true, lid: true }) +
      D.chestFreezer(230, 84, 138, 82, { coil: true, lid: false }) +
      KL.svg.t(101, 34, 'Đêm có phủ', 'Covered night', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(299, 34, 'Đêm để hở', 'Open night', { size: 22, weight: 700, fill: ORANGE }) +
      KL.svg.t(200, 202, 'Thử cách nào công bằng?', 'Which test is fair?', { size: 22, weight: 800, fill: INK })
    );
  }

  function figP1() {
    return svg(400, 248,
      D.rect(0, 0, 400, 248, '#f8fafc', null, 0, 14) +
      D.rect(188, 168, 24, 16, WALL_DARK, INK, 1.5, 3) +
      D.path('M200,168 V56 M92,56 H308', INK, 3.5, ' stroke-linecap="round"') +
      D.path('M92,56 V84 M308,56 V84', SLATE, 2) +
      D.oval(92, 122, 42, 34, COLD_BG, BLUE) +
      D.oval(308, 122, 42, 34, WARM_BG, ORANGE) +
      KL.svg.t(92, 118, 'Lạnh', 'Cold', { size: 22, weight: 800, fill: BLUE }) +
      KL.svg.t(308, 118, 'Ấm', 'Warm', { size: 22, weight: 800, fill: ORANGE }) +
      KL.svg.t(200, 212, 'Cân nghiêng về bên nào?', 'Which way does it tip?', { size: 22, weight: 800, fill: INK })
    );
  }

  function figP2() {
    return svg(400, 248,
      D.rect(0, 0, 400, 248, WARM_BG, null, 0, 14) +
      D.oval(200, 22, 34, 9, '#fef08a', AMBER) +
      D.chestFreezer(82, 92, 236, 92, { coil: true }) +
      KL.svg.t(200, 56, 'Rút điện vẫn lạnh hoài?', 'Cold without power?', { size: 22, weight: 800, fill: RED }) +
      KL.svg.t(200, 212, 'Bạn Na nói đúng không?', 'Is Na right?', { size: 22, weight: 700, fill: INK })
    );
  }

  function figP3() {
    return svg(400, 248,
      D.rect(0, 0, 400, 248, WARM_BG, null, 0, 14) +
      D.chestFreezer(82, 84, 236, 100, { coil: true, coilBottom: true }) +
      KL.svg.t(200, 34, 'Dời dàn lạnh xuống đáy?', 'Move coil to bottom?', { size: 22, weight: 800, fill: BLUE }) +
      KL.svg.t(200, 212, 'Kem lớp trên ra sao?', 'What happens on top?', { size: 22, weight: 700, fill: INK })
    );
  }

  function figP4() {
    return svg(400, 236,
      D.rect(0, 0, 400, 236, '#f8fafc', null, 0, 14) +
      D.rect(14, 16, 178, 68, '#fff7ed', ORANGE, 2, 10, ' class="p4-tile"') +
      KL.svg.t(103, 44, '0,5 kWh/giờ', '0.5 kWh/h', { size: 22, weight: 800, fill: ORANGE }) +
      D.rect(208, 16, 178, 68, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
      KL.svg.t(297, 44, '0,3 kWh/giờ', '0.3 kWh/h', { size: 22, weight: 800, fill: BLUE }) +
      D.rect(14, 98, 178, 68, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
      KL.svg.t(103, 126, '10 giờ/đêm', '10 h/night', { size: 22, weight: 800, fill: GREEN }) +
      D.rect(208, 98, 178, 68, '#fefce8', AMBER, 2, 10, ' class="p4-tile"') +
      KL.svg.t(297, 126, '3 000 đ/kWh', '3,000/kWh', { size: 22, weight: 800, fill: AMBER }) +
      KL.svg.t(200, 200, 'Mỗi đêm bớt bao nhiêu?', 'Saved each night?', { size: 22, weight: 800, fill: INK })
    );
  }

  function figP5() {
    var s = D.rect(0, 0, 400, 120, '#f8fafc', null, 0, 14);
    for (var i = 0; i < 5; i++) {
      var bx = 18 + i * 76;
      s += D.rect(bx, 30, 56, 60, WHITE, BLUE, 2.2, 10) +
        KL.svg.t(bx + 28, 68, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: BLUE });
      if (i < 4) s += KL.svg.arrow(bx + 58, 60, bx + 74, 60, SLATE, 3);
    }
    return svg(400, 120, s);
  }

  function figP6() {
    var rows = [
      ['A', '−22', '14'],
      ['B', '−10', '7'],
      ['C', '−19', '8'],
      ['D', '−12', '13']
    ];
    var s = D.rect(0, 0, 400, 290, '#f8fafc', null, 0, 14) +
      D.rect(12, 10, 376, 56, '#e2e8f0', LINE, 1.5, 6) +
      KL.svg.t(58, 34, 'Tủ', 'Unit', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(186, 44, '°C', '°C', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(318, 34, 'kWh/ngày', 'kWh/day', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 72 + i * 40;
      s += D.rect(12, y, 376, 36, WHITE, '#cbd5e1', 1.2, 4) +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(186, y + 26, r[1], r[1], { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(318, y + 26, r[2], r[2], { size: 22, weight: 700, fill: INK });
    });
    s += KL.svg.t(200, 256, 'Chọn tủ nào đủ chuẩn?', 'Which freezer fits?', { size: 22, weight: 800, fill: INK });
    return svg(400, 290, s);
  }

  function figA1() {
    return svg(400, 248,
      D.rect(0, 0, 400, 248, WARM_BG, null, 0, 14) +
      D.chestFreezer(20, 88, 162, 92, { coil: true, redLine: true, overstack: true }) +
      D.chestFreezer(218, 88, 162, 92, { coil: true, redLine: true }) +
      KL.svg.t(101, 32, 'Lố vạch đỏ', 'Over red line', { size: 22, weight: 700, fill: RED }) +
      KL.svg.t(299, 32, 'Dưới vạch đỏ', 'Below line', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(200, 212, 'Sao hộp trên bị mềm?', 'Why is top tub soft?', { size: 22, weight: 800, fill: INK })
    );
  }

  function figA2() {
    return svg(400, 236,
      D.rect(0, 0, 400, 236, '#f8fafc', null, 0, 14) +
      D.rect(24, 88, 152, 76, COLD_BG, WALL_DARK, 3, 4) +
      D.rect(24, 84, 152, 8, '#f8fafc', null, 0, 0) +
      D.rect(248, 44, 104, 120, COLD_BG, WALL_DARK, 3, 4) +
      D.rect(248, 40, 104, 8, '#f8fafc', null, 0, 0) +
      KL.svg.t(100, 122, 'Miệng rộng', 'Wide top', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(300, 104, 'Hẹp', 'Narrow', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(200, 200, 'Thử cách nào chuẩn?', 'How to test fairly?', { size: 22, weight: 800, fill: INK })
    );
  }

  function figA3() {
    /* Never draw a child inside or climbing into a freezer: show closed chest freezer + warning sign only */
    return svg(400, 232,
      D.rect(0, 0, 400, 232, '#f8fafc', null, 0, 14) +
      D.chestFreezer(44, 72, 176, 92, { coil: false, tubs: false, lid: false }) +
      D.rect(42, 64, 180, 8, WALL, WALL_DARK, 1.8, 3) +
      '<polygon points="300,56 346,136 254,136" fill="#fef08a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      KL.svg.t(300, 124, '!', '!', { size: 32, weight: 800, fill: '#b45309' }) +
      KL.svg.t(200, 198, 'Trốn trong tủ được không?', 'Can a kid hide inside?', { size: 22, weight: 800, fill: INK })
    );
  }

  /* Summary keyPoint mini SVGs */
  function dots(x, y, n, col) {
    var o = '';
    for (var i = 0; i < n * n; i++) o += '<circle cx="' + (x + (i % n + 0.5) * 60 / n) + '" cy="' + (y + (Math.floor(i / n) + 0.5) * 60 / n) + '" r="4" fill="' + col + '"/>';
    return o;
  }
  function kpSvg(kind) {
    if (kind === 'coil') {
      return svg(200, 100, D.rect(0, 0, 200, 100, WARM_BG, null, 0, 10) +
        D.chestFreezer(36, 30, 128, 56, { coil: true, tubs: false }));
    }
    if (kind === 'dense') {
      return svg(200, 100, D.rect(0, 0, 200, 100, '#f8fafc', null, 0, 10) +
        D.rect(28, 20, 60, 60, '#dbeafe', BLUE, 2.5, 4) + dots(28, 20, 5, BLUE) +
        D.rect(112, 20, 60, 60, '#ffedd5', ORANGE, 2.5, 4) + dots(112, 20, 3, ORANGE));
    }
    if (kind === 'sink') {
      return svg(200, 100, D.rect(0, 0, 200, 100, WARM_BG, null, 0, 10) +
        D.chestFreezer(36, 30, 128, 56, { coil: true }) +
        KL.svg.arrow(100, 36, 100, 62, BLUE, 4));
    }
    if (kind === 'heat') {
      return svg(200, 100, D.rect(0, 0, 200, 100, WARM_BG, null, 0, 10) +
        D.chestFreezer(36, 36, 128, 52, { coil: true }) +
        KL.svg.arrow(100, 12, 100, 34, ORANGE, 4));
    }
    if (kind === 'cover') {
      return svg(200, 100, D.rect(0, 0, 200, 100, '#f0fdf4', null, 0, 10) +
        D.chestFreezer(36, 36, 128, 52, { coil: true, lid: true }));
    }
    return svg(200, 100, D.rect(0, 0, 200, 100, '#f8fafc', null, 0, 10) +
      D.chestFreezer(20, 36, 92, 50, { coil: false, tubs: false, lid: true }) +
      '<polygon points="156,30 184,82 128,82" fill="#fef08a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>' +
      KL.svg.t(156, 74, '!', '!', { size: 22, weight: 800, fill: '#b45309' }));
  }

  /* ---------- Register Lesson ---------- */
  KL.registerLesson({
    id: 'p8-open-freezer',
    version: 1,
    subject: 'physics',
    grade: 8,
    minutes: 30,
    title: q('Tủ kem siêu thị không nắp: sao kem không chảy?', 'No lid on the freezer: why is it still cold?'),
    summary: q(
      'Bài mở rộng về sự truyền nhiệt và khối lượng riêng: vì sao không khí lạnh nằm yên trong tủ kem nằm không nắp và khi nào tủ tốn điện hơn.',
      'Extension on heat transfer and density: why cold air sits inside a lidless chest freezer and what makes a freezer use more power.'
    ),
    terms: [
      q('đối lưu', 'convection'),
      q('dẫn nhiệt', 'conduction'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('khối lượng riêng', 'density'),
      q('dàn lạnh', 'cooling coil')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Thí nghiệm vật lý',
        verified: '2026-12-31',
        title: q('Khói nhang chỉ đường cho dòng khí', 'Incense smoke shows air convection (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=FPLsMt7rjSc'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'funsciencedemos',
        verified: '2026-12-31',
        title: q('Nóng nổi, lạnh chìm (tiếng Anh)', 'Heat rises, cold sinks'),
        url: 'https://www.youtube.com/watch?v=tR_Oc2Ky2vA'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đi siêu thị ngày nóng 27 °C, con thấy mấy tủ kem nằm mở toang không có nắp đậy, nhưng chạm tay vô hộp kem bên trong vẫn cứng ngắc ở −18 °C.',
          'In a warm 27 °C supermarket, wide chest freezers sit wide open with no lid, yet the ice-cream tubs inside stay rock-hard at −18 °C.'
        ),
        prompt: q(
          'Vì sao lớp không khí lạnh trong tủ kem nằm không bay lên trần nhà để rồi kem chảy ra ngay?',
          'Why does the cold air inside an open-top chest freezer stay put instead of rising to the ceiling?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Tủ kem nằm mở nắp trong phòng 27 °C với các hộp kem −18 °C bên trong.', 'Open-top chest freezer in a 27 °C room with −18 °C ice-cream tubs inside.')
        },
        options: [
          {
            text: q('Hộp kem đông cứng hút chặt toàn bộ không khí xung quanh xuống đáy tủ để không thoát ra ngoài được.', 'Frozen tubs pull all surrounding air tightly down to the floor so none of it can escape.'),
            correct: false
          },
          {
            text: q('Không khí lạnh co lại, nặng hơn không khí phòng nên chìm và nằm yên trong lòng tủ.', 'Cold air contracts and is denser than room air, so it sinks and sits inside the chest.'),
            correct: true
          },
          {
            text: q('Dòng điện chạy qua vách kim loại giữ chặt lớp không khí lạnh lại bên trong lòng tủ đông.', 'Electric current in the metal walls holds the layer of cold air locked inside the freezer.'),
            correct: false
          }
        ],
        answer: 1,
        reveal: q(
          'Khi lạnh đi, không khí co lại nên cùng thể tích sẽ nặng hơn không khí ấm bên ngoài. Vì nặng hơn, nó chìm xuống và nằm yên trong lòng tủ như nước trong chậu, ít bị trộn lên trần. Tuy vậy, nhiệt từ phòng vẫn lọt vô từng chút nên máy của tủ vẫn phải chạy.',
          'Cooling makes air contract, so the same volume weighs more than warm room air. Being denser, it sinks and stays pooled inside the chest like water in a tub, mixing very little upward. Heat still creeps in bit by bit, so the freezer unit must keep running.'
        )
      },
      explore: {
        intro: q(
          'Thử hai trò nhỏ bên dưới. Trò thứ nhất dùng một tủ kem nằm giả sử để con đoán thay đổi nhiệt độ; trò thứ hai đọc sáu dấu hiệu thật quanh tủ đông. Đoán trước rồi mới thấy kết quả.',
          'Try two quick games below. Game 1 uses a supposed open chest freezer to predict temperature changes; Game 2 reads six real freezer clues. Guess first to see the result.'
        ),
        widget: 'p8-open-freezer/lab',
        tasks: [
          {
            id: 'p8tk-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Hộp kem trên cùng ấm lên hay lạnh thêm?".', 'Get 4 cases right on the first try in "Does the top ice-cream tub get warmer or colder?".')
          },
          {
            id: 'p8tk-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".', 'Get 4 cases right on the first try in "What does this clue say?".')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao không khí lạnh nằm yên trong tủ nằm?', 'Why does cold air stay in a chest freezer?'),
            items: [
              { svg: kpSvg('coil'), alt: q('Dàn lạnh làm lạnh khí trong tủ.', 'Coil chills air inside the chest.'), text: q('Dàn lạnh lấy nhiệt làm không khí trong tủ lạnh đi.', 'The cooling coil removes heat and chills air in the chest.') },
              { svg: kpSvg('dense'), alt: q('Hai hộp cùng cỡ: hộp khí lạnh nhiều hạt hơn hộp khí ấm.', 'Two equal boxes: the cold-air box holds more particles than the warm-air box.'), text: q('Không khí lạnh co lại nên khối lượng riêng lớn hơn khí phòng.', 'Cold air contracts, so its density is greater than room air.') },
              { svg: kpSvg('sink'), alt: q('Khí nặng chìm xuống lòng tủ.', 'Denser air sinks inside the chest.'), text: q('Khí nặng hơn chìm xuống và nằm gọn trong lòng tủ có vách bao quanh.', 'Denser air sinks and pools inside the walled chest.') },
              { svg: kpSvg('heat'), alt: q('Khí phòng ấm nổi phía trên.', 'Warm room air stays above.'), text: q('Không khí phòng ấm hơn, nhẹ hơn nổi phía trên nên ít tự trộn xuống.', 'Warmer, lighter room air floats above and mixes down slowly.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: hơi lạnh bay lên như khói bếp', 'Myth 1: cold air rises like cooking smoke'),
            text: q(
              'Không phải. Khói bếp nóng nên nhẹ và bay lên, còn không khí lạnh nặng hơn không khí phòng nên luôn chìm xuống dưới.',
              'Not so. Cooking smoke is hot and light so it rises, whereas cold air is denser than room air and sinks downward.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: "cái lạnh" từ kem chảy ra ngoài', 'Myth 2: "cold" leaks out of ice cream'),
            text: q(
              'Không có dòng lạnh chảy ra. Nhiệt luôn truyền từ nơi nóng hơn sang nơi lạnh hơn, tức là nhiệt từ phòng đi vô hộp kem.',
              'Cold does not flow out. Heat always moves from warmer to cooler places, so heat flows from the room into the ice cream.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p8tk-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử tủ nằm mở nắp và tủ đứng mở cửa có cùng thể tích, cùng −18 °C, cùng mở một phút. Tủ đứng ấm lên nhiều hơn hẳn vì sao?',
                'Suppose an open-top chest freezer and an open-door upright freezer share the same volume and −18 °C for a minute. Why does the upright one warm far more?'
              ),
              figure: {
                svg: figC1(),
                alt: q('So sánh tủ nằm hở phía trên và tủ đứng mở cửa phía trước.', 'Comparing an open-top chest freezer with an open-front upright freezer.')
              },
              options: [
                {
                  text: q('Vách ngoài tủ đứng mỏng hơn nên không giữ nổi nhiệt độ lạnh bên trong hộp kem.', 'An upright freezer has thinner walls that cannot hold cold inside the tubs.'),
                  correct: false,
                  feedback: q('Mở cửa có một phút thì vách mỏng hay dày có kịp làm khác nhiều không? Hai cái cửa khác nhau chỗ nào?', 'In just one minute, can wall thickness matter much? How do the two openings differ?')
                },
                {
                  text: q('Hộp kem đặt trên kệ tủ đứng nhận nhiều ánh sáng trần hơn hộp kem xếp chồng dưới đáy.', 'Tubs on upright shelves receive much more ceiling light than tubs stacked at the bottom.'),
                  correct: false,
                  feedback: q('Đèn trần chiếu suốt cả ngày. Vì sao lúc mở cửa tủ mới ấm lên nhanh?', 'The ceiling lights shine all day. Why does the freezer warm quickly only when it is opened?')
                },
                {
                  text: q('Cửa tủ đứng hở tận đáy nên khí lạnh nặng tuôn ra dưới, khí ấm tràn vô trên.', 'Its front opens to the bottom, so cold air spills out and warm air rushes in.'),
                  correct: true,
                  feedback: q('Cửa mở dọc tạo dòng đối lưu mạnh: khí lạnh đổ ra sát sàn còn khí ấm tràn vô phía trên.', 'The vertical opening creates strong convection: cold air pours out low while warm air flows in high.')
                },
                {
                  text: q('Máy làm lạnh của tủ đứng luôn tự tắt ngay lập tức mỗi khi cánh cửa vừa mở ra.', 'An upright freezer’s motor always switches off the instant its door is opened.'),
                  correct: false,
                  feedback: q('Dù máy có tắt một phút, thứ gì đang đổi chỗ qua cánh cửa mở?', 'Even if the motor stopped for a minute, what is trading places through the open door?')
                }
              ],
              answer: 2,
              explain: q(
                'Không khí lạnh nặng hơn khí phòng nên đổ ra ngoài qua phần đáy cửa tủ đứng đang mở, còn khí ấm tràn vô phía trên để thế chỗ. Ở tủ nằm, bốn vách kín giữ lớp khí lạnh nằm lại trong lòng tủ.',
                'Dense cold air spills out through the lower part of an open upright door while warm room air rushes in at the top. A chest freezer’s four walls keep the cold air pooled inside.'
              )
            }
          },
          {
            type: 'figure',
            caption: q(
              'Theo số đo tổng hợp (ASHRAE, Carbon Trust): khí phòng tràn vô chiếm khoảng 80% tải lạnh của tủ mát đứng hở, còn ở tủ đông nằm hở là chừng 24% (bức xạ khoảng 43%); phủ tủ ban đêm giảm 10–20% điện.',
              'Store measurements (ASHRAE, Carbon Trust): room-air infiltration is ~80% of cooling load in open upright coolers, versus ~24% in open chest freezers (radiation ~43%); night covers cut electricity 10–20%.'
            ),
            svg: figRealNum(),
            alt: q('Hai khung số đo thực tế: tủ đứng hở 80%, tủ nằm 24%; phủ đêm giảm 10 đến 20% điện.', 'Two real-data boxes: upright ~80%, chest ~24%; night cover saves 10–20%.')
          },
          {
            type: 'check',
            question: {
              id: 'p8tk-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử chủ tiệm muốn biết tấm phủ ban đêm có giúp chính tủ kem của mình bớt tốn điện không. Cách thử nào cho kết quả đáng tin nhất?',
                'Suppose a shop owner wants to test if a night cover saves power on their own freezer. Which test is most reliable?'
              ),
              figure: {
                svg: figC2(),
                alt: q('Hai tủ kem nằm: một tủ có tấm phủ ban đêm và một tủ để hở.', 'Two chest freezers: one with a night cover and one left open.')
              },
              options: [
                {
                  text: q('Dùng cùng một tủ, phủ và mở xen kẽ từng đêm hai tuần, giữ hàng và nhiệt phòng, ghi số điện.', 'Alternate covered and open nights on one freezer for two weeks at steady stock and room temp, logging kWh.'),
                  correct: true,
                  feedback: q('Giữ nguyên tủ, lượng hàng và thử xen kẽ nhiều đêm giúp loại bớt sai khác do thời tiết từng ngày.', 'Keeping the same cabinet and alternating nights over two weeks cancels out day-to-day weather shifts.')
                },
                {
                  text: q('So tiền điện tháng này có phủ với tiền điện tháng trước lúc chưa phủ của cả cửa hàng.', 'Compare this month’s whole-shop electricity bill with last month’s bill before using the cover.'),
                  correct: false,
                  feedback: q('Trong tiền điện cả tiệm còn những thứ gì khác ngoài cái tủ kem?', 'What else besides the freezer is counted in the whole shop bill?')
                },
                {
                  text: q('Phủ tủ kem lớn gần cửa ra vào rồi so số điện với tủ kem nhỏ đặt trong góc mát.', 'Cover a large freezer near the door and compare its kWh with a small freezer in a cool corner.'),
                  correct: false,
                  feedback: q('Hai tủ khác cỡ, khác chỗ đặt. Nếu không phủ thì chúng có tốn điện bằng nhau không?', 'The freezers differ in size and spot. Without a cover, would they use equal power?')
                },
                {
                  text: q('Phủ thử đúng một đêm trời mưa mát rồi so với một đêm nắng nóng ngay tuần trước đó.', 'Try the cover on one cool rainy night and compare it against one hot night from the week before.'),
                  correct: false,
                  feedback: q('Một đêm mát, một đêm nóng: con biết chắc bớt điện là do tấm phủ không?', 'One cool night, one hot night: can you be sure the cover saved the power?')
                }
              ],
              answer: 0,
              explain: q(
                'Thử trên cùng một tủ, xen kẽ đêm phủ và đêm mở trong hai tuần khi lượng hàng và nhiệt phòng tương đương giúp thấy rõ riêng tác dụng của tấm phủ. Đo số điện trực tiếp của tủ chính xác hơn nhìn hoá đơn chung.',
                'Testing on the same freezer by alternating covered and open nights for two weeks under similar load and room temperature isolates the cover’s effect. Logging the freezer’s own kWh beats reading a whole-shop bill.'
              )
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn quanh tủ đông', 'Freezer safety'),
            text: q(
              'Không trèo vô tủ hay chơi trốn tìm gần tủ có nắp. Tay ướt không sờ vách kim loại trong tủ đông; không tự rút hay cắm điện tủ.',
              'Never climb into a freezer or play hide-and-seek near lidded chests. Keep wet hands off cold metal walls; never plug or unplug it yourself.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8tk-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Giả sử hứng đầy hai bịch nilon mỏng giống hệt nhau, cùng thể tích: một bịch khí tủ đông, một bịch khí phòng, rồi treo hai đầu cân rất nhạy. Cân nghiêng ra sao?',
              'Suppose two identical thin plastic bags of equal volume hold freezer air and room air on a very sensitive balance. Which way does it tip?'
            ),
            figure: {
              svg: figP1(),
              alt: q('Cân thăng bằng treo hai bịch nilon cùng thể tích: bịch khí lạnh bên trái và bịch khí ấm bên phải.', 'Balance scale holding two equal-volume bags: cold air on the left and warm air on the right.')
            },
            options: [
              {
                text: q('Cân giữ thăng bằng vì cả hai bịch đều chứa không khí và có cùng thể tích.', 'The scale stays level because both bags hold air and have the exact same volume.'),
                correct: false,
                feedback: q('Cùng một thể tích, sắt và gỗ có nặng bằng nhau không? Vậy khí lạnh với khí ấm thì sao?', 'Do iron and wood of equal volume weigh the same? What about cold and warm air?')
              },
              {
                text: q('Nghiêng về bịch khí lạnh vì cùng thể tích mà khối lượng riêng lớn hơn nên nặng hơn.', 'It tips toward the cold bag: at equal volume its density is higher, so it weighs more.'),
                correct: true,
                feedback: q('Khí lạnh co lại có nhiều hạt không khí hơn trong cùng một thể tích nên khối lượng riêng và khối lượng đều lớn hơn.', 'Cold air contracts and packs more air particles into the same volume, giving higher density and greater mass.')
              },
              {
                text: q('Nghiêng về bịch khí phòng vì không khí ấm nở ra nên tạo sức nặng đè xuống lớn hơn.', 'It tips toward the room-air bag because warm air expands and pushes downward with more weight.'),
                correct: false,
                feedback: q('Khí nở ra thì trong một bịch cùng cỡ còn lại nhiều khí hơn hay ít khí hơn?', 'When air expands, does a bag of the same size hold more air or less?')
              },
              {
                text: q('Nghiêng qua lại liên tục vì không khí bên trong bịch luôn nhẹ hơn không khí bên ngoài.', 'It rocks back and forth because air trapped inside a bag is always lighter than outside air.'),
                correct: false,
                feedback: q('Hai bịch giống nhau, chỉ khác khí bên trong. Con so khối lượng riêng của hai loại khí ấy chưa?', 'The bags match; only the air inside differs. Have you compared the two densities?')
              }
            ],
            answer: 1,
            explain: q(
              'Ở cùng thể tích, không khí lạnh có khối lượng riêng lớn hơn không khí ấm nên khối lượng lớn hơn, kéo cân nghiêng về phía bịch lạnh. Đó cũng là lý do khí lạnh chìm xuống đáy tủ kem.',
              'At equal volume, cold air has a greater density than warm air, so it has more mass and tips the balance toward the cold bag. That same density difference keeps cold air sunk inside a chest freezer.'
            )
          },
          {
            id: 'p8tk-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Na nói: "Hơi lạnh nằm yên trong tủ nằm nên không có nhiệt nào vô được; rút điện ra kem vẫn lạnh hoài." Nhận xét nào chỉ đúng chỗ sai của Na?',
              'Na says: "Cold air stays put in a chest freezer so no heat can enter; unplug it and ice cream stays frozen." Which spots Na’s error?'
            ),
            figure: {
              svg: figP2(),
              alt: q('Tủ kem nằm dưới đèn trần kèm câu hỏi về nhận xét của bạn Na.', 'Open chest freezer under a ceiling lamp with a question about Na’s claim.')
            },
            options: [
              {
                text: q('Na đúng một phần vì chỉ khi có gió quạt thổi mạnh mới có nhiệt lọt được vô tủ.', 'Na is partly right because heat only enters the freezer when a strong fan blows across it.'),
                correct: false,
                feedback: q('Li nước đá để trong phòng lặng gió có tan không? Nhiệt vô li bằng đường nào?', 'Does iced water melt in a room with no wind? How does heat get into the glass?')
              },
              {
                text: q('Na sai vì lớp không khí lạnh trong tủ luôn tự bay thẳng lên trần ngay khi rút điện.', 'Na is wrong because cold air in the chest automatically floats straight up once unplugged.'),
                correct: false,
                feedback: q('Con nhớ lại: khí lạnh nặng hơn hay nhẹ hơn khí phòng? Vậy nó tự bay lên được không?', 'Remember: is cold air denser or lighter than room air? Could it float up by itself?')
              },
              {
                text: q('Na sai vì các hộp kem tự sinh nhiệt bên trong nên cần cắm điện để hút nhiệt đó ra.', 'Na is wrong because ice-cream tubs generate heat inside and need power to pull it out.'),
                correct: false,
                feedback: q('Kem ở −18 °C, phòng ở 27 °C. Nhiệt đi từ bên nào sang bên nào?', 'Ice cream is at −18 °C and the room at 27 °C. Which way does heat go?')
              },
              {
                text: q('Na sai: nhiệt vẫn vô bằng bức xạ và dẫn nhiệt qua vách, miệng tủ nên máy phải chạy.', 'Wrong: heat still enters by radiation from lights and conduction through walls and rim, so it must run.'),
                correct: true,
                feedback: q('Dù đối lưu giảm mạnh, bức xạ nhiệt và dẫn nhiệt vẫn liên tục đưa nhiệt vô tủ nên máy phải bơm nhiệt ấy ra.', 'Even with weak convection, thermal radiation and conduction keep bringing heat in, so the unit must remove it.')
              }
            ],
            answer: 3,
            explain: q(
              'Không khí lạnh nằm yên chỉ làm giảm đối lưu chứ không chặn hết truyền nhiệt. Nhiệt vẫn vô tủ bằng bức xạ từ trần, đèn và bằng dẫn nhiệt qua vách, miệng tủ, nên rút điện thì kem sẽ tan dần.',
              'Still cold air only cuts convection; it cannot stop all heat transfer. Heat still enters by radiation from the ceiling and lights and by conduction through the walls and opening, so unplugging lets the ice cream melt.'
            )
          },
          {
            id: 'p8tk-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử có người dời dàn lạnh của tủ kem nằm từ sát miệng tủ xuống tận đáy tủ. Chuyện gì dễ xảy ra với các hộp kem lớp trên?',
              'Suppose someone moves a chest freezer’s cooling coil from near the top rim down to the very bottom. What is likely to happen to the top tubs?'
            ),
            figure: {
              svg: figP3(),
              alt: q('Tủ kem nằm có đường gấp khúc dàn lạnh màu xanh đậm đặt sát đáy tủ.', 'Chest freezer with the dark blue zigzag cooling coil placed along the very bottom.')
            },
            options: [
              {
                text: q('Khí lạnh nặng nằm lại dưới đáy, không có dòng đối lưu đưa lên nên kem lớp trên dễ mềm.', 'Dense cold air stays pooled at the bottom with no convection rising, so top tubs easily soften.'),
                correct: true,
                feedback: q('Đặt dàn lạnh trên cao mới tạo được dòng đối lưu đưa khí lạnh chìm đều xuống toàn bộ các lớp kem.', 'Placing the coil high up creates convection that sinks cold air evenly over every layer of tubs.')
              },
              {
                text: q('Khí lạnh dưới đáy được đẩy ngược lên mạnh hơn làm kem lớp trên cứng hơn hẳn lớp dưới.', 'Cold air at the bottom is pushed upward harder, making the top tubs much harder than bottom ones.'),
                correct: false,
                feedback: q('Khí lạnh ở sẵn dưới đáy rồi. Có gì đẩy nó đi ngược lên không?', 'The cold air already sits at the bottom. Is there anything to push it up?')
              },
              {
                text: q('Tủ tiết kiệm điện hơn vì dàn lạnh nằm xa không khí phòng nên không cần làm lạnh nữa.', 'The freezer saves electricity because the coil sits far from room air and stops cooling.'),
                correct: false,
                feedback: q('Kem lớp trên có còn được làm lạnh không? Nếu mềm thì gọi là tiết kiệm được không?', 'Are the top tubs still being cooled? If they soften, is that really a saving?')
              },
              {
                text: q('Các hộp kem lớp trên và lớp dưới đều giữ nguyên −18 °C vì toàn bộ tủ cùng có vách xốp.', 'Both top and bottom tubs stay at −18 °C because the whole cabinet shares foam walls.'),
                correct: false,
                feedback: q('Vách xốp nằm ở hai bên và dưới đáy. Còn miệng tủ ở phía trên thì sao?', 'Foam covers the sides and the bottom. What about the open top?')
              }
            ],
            answer: 0,
            explain: q(
              'Không khí lạnh nặng hơn nên chìm xuống; đặt dàn lạnh dưới đáy khiến khí lạnh nằm lì ở đáy và không tạo dòng đối lưu đi lên. Vì vậy dàn lạnh cần đặt gần miệng tủ để khí lạnh chìm qua mọi lớp kem.',
              'Dense cold air sinks, so a bottom-mounted coil traps cold air at the floor with no upward convection. Mounting the coil near the top lets cold air sink evenly across all tubs.'
            )
          },
          {
            id: 'p8tk-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử tủ kem để hở tốn 0,5 kWh/giờ, đậy lại tốn 0,3 kWh/giờ. Mỗi đêm đậy 10 giờ, giá điện 3 000 đồng/kWh. Mỗi đêm bớt bao nhiêu đồng?',
              'Suppose an open freezer uses 0.5 kWh/hour and a covered one uses 0.3 kWh/hour. Covered 10 hours a night at 3,000 VND/kWh, how many VND are saved per night?'
            ),
            figure: {
              svg: figP4(),
              alt: q('Bốn ô số liệu: 0,5 kWh/giờ, 0,3 kWh/giờ, 10 giờ/đêm, 3 000 đồng/kWh.', 'Four data tiles: 0.5 kWh/h, 0.3 kWh/h, 10 h/night, 3,000 VND/kWh.')
            },
            answer: 6000,
            tolerance: 0,
            unit: q('đồng', 'VND'),
            hint: q('Đậy lại rồi tủ vẫn tốn điện. Vậy mỗi giờ hai cách khác nhau bao nhiêu?', 'A covered freezer still uses power. So how much do the two ways differ each hour?'),
            wrongFeedback: q('Con thử hỏi: số tiền con vừa tính là tiền phải trả hay tiền bớt được, và cho mấy giờ?', 'Ask yourself: is your amount a cost or a saving, and for how many hours?'),
            commonErrors: [
              {
                value: 9000,
                feedback: q('9 000 đồng là tiền điện lúc đậy. Đề hỏi tiền phải trả hay tiền bớt được?', '9,000 VND is the cost when covered. Does the question ask for the cost or the saving?')
              },
              {
                value: 14400,
                feedback: q('Tấm phủ có được đậy suốt cả ngày đêm không?', 'Is the cover on for the whole day and night?')
              },
              {
                value: 15000,
                feedback: q('15 000 đồng là tiền điện lúc để hở. Khi đậy lại thì có hết tốn điện luôn không?', '15,000 VND is the cost when open. Does covering it cut the cost to zero?')
              }
            ],
            explain: q(
              'Mỗi giờ đậy bớt 0,5 − 0,3 = 0,2 kWh. Trong 10 giờ ban đêm bớt 0,2 × 10 = 2 kWh, ứng với 2 × 3 000 = 6 000 đồng.',
              'Each covered hour saves 0.5 − 0.3 = 0.2 kWh. Over 10 night hours that saves 0.2 × 10 = 2 kWh, or 2 × 3,000 = 6,000 VND.'
            )
          },
          {
            id: 'p8tk-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Xếp 5 bước tạo dòng đối lưu bên trong tủ kem nằm theo đúng thứ tự xảy ra.',
              'Put these 5 steps of the convection loop inside a chest freezer in order.'
            ),
            figure: {
              svg: figP5(),
              alt: q('Năm ô đánh số 1 đến 5 nối bằng mũi tên để xếp thứ tự dòng đối lưu.', 'Five boxes numbered 1 to 5 linked by arrows for ordering convection.')
            },
            items: [
              { text: q('Không khí gần dàn lạnh mất bớt nhiệt.', 'Air near the cooling coil loses heat.') },
              { text: q('Không khí đó co lại và nặng hơn.', 'That air contracts and becomes denser.') },
              { text: q('Không khí lạnh chìm xuống quanh các hộp kem.', 'Cold air sinks down around the ice-cream tubs.') },
              { text: q('Không khí nhận nhiệt từ tủ và ấm lên một chút.', 'The air picks up heat and warms slightly.') },
              { text: q('Không khí nặng hơn đẩy luồng ấm lên lại dàn lạnh.', 'Denser air pushes the warmer air back up to the coil.') }
            ],
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Không khí gần dàn lạnh mất nhiệt nên co lại, nặng hơn và chìm xuống ôm các hộp kem; khi nhận thêm nhiệt và nhẹ bớt, nó bị lớp khí nặng hơn đẩy trở lên dàn lạnh để tiếp tục vòng mới.',
              'Air near the coil cools, contracts, gets denser and sinks around the tubs; after warming slightly it is pushed back up by heavier air to cool again.'
            )
          },
          {
            id: 'p8tk-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử bảng so bốn tủ kem nằm (nhiệt độ −10 tới −22 °C, điện 7 tới 14 kWh/ngày). Chọn tủ nào đạt từ −18 °C trở xuống và không quá 9 kWh/ngày?',
              'Suppose a table compares four chest freezers (−10 to −22 °C, 7 to 14 kWh/day). Which meets −18 °C or colder and at most 9 kWh/day?'
            ),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn tủ A, B, C, D với nhiệt độ và điện tiêu thụ mỗi ngày.', 'Table of four freezers A, B, C, D with temperature and daily kWh.')
            },
            options: [
              {
                text: q('Tủ A, vì nhiệt độ −22 °C là lạnh sâu nhất trong cả bốn tủ.', 'Freezer A, because −22 °C is the coldest temperature of all four units.'),
                correct: false,
                feedback: q('Tủ A đủ lạnh, còn 14 kWh/ngày thì có nằm trong mức 9 kWh/ngày không?', 'Freezer A is cold enough, but does 14 kWh/day fit within the 9 kWh/day limit?')
              },
              {
                text: q('Tủ B, vì tiêu thụ chỉ 7 kWh/ngày là ít điện nhất trong bảng.', 'Freezer B, because 7 kWh/day is the lowest power use in the table.'),
                correct: false,
                feedback: q('Tủ B ít tốn điện, còn −10 °C thì đã lạnh tới mức −18 °C chưa?', 'Freezer B uses little power, but is −10 °C as cold as −18 °C?')
              },
              {
                text: q('Tủ C, vì đạt −19 °C (đủ lạnh) và chỉ tốn 8 kWh/ngày (không quá 9 kWh).', 'Freezer C, as −19 °C is cold enough and 8 kWh/day is under 9 kWh.'),
                correct: true,
                feedback: q('Tủ C là lựa chọn duy nhất vừa đủ lạnh từ −18 °C trở xuống vừa không quá 9 kWh/ngày.', 'Freezer C is the only unit that meets both the −18 °C target and the 9 kWh/day cap.')
              },
              {
                text: q('Tủ D, vì nhiệt độ −12 °C và mức điện 13 kWh/ngày đều nằm ở mức giữa.', 'Freezer D, because both −12 °C and 13 kWh/day sit near the middle.'),
                correct: false,
                feedback: q('Con so −12 °C với −18 °C, rồi 13 với 9 kWh/ngày: tủ D đạt được mức nào?', 'Compare −12 °C with −18 °C, then 13 with 9 kWh/day: which limit does freezer D meet?')
              }
            ],
            answer: 2,
            explain: q(
              'Kiểm từng dòng theo cả hai điều kiện: tủ A quá tốn điện (14 kWh), tủ B và D quá ấm (−10 °C và −12 °C). Chỉ có tủ C (−19 °C và 8 kWh/ngày) đạt cả hai chuẩn.',
              'Check each row against both limits: A uses too much power (14 kWh), while B and D are too warm (−10 °C and −12 °C). Only C (−19 °C and 8 kWh/day) meets both.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng kiến thức về không khí lạnh chìm dưới đáy vào ba tình huống giả sử tại tiệm kem và ở nhà.',
          'Apply how dense cold air pools inside a chest to three supposed shop and home situations.'
        ),
        questions: [
          {
            id: 'p8tk-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử hai tủ nằm cùng loại ở cùng tiệm: tủ trái xếp kem lố vạch đỏ sát miệng nên hộp trên mềm nhũn, tủ phải xếp dưới vạch vẫn cứng. Giải thích và kiểm cách nào?',
              'Suppose two identical chest freezers sit in one shop: the left one stacked past the red line has soft top tubs, while the right one below it stays hard. Which explains and tests why?'
            ),
            figure: {
              svg: figA1(),
              alt: q('Hai tủ kem nằm: tủ trái xếp lố vạch đỏ, tủ phải xếp thấp hơn vạch đỏ.', 'Two chest freezers: left stacked above the red line, right stacked below it.')
            },
            options: [
              {
                text: q('Tủ trái bị yếu máy; vặn mức lạnh cao hết cỡ rồi hôm sau sờ tay kiểm hộp trên cùng.', 'The left unit’s motor is weak; turn its dial to max and feel the top tub tomorrow.'),
                correct: false,
                feedback: q('Vặn mức lạnh rồi hộp cứng lại thì con biết được gì về chỗ xếp hộp không?', 'If the tub hardens after you turn the dial, does that tell you anything about where it sat?')
              },
              {
                text: q('Hộp trên nhận quá nhiều ánh sáng; tắt hết đèn phía trên tủ trái rồi coi kem có cứng không.', 'The top tub gets too much light; turn off lamps above the left freezer to see if it hardens.'),
                correct: false,
                feedback: q('Tủ phải cũng nằm dưới đèn ấy mà kem vẫn cứng. Vậy hai tủ khác nhau chỗ nào?', 'The right freezer sits under the same lights, yet its tubs are hard. So what differs?')
              },
              {
                text: q('Tủ trái chứa nhiều hộp quá nên kem tự làm ấm nhau; đổi toàn bộ sang hộp kem loại khác.', 'Too many tubs warm each other up; swap every tub in the left freezer for another brand.'),
                correct: false,
                feedback: q('Hộp kem đang −18 °C có làm ấm hộp bên cạnh cũng −18 °C được không?', 'Can a tub at −18 °C warm up its neighbor that is also at −18 °C?')
              },
              {
                text: q('Hộp trên nhô khỏi lớp khí lạnh; xếp dưới vạch đỏ, giữ mức chỉnh, hôm sau đo nhiệt hai tủ.', 'Top tubs stick out of cold air; stack below the line, keep settings, and check both top tubs next day.'),
                correct: true,
                feedback: q('Hạ hàng dưới vạch đỏ và giữ nguyên mức chỉnh lạnh giúp kiểm chứng đúng vai trò của lớp không khí lạnh.', 'Lowering the stack below the red line while holding settings constant directly tests the cold-air boundary.')
              }
            ],
            answer: 3,
            explain: q(
              'Vạch đỏ đánh dấu đỉnh lớp không khí lạnh giữ được trong lòng tủ. Xếp lố vạch làm hộp trên cùng nằm trong không khí phòng ấm nên mềm; hạ hàng xuống dưới vạch và đo lại ở cùng mức chỉnh sẽ kiểm chứng rõ.',
              'The red line marks the top of the cold-air pool. Tubs stacked past it sit in warm room air and soften; lowering them below the line at the same dial setting directly confirms the cause.'
            )
          },
          {
            id: 'p8tk-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử con muốn thử hộp miệng rộng hay hộp miệng hẹp giữ đá lạnh lâu hơn khi để hở. Thiết kế thí nghiệm nào công bằng nhất?',
              'Suppose you want to test whether a wide-mouth or narrow-mouth open box keeps ice frozen longer. Which setup is fairest?'
            ),
            figure: {
              svg: figA2(),
              alt: q('Hai hộp để hở: hộp miệng rộng thấp bên trái và hộp miệng hẹp cao bên phải.', 'Two open boxes: wide-mouth low box on the left and narrow-mouth tall box on the right.')
            },
            options: [
              {
                text: q('Dùng hộp xốp miệng rộng và hộp nhựa miệng hẹp, bỏ mỗi hộp vài viên đá rồi coi bên nào tan trước.', 'Use a wide foam box and a narrow plastic box, add a few ice cubes each, and see which melts first.'),
                correct: false,
                feedback: q('Hai hộp khác cả chất liệu lẫn miệng hộp. Bên này tan trước thì con biết là do cái nào?', 'The boxes differ in both material and opening. If one melts first, which caused it?')
              },
              {
                text: q('Hai hộp cùng chất, bề dày, thể tích, đá, đặt cùng chỗ, cân nước tan sau 30 phút, lặp 3 lần.', 'Same material, wall, volume and ice in one spot; weigh meltwater after 30 minutes, 3 trials.'),
                correct: true,
                feedback: q('Giữ nguyên mọi yếu tố khác, chỉ đổi độ rộng miệng và lặp 3 lần cho kết quả đo đáng tin cậy.', 'Holding every other factor equal, changing only mouth width and repeating 3 times gives reliable data.')
              },
              {
                text: q('Đặt hộp miệng rộng ngoài sân nắng và hộp miệng hẹp trong phòng mát rồi cân nước tan sau 30 phút.', 'Place the wide box in the sunny yard and the narrow box in a cool room, then weigh meltwater after 30 minutes.'),
                correct: false,
                feedback: q('Một hộp ngoài nắng, một hộp trong mát: con đang so miệng hộp hay so chỗ đặt?', 'One box in the sun, one in the shade: are you comparing openings or places?')
              },
              {
                text: q('Cho hộp miệng rộng 500 g đá và hộp miệng hẹp 200 g đá, đặt cạnh nhau rồi đếm thời gian tan hết.', 'Put 500 g of ice in the wide box and 200 g in the narrow one side by side, timing total melt.'),
                correct: false,
                feedback: q('500 g với 200 g đá: nếu hai miệng hộp bằng nhau thì có tan hết cùng lúc không?', '500 g against 200 g of ice: with equal openings, would they finish melting together?')
              }
            ],
            answer: 1,
            explain: q(
              'Muốn so riêng ảnh hưởng của miệng rộng hay hẹp, phải giữ giống nhau chất liệu, bề dày vách, thể tích, khối lượng đá và vị trí đặt. Cân lượng nước tan sau 30 phút và lặp 3 lần giúp giảm sai số.',
              'To isolate mouth width, keep material, wall thickness, volume, ice mass and location identical. Weighing meltwater after 30 minutes across 3 trials reduces random error.'
            )
          },
          {
            id: 'p8tk-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Em nhỏ đòi leo vô tủ đông nằm rồi kéo nắp chơi trốn tìm. Con phải làm gì và giải thích ngắn vì sao?',
              'A young child wants to climb into a chest freezer and pull the lid shut for hide-and-seek. What should you do and why?'
            ),
            figure: {
              svg: figA3(),
              alt: q('Tủ đông nằm đóng nắp bên cạnh biển tam giác cảnh báo nguy hiểm.', 'Closed chest freezer next to a yellow warning triangle.')
            },
            points: [
              q('Ngăn em lại ngay, kéo em ra xa tủ và báo cho người lớn biết.', 'Stop the child at once, lead them away and tell an adult.'),
              q('Đóng nắp tủ lại sẽ rất nhanh thiếu không khí để thở, nguy hiểm tính mạng.', 'Closing the lid traps the child without air to breathe, which is life-threatening.'),
              q('Bên trong tủ lạnh tới −18 °C dễ làm đau và cóng da nếu chạm vách.', 'Inside temperatures around −18 °C can hurt and cause frostbite on skin.')
            ],
            model: q(
              'Tuyệt đối không cho em leo vô: kéo em ra xa tủ và báo ngay cho người lớn. Nếu nắp đóng sập lại, bên trong kín mít sẽ thiếu không khí để thở rất nguy hiểm, lại lạnh khoảng −18 °C dễ làm đau và cóng da.',
              'Never let the child climb in: pull them away and tell an adult immediately. If the lid shuts, the sealed box lacks air to breathe, which is life-threatening, and −18 °C cold can hurt and freeze skin.'
            ),
            explain: q(
              'Tủ đông có nắp kín khi đóng sập dễ kẹt từ bên trong làm thiếu không khí thở và gây cóng lạnh nặng, nên tuyệt đối không chơi gần hay trèo vào tủ.',
              'A lidded chest freezer can trap someone inside with no fresh air and severe cold, so never play near or climb into one.'
            )
          }
        ],
        mission: q(
          'Nhờ người lớn mở cửa tủ lạnh nhà mình khoảng nửa phút. Cầm dải giấy lụa mỏng đưa sát mép dưới rồi sát mép trên cửa coi giấy bay ra hay bay vô, xong đóng cửa lại ngay. Vẽ hai mũi tên và viết 2 câu nối với tủ kem nằm.',
          'Ask an adult to open your home fridge door for half a minute. Hold a thin strip of tissue near the bottom edge and then the top edge to see which way it blows, then shut the door. Draw two arrows and write 2 sentences linking it to a chest freezer.'
        )
      },
      review: {
        cards: [
          {
            id: 'p8tk-r1',
            front: q('Vì sao không khí lạnh không bay lên khỏi tủ kem nằm hở?', 'Why does cold air not rise out of an open chest freezer?'),
            back: q('Không khí lạnh co lại, có khối lượng riêng lớn hơn khí phòng nên chìm và nằm yên trong lòng tủ.', 'Cold air contracts and is denser than room air, so it sinks and pools inside the chest.')
          },
          {
            id: 'p8tk-r2',
            front: q('Vì sao tủ đứng mở cửa ấm lên nhanh hơn hẳn tủ nằm mở nắp?', 'Why does an open upright freezer warm far faster than an open chest freezer?'),
            back: q('Cửa tủ đứng hở tận đáy nên khí lạnh nặng tuôn ra phía dưới, khí ấm tràn vô thế chỗ phía trên.', 'Its door opens to the bottom, letting dense cold air spill out low while warm air rushes in high.')
          },
          {
            id: 'p8tk-r3',
            front: q('Nhiệt từ phòng còn đi vô tủ kem nằm bằng những cách nào khác?', 'How else does room heat enter an open chest freezer?'),
            back: q('Qua bức xạ nhiệt từ trần, đèn chiếu xuống và dẫn nhiệt qua vách tủ cùng lớp không khí ở miệng tủ.', 'By thermal radiation from the ceiling and lights and conduction through the walls and top opening.')
          },
          {
            id: 'p8tk-r4',
            front: q('Vì sao dàn lạnh cần đặt gần miệng tủ và không xếp kem lố vạch đỏ?', 'Why mount the cooling coil high and keep tubs below the red line?'),
            back: q('Đặt trên cao tạo dòng đối lưu chìm đều; xếp dưới vạch giữ kem nằm trọn trong lớp khí lạnh.', 'A high coil drives sinking convection; staying below the line keeps tubs inside the cold-air pool.')
          },
          {
            id: 'p8tk-r5',
            front: q('Đậy tấm phủ ban đêm cho tủ kem siêu thị có lợi gì?', 'What does a night cover do for a supermarket freezer?'),
            back: q('Chắn bớt gió trộn và bức xạ từ trần, giúp giảm khoảng 10–20% điện năng của tủ.', 'It blocks air mixing and ceiling radiation, cutting freezer electricity use by about 10–20%.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figRealNum(),
          alt: q('Số đo thực tế về mất lạnh và tiết kiệm điện khi phủ tủ ban đêm.', 'Real measurements of cooling load and night-cover savings.')
        },
        keyPoints: [
          {
            svg: kpSvg('sink'),
            alt: q('Mũi tên xanh chỉ khí lạnh chìm trong tủ nằm.', 'Blue arrow showing cold air sinking in chest.'),
            text: q('Khí lạnh nặng hơn nên chìm và nằm yên trong tủ kem nằm.', 'Dense cold air sinks and pools inside a chest freezer.')
          },
          {
            svg: kpSvg('heat'),
            alt: q('Mũi tên cam chỉ nhiệt truyền từ phòng vào tủ.', 'Orange arrow showing heat entering from room.'),
            text: q('Nhiệt luôn đi từ phòng vào tủ nên máy vẫn phải chạy.', 'Heat still creeps in from the room, so the unit runs.')
          },
          {
            svg: kpSvg('cover'),
            alt: q('Tủ kem nằm có nắp kính đậy phía trên.', 'Chest freezer with a glass lid on top.'),
            text: q('Đậy nắp giúp giảm trộn khí ấm và tiết kiệm điện hơn.', 'Using a lid cuts warm-air mixing and saves electricity.')
          },
          {
            svg: kpSvg('safe'),
            alt: q('Tủ đông đóng nắp kèm biển cảnh báo an toàn.', 'Closed chest freezer with a safety warning sign.'),
            text: q('Không trèo vô tủ, không dùng tay ướt sờ vách kim loại lạnh.', 'Never climb in or touch cold metal walls with wet hands.')
          }
        ],
        links: [
          {
            lesson: 'p8-heat-transfer',
            note: q('Ôn lại ba cách truyền nhiệt: dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'Review the three modes of heat transfer: conduction, convection and radiation.')
          },
          {
            lesson: 'p8-density',
            note: q('Ôn lại khối lượng riêng để thấy vì sao vật và khí nặng hơn lại chìm.', 'Review density to see why denser solids, liquids and gases sink.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
