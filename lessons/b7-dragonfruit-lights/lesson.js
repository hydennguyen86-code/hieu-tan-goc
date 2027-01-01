/* b7-dragonfruit-lights — Thắp đèn cho thanh long ra hoa (v4 — NC-NEON-32)
 * Liên môn: KHTN 7 (Cảm ứng, sinh sản ở thực vật — KNTT) × Toán 7 (Đọc dữ liệu, tính thời gian).
 * Nguồn tham khảo:
 *   - Nguyễn Minh Châu, Ngô Minh Dũng, Nguyễn Đoàn Thắng (2016), Tạp chí KHCN Nông nghiệp Việt Nam (VAAS), Số 12(73)/2016, tr. 66–71 (quy trình 11 giờ tại Bình Thuận và 7 giờ 30 phút tại Tiền Giang có ngắt nghỉ 30 phút 00:00–00:30; thí nghiệm đèn compact 17,3 / 20 / 22 W tại Tiền Giang; trích kết quả bóng 20 W so với 60 W của Trung tâm Nghiên cứu và Phát triển Cây Thanh Long Bình Thuận).
 *   - Tài liệu khuyến nông Bình Thuận (KS. Trần Ngọc Hùng, Trạm Khuyến nông Hàm Thuận Nam, tổng hợp trên CVGreen).
 *   - SGK Khoa học tự nhiên 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 91: mọi SVG dùng viewBox width <= 400, VI >= 21, EN >= 18, khoảng cách VI–EN >= 25.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', PAPER = '#f8fafc', BLUE = '#0284c7', GREEN = '#047857', AMBER = '#b45309';

  /* Song ngữ chuẩn Luật 91: VI >= 21, EN >= 18, khoảng cách dọc >= 1.1 * vi.fs */
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var vs = Math.max(21, opt.size || 21);
    var es = Math.max(18, Math.round(vs * 0.86));
    var gap = Math.max(Math.ceil(vs * 1.15), 25);
    var fill = opt.fill || INK;
    var anchor = opt.anchor || 'middle';
    var weight = opt.weight || 700;
    return '<g class="bi-svg"><text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + vs + '" font-weight="' + weight + '" fill="' + fill + '" class="vi">' + vi + '</text>' +
      '<text x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + es + '" font-weight="600" fill="' + fill + '" class="en">' + en + '</text></g>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Night bar 18:00–06:00 drawn to scale: x = 20 + 30 per hour after 18:00. lamps: [[start, end], …] in hours after 18:00 */
  function nightBar(y, h, lamps) {
    var out = '', at = 0;
    function seg(a, b, lit) {
      if (b > a) out += '<rect x="' + (20 + 30 * a) + '" y="' + y + '" width="' + (30 * (b - a)) + '" height="' + h + '" fill="' + (lit ? '#f59e0b' : '#334155') + '" data-' + (lit ? 'lamp' : 'dark') + '="' + (b - a) + '"/>';
    }
    lamps.forEach(function (p) { seg(at, p[0], false); seg(p[0], p[1], true); at = p[1]; });
    seg(at, 12, false);
    return out;
  }

  /* Lamp hanging from a wire: (x, y) = top of the cord. kind 'bulb' (round) or 'compact' (folded tube) */
  function lamp(x, y, kind) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 12) + '" stroke="#475569" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + (y + 32) + '" r="20" fill="#fef08a" fill-opacity="0.55"/>' +
      '<rect x="' + (x - 6) + '" y="' + (y + 11) + '" width="12" height="9" rx="2" fill="#64748b"/>' +
      (kind === 'compact'
        ? '<path d="M' + (x - 6) + ' ' + (y + 21) + ' V' + (y + 40) + ' Q' + (x - 3) + ' ' + (y + 45) + ' ' + x + ' ' + (y + 40) + ' V' + (y + 26) + ' M' + x + ' ' + (y + 40) + ' Q' + (x + 3) + ' ' + (y + 45) + ' ' + (x + 6) + ' ' + (y + 40) + ' V' + (y + 21) + '" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>'
        : '<circle cx="' + x + '" cy="' + (y + 31) + '" r="11" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>');
  }

  /* Dragon fruit on its post: (x, y) = foot of the post, about 84 tall; stems hang down on both sides */
  function plant(x, y) {
    var s = '<rect x="' + (x - 5) + '" y="' + (y - 62) + '" width="10" height="62" fill="#a8a29e"/>';
    [[-46, -14], [-34, -6], [-20, -20], [20, -20], [34, -6], [46, -14]].forEach(function (p) {
      s += '<path d="M' + x + ' ' + (y - 60) + ' Q' + (x + p[0] * 0.9) + ' ' + (y - 92) + ' ' + (x + p[0]) + ' ' + (y + p[1]) + '" fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M' + x + ' ' + (y - 60) + ' Q' + (x + p[0] * 0.9) + ' ' + (y - 92) + ' ' + (x + p[0]) + ' ' + (y + p[1]) + '" fill="none" stroke="#86efac" stroke-width="1.5" stroke-dasharray="2 7"/>';
    });
    return s;
  }

  /* Small icons: moon + split night bar, clock, calendar, bar chart; (x, y) = centre, about 110 × 56 */
  function icoNight(x, y) {
    return '<path d="M' + (x + 6) + ' ' + (y - 28) + ' A13 13 0 1 0 ' + (x + 12) + ' ' + (y - 6) + ' A11 11 0 0 1 ' + (x + 6) + ' ' + (y - 28) + ' Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>' +
      '<rect x="' + (x - 54) + '" y="' + (y + 6) + '" width="36" height="20" fill="#334155"/><rect x="' + (x - 18) + '" y="' + (y + 6) + '" width="36" height="20" fill="#f59e0b"/><rect x="' + (x + 18) + '" y="' + (y + 6) + '" width="36" height="20" fill="#334155"/>';
  }
  function icoClock(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="27" fill="#ffffff" stroke="' + BLUE + '" stroke-width="4"/>' +
      '<path d="M' + x + ' ' + (y - 21) + ' v5 M' + x + ' ' + (y + 21) + ' v-5 M' + (x - 21) + ' ' + y + ' h5 M' + (x + 21) + ' ' + y + ' h-5" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M' + x + ' ' + (y - 14) + ' V' + y + ' L' + (x + 10) + ' ' + (y + 7) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function icoCalendar(x, y) {
    var s = '<rect x="' + (x - 36) + '" y="' + (y - 26) + '" width="72" height="54" rx="6" fill="#ffffff" stroke="#6d28d9" stroke-width="3"/><rect x="' + (x - 36) + '" y="' + (y - 26) + '" width="72" height="13" rx="5" fill="#6d28d9"/>';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) s += '<circle cx="' + (x - 24 + 16 * c) + '" cy="' + (y - 2 + 17 * r) + '" r="5.5" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>';
    return s;
  }
  function icoChart(x, y) {
    return '<path d="M' + (x - 36) + ' ' + (y - 27) + ' V' + (y + 27) + ' H' + (x + 38) + '" fill="none" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x - 27) + '" y="' + (y + 3) + '" width="15" height="24" fill="' + GREEN + '"/><rect x="' + (x - 6) + '" y="' + (y - 19) + '" width="15" height="46" fill="' + GREEN + '"/><rect x="' + (x + 15) + '" y="' + (y - 7) + '" width="15" height="34" fill="' + GREEN + '"/>';
  }

  /* Hook (viewBox 400×278): two night bars to scale */
  function figHook() {
    return svgWrap(400, 278, [
      T(200, 26, 'Hai vườn đều bật đèn 8 giờ', 'Both farms run lamps 8 h', { size: 21, weight: 800, fill: INK }),
      T(200, 82, 'Vườn A: 1 đợt (18h–02h)', 'Farm A: 1 block (18h–02h)', { size: 21, weight: 700, fill: AMBER }),
      nightBar(120, 34, [[0, 8]]),
      T(200, 184, 'Vườn B: 2 đợt (19h–23h, 01h–05h)', 'Farm B: 2 blocks (19h–23h, 01h–05h)', { size: 21, weight: 700, fill: BLUE }),
      nightBar(222, 34, [[1, 5], [7, 11]])
    ].join(''));
  }

  /* Why 1 (viewBox 400×384): labels stay outside the dark bars */
  function figWhyNightBreak() {
    return svgWrap(400, 384, [
      T(200, 26, 'Phá vỡ đêm dài để tạo nụ', 'Breaking long nights forms buds', { size: 21, weight: 800, fill: INK }),
      T(200, 82, 'Không đèn: đêm tối liền mạch', 'No lamp: one long dark span', { size: 21, fill: '#334155' }),
      '<rect x="20" y="120" width="360" height="30" fill="#334155"/>',
      T(200, 174, '18:00 — tối liên tục — 06:00', '18:00 — unbroken dark — 06:00', { size: 21, weight: 700, fill: INK }),
      T(200, 230, 'Có đèn: chia nhỏ đoạn tối', 'With lamp: splits dark span', { size: 21, fill: GREEN }),
      '<rect x="20" y="266" width="105" height="58" fill="#334155"/><rect x="125" y="266" width="150" height="58" fill="#f59e0b"/><rect x="275" y="266" width="105" height="58" fill="#334155"/>',
      T(200, 291, 'Bật đèn', 'Lamp on', { size: 21, weight: 800, fill: INK }),
      T(200, 352, 'Cây nhận tín hiệu ngày dài', 'Plant senses long-day cue', { size: 21, weight: 700, fill: GREEN })
    ].join(''));
  }

  /* Why 2 (viewBox 400×262): two trial plots with different lamps and clocks; the result is not shown */
  function figWhyPractice() {
    return svgWrap(400, 262, [
      T(200, 26, 'Khảo nghiệm: so hai lô', 'Trial: compare two plots', { size: 21, weight: 800, fill: INK }),
      '<rect x="12" y="64" width="182" height="186" rx="12" fill="#fffbeb" stroke="' + AMBER + '" stroke-width="2"/>',
      T(136, 90, 'Lô 1', 'Plot 1', { size: 21, weight: 700, fill: AMBER }),
      lamp(48, 72, 'bulb'), '<g transform="translate(103 240) scale(1.3)">' + plant(0, 0) + '</g>',
      '<rect x="206" y="64" width="182" height="186" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(330, 90, 'Lô 2', 'Plot 2', { size: 21, weight: 700, fill: BLUE }),
      lamp(242, 72, 'compact'), '<g transform="translate(297 240) scale(1.3)">' + plant(0, 0) + '</g>'
    ].join(''));
  }

  /* p2 (viewBox 400×172): night bar to scale, hour marks under it, no span lengths printed */
  function figConnectP2() {
    var marks = [[0, '18'], [2, '20'], [5, '23'], [8, '02'], [11, '05'], [12, '06']].map(function (m) {
      var x = 20 + 30 * m[0];
      return '<line x1="' + x + '" y1="122" x2="' + x + '" y2="134" stroke="#475569" stroke-width="2"/><text x="' + x + '" y="156" text-anchor="middle" font-size="21" font-weight="700" fill="' + INK + '">' + m[1] + '</text>';
    }).join('');
    return svgWrap(400, 172, T(200, 30, 'Đêm có hai đợt đèn', 'A night with two lamp blocks', { size: 21, weight: 800, fill: INK }) + nightBar(78, 44, [[2, 5], [8, 11]]) + marks);
  }

  /* Data chart p3 (viewBox 400×314): one colour, 3.5 units of height per bud, all bars stand on y = 246 */
  function figDataP3() {
    var s = T(200, 26, 'Số nụ/trụ (số liệu giả định)', 'Buds/post (sample data)', { size: 21, weight: 800, fill: INK });
    [[88, 8, 18], [200, 9, 34], [312, 10, 35]].forEach(function (b) {
      var h = b[2] * 3.5;
      s += '<rect x="' + (b[0] - 38) + '" y="' + (246 - h) + '" width="76" height="' + h + '" fill="#0284c7" data-buds="' + b[2] + '"/>' +
        T(b[0], 246 - h - 36, b[2] + ' nụ', b[2] + ' buds', { size: 21, weight: 800, fill: '#0369a1' }) +
        T(b[0], 276, b[1] + ' giờ', b[1] + ' h', { size: 21, weight: 700, fill: INK });
    });
    return svgWrap(400, 314, s + '<line x1="30" y1="246" x2="370" y2="246" stroke="#475569" stroke-width="2"/>');
  }

  /* Summary map (viewBox 400×338): 2 × 2 cards, each with a drawn icon */
  function figSummaryMap() {
    function cell(x, y, bg, col, icon, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="182" height="128" rx="12" fill="' + bg + '" stroke="' + col + '" stroke-width="2"/>' +
        icon(x + 91, y + 38) + T(x + 91, y + 92, vi, en, { size: 21, weight: 800, fill: col });
    }
    return svgWrap(400, 338, T(200, 26, 'Bốn bước lập lịch đèn', 'Four lighting steps', { size: 21, weight: 800, fill: INK }) +
      cell(12, 62, '#fef3c7', AMBER, icoNight, '1. Ngắt đêm', '1. Split night') +
      cell(206, 62, '#e0f2fe', '#0369a1', icoClock, '2. Tính giờ', '2. Count hours') +
      cell(12, 200, '#ede9fe', '#6d28d9', icoCalendar, '3. Đủ số đêm', '3. Enough nights') +
      cell(206, 200, '#ecfdf5', GREEN, icoChart, '4. Đọc số liệu', '4. Read data'));
  }

  /* Key point card (viewBox 400×108): icon on the left, a few words on the right */
  function figKp(accent, bg, icon, vi, en) {
    return svgWrap(400, 108, '<rect x="6" y="6" width="388" height="96" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>' +
      icon(82, 54) + T(262, 48, vi, en, { size: 21, weight: 800, fill: INK }));
  }

  KL.registerLesson({
    id: 'b7-dragonfruit-lights',
    version: 4,
    minutes: 25,
    summary: q(
      'Vì sao cách chia khung giờ đèn trong đêm và đọc số liệu thực nghiệm lại quyết định hiệu quả chong đèn thanh long?',
      'Why do night-lighting schedules and field trial data decide how well dragon fruit blooms off-season?'
    ),
    terms: [
      { vi: 'cây ngày dài', en: 'long-day plant', note: q('loài thực vật ra hoa khi ban ngày dài và khoảng tối liên tục trong đêm đủ ngắn', 'a plant that flowers when days are long and continuous night darkness is short enough') },
      { vi: 'đoạn tối liền mạch', en: 'unbroken dark span', note: q('khoảng thời gian tối liên tục không bị ánh đèn ngắt quãng trong một đêm', 'the continuous span of darkness uninterrupted by lamp light during a night') },
      { vi: 'chong đèn trái vụ', en: 'off-season night lighting', note: q('kỹ thuật thắp đèn ban đêm vào mùa ngày ngắn để kích thích thanh long tạo nụ', 'lighting fields at night during short-day months to induce dragon fruit buds') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('Cách chong đèn cho thanh long ra hoa trái vụ', 'How farmers light dragon fruit to flower off-season (Vietnamese)'), url: 'https://www.youtube.com/watch?v=GETnq1NAg8c' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Dragon fruit night lighting in Vietnam (tiếng Anh)', 'Dragon fruit night lighting in Vietnam (English)'), url: search('dragon fruit night lighting photoperiod flowering vietnam') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Photoperiodism and night-break flowering (tiếng Anh)', 'Photoperiodism and night-break flowering (English)'), url: search('photoperiodism long day short day plants night break') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Vào mùa ngày ngắn (đêm dài 12 giờ từ 18:00 đến 06:00), hai vườn thanh long đều bật đèn đúng 8 giờ mỗi đêm: Vườn A bật liền 1 đợt (18:00–02:00), còn Vườn B chia 2 đợt (19:00–23:00 và 01:00–05:00).',
          'During a 12-hour short-day night (18:00–06:00), two dragon fruit farms both run lamps for 8 hours: Farm A uses 1 block (18:00–02:00), while Farm B uses 2 blocks (19:00–23:00 and 01:00–05:00).'
        ),
        figure: {
          svg: figHook(),
          alt: q('So sánh hai lịch chiếu cùng 8 giờ: Vườn A bật liền 18h–02h còn Vườn B chia hai đợt 19h–23h và 01h–05h.', 'Comparing two 8-h schedules: Farm A runs one block 18h–02h while Farm B splits into 19h–23h and 01h–05h.')
        },
        prompt: q('Theo con, vườn nào dễ phân hoá mầm hoa hơn và vì sao?', 'Which farm induces flower buds more easily, and why?'),
        options: [
          { text: q('Vườn A vì đèn sáng liền 8 giờ giúp thân cây tích tụ nhiều nhiệt hơn.', 'Farm A since 8 straight hours builds more warmth in the stems.') },
          { text: q('Vườn B vì hai đợt đèn cắt đêm dài thành các đoạn tối ngắn hơn.', 'Farm B since two blocks split night into shorter dark spans.') },
          { text: q('Hai vườn hoàn toàn như nhau vì tổng số giờ bật đèn đều là 8 giờ.', 'Both farms match because total lamp hours are both 8 hours.') },
          { text: q('Vườn A vì bật ngay lúc mặt trời lặn để nối dài ánh nắng ban ngày.', 'Farm A since starting at sunset extends daytime sunlight.') }
        ],
        answer: 1,
        reveal: q(
          'Chính xác! Vườn A còn đoạn tối liền 4 giờ (02:00–06:00), còn Vườn B chia tối thành các đoạn chỉ 1–2 giờ nên phá vỡ đêm dài hiệu quả hơn dù cùng bật 8 giờ.',
          'Right! Farm A leaves a 4-hour dark span (02:00–06:00), while Farm B breaks darkness into 1–2 hour spans, interrupting the long night more effectively in the same 8 hours.'
        )
      },
      explore: {
        intro: q(
          'Thử kéo thanh trượt giờ bật đèn (18:00–22:00) và chọn nút 6, 8, 10 giờ trên vòng 24 giờ (mô hình đơn giản dựa trên ngưỡng 8–11 giờ/đêm thực tế; đêm tự nhiên 18:00–06:00).',
          'Slide the start hour (18:00–22:00) and pick 6, 8, or 10 h on the 24-h dial (simplified model matching field 8–11 h/night; natural night 18:00–06:00).'
        ),
        widget: 'b7-dragonfruit-lights/night-dial',
        tasks: [
          { id: 'center-8h', auto: true, text: q('Bấm nút "Chiếu 8 giờ" và kéo giờ bật tới 20:00 để đoạn tối dài nhất còn 2 giờ và cây ra nụ (mô hình đơn giản).', 'Tap "8 h light" and slide start time to 20:00 so longest dark drops to 2 h and buds form (simplified model).') },
          { id: 'test-10h', auto: true, text: q('Bấm nút "Chiếu 10 giờ" và đặt giờ bật lúc 19:00 để xem đoạn tối dài nhất giảm còn 1 giờ.', 'Tap "10 h light" and set start time to 19:00 to see longest dark drop to 1 h.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đoạn tối liền mạch và số liệu thực nghiệm lại quan trọng', 'Why unbroken darkness and trial data matter'),
            items: [
              {
                svg: figWhyNightBreak(),
                alt: q('Thắp đèn ban đêm chia nhỏ khoảng tối giúp cây nhận tín hiệu mùa ngày dài.', 'Night lamps break up darkness so plants sense long days.'),
                text: q('Thắp đèn ban đêm chia nhỏ khoảng tối để cây nhận tín hiệu ra hoa.', 'Night lamps break up darkness so plants receive flowering cues.')
              },
              {
                svg: figWhyPractice(),
                alt: q('Hai lô thanh long trồng thử cạnh nhau: lô 1 treo bóng tròn, lô 2 treo bóng ống gập.', 'Two dragon fruit trial plots side by side: plot 1 has a round bulb, plot 2 a folded-tube lamp.'),
                text: q('Thời lượng chiếu và loại đèn chọn theo khảo nghiệm.', 'Lighting duration and lamp type follow field trials.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              '**An toàn:** dây điện ngoài vườn ẩm rất dễ giật, chỉ người lớn mới lắp và sửa đèn. (Số liệu tham khảo: Tạp chí VAAS 12(73)/2016 và khuyến nông Bình Thuận.)',
              '**Safety:** wires in a damp orchard can give a shock, so only adults fit and repair the lamps. (Data source: VAAS Journal 12(73)/2016 and Binh Thuan extension guides.)'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7dl-w1',
              type: 'mcq',
              prompt: q('Vì sao nhà vườn thường phải chong đèn liên tiếp nhiều đêm (khoảng 12–18 đêm tuỳ mùa) thay vì chỉ bật đèn đúng một đêm duy nhất?', 'Why do growers light dragon fruit for many consecutive nights (about 12–18 nights by season) instead of just one night?'),
              options: [
                { text: q('Để bóng đèn kịp làm ấm đất quanh gốc trụ và tăng tốc độ hút nước.', 'So lamps gradually warm the soil around posts and boost water uptake.'), feedback: q('Đèn chong gửi tín hiệu ánh sáng tới cành thanh long chứ không dùng để sưởi ấm đất.', 'Night lamps send a light signal to stems rather than warming the soil.') },
                { text: q('Để cây tích luỹ đủ tín hiệu ngày dài liên tục rồi mới phân hoá nụ.', 'So plants accumulate enough repeated long-day cues to form flower buds.'), correct: true, feedback: q('Chính xác! Một đêm đơn lẻ không đủ kích hoạt hormone ra hoa; cây cần nhận tín hiệu ngắt đêm lặp lại nhiều đêm liền.', 'Correct! A single night is not enough to trigger flowering hormones; plants need repeated night-break cues over consecutive nights.') },
                { text: q('Để thay thế ánh nắng ban ngày khi trời nhiều mây trong suốt hai tuần.', 'To replace daytime sunlight whenever skies stay cloudy for two weeks.'), feedback: q('Cây vẫn quang hợp chính nhờ ánh sáng mặt trời ban ngày; đèn đêm chủ yếu điều khiển nhịp ra hoa.', 'Daytime sunlight still drives photosynthesis; night lamps mainly control flowering cues.') },
                { text: q('Để cành thanh long kịp lớn dài thêm trước khi bắt đầu giai đoạn đậu quả.', 'So cactus stems grow longer before entering the fruit-setting stage.'), feedback: q('Mục tiêu của đợt chong đèn 12–18 đêm là kích thích phân hoá mầm hoa trên các cành đã trưởng thành.', 'The 12–18 night cycle aims to induce flower buds on mature stems, not grow new stem length.') }
              ],
              explain: q('Cây cần tích luỹ tín hiệu ngắt đêm lặp lại nhiều đêm liên tiếp (thường 12–18 đêm tuỳ mùa) để phân hoá mầm hoa.', 'Plants must accumulate repeated night-break cues over consecutive nights (often 12–18 by season) to form flower buds.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bốn ô có hình: thanh đêm bị đèn ngắt, đồng hồ, lịch đánh dấu các đêm, biểu đồ cột.', 'Four picture cards: a night bar split by a lamp, a clock, a calendar with marked nights, a bar chart.')
        },
        keyPoints: [
          {
            svg: figKp(AMBER, '#fffbeb', icoNight, 'Ngắt đêm dài', 'Break long nights'),
            alt: q('Mặt trăng và thanh đêm có một quãng đèn sáng ở giữa hai quãng tối.', 'A moon and a night bar with a lit part between two dark parts.'),
            text: q('Thắp đèn ngắt đêm dài để cây nhận tín hiệu ngày dài.', 'Night lamps break long nights to mimic long days.')
          },
          {
            svg: figKp(BLUE, '#f0f9ff', icoClock, 'Chọn giờ bật đèn', 'Choose lamp hours'),
            alt: q('Đồng hồ nhắc chọn giờ bật đèn.', 'A clock, a reminder to choose the lamp hours.'),
            text: q('Vị trí khung giờ bật đèn ảnh hưởng lớn đến hiệu quả ngắt đêm.', 'Lamp timing strongly affects how well the long night is broken.')
          },
          {
            svg: figKp(GREEN, '#ecfdf5', icoChart, 'Đọc số liệu', 'Read trial data'),
            alt: q('Biểu đồ cột nhắc đọc số liệu thực nghiệm.', 'A bar chart, a reminder to read trial data.'),
            text: q('Dựa vào số liệu thực nghiệm để chọn lịch chiếu và loại đèn.', 'Use field trial data to pick schedules and lamp types.')
          }
        ],
        links: [
          {
            lesson: 'b7-responses',
            note: q('Ôn lại bài Cảm ứng ở thực vật (KHTN 7) về cách cây phản ứng với ánh sáng.', 'Review Plant Responses (Science 7) on how plants respond to light cues.')
          },
          {
            lesson: 'b7-reproduction',
            note: q('Ôn lại bài Sinh sản ở thực vật (KHTN 7) về quá trình ra hoa và tạo quả.', 'Review Plant Reproduction (Science 7) on flowering and fruit formation.')
          }
        ]
      },
      /* Thứ tự practice riêng của b7-dragonfruit-lights: compute -> connect -> real-world -> compute -> what-if -> find-error */
      practice: {
        questions: [
          {
            id: 'b7dl-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử một vườn bắt đầu chong đèn từ tối ngày 4/11 (tính là đêm thứ 1) và chiếu liền 15 đêm thì nhú nụ. Đêm thứ 15 rơi vào tối ngày nào tháng 11?',
              'Suppose a farm starts night lighting on Nov 4 (night 1) and lights for 15 consecutive nights until buds emerge. On which day of November does night 15 fall?'
            ),
            answer: 18,
            tolerance: 0,
            unit: q('tháng 11', 'Nov'),
            wrongFeedback: q('Tối 4/11 đã là đêm thứ 1. Vậy đêm thứ 2 là ngày mấy? Con đếm tiếp theo cách đó.', 'Nov 4 is already night 1. So which date is night 2? Keep counting that way.'),
            commonErrors: [{ value: 19, feedback: q('Con đã cộng cả 15 vào ngày 4, tức là coi tối 4/11 là đêm số 0.', 'You added all 15 to the 4th, which treats Nov 4 as night 0.') }],
            explain: q('Theo khuyến nông Bình Thuận mỗi đợt kéo dài 12–18 đêm; từ tối 4/11 (đêm 1) đếm 15 đêm là 4 + 15 − 1 = 18 (tối 18/11).', 'Per Binh Thuan extension guides a cycle runs 12–18 nights; counting 15 nights from Nov 4 (night 1) gives 4 + 15 − 1 = 18 (Nov 18).')
          },
          {
            id: 'b7dl-p2',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectP2(),
              alt: q('Thanh đêm 18:00–06:00 có hai đợt đèn 20:00–23:00 và 02:00–05:00, phần còn lại tối.', 'A night bar 18:00–06:00 with lamps on 20:00–23:00 and 02:00–05:00; the rest is dark.')
            },
            prompt: q('Đêm 18:00–06:00, vườn đã thắp đèn 20:00–23:00 và 02:00–05:00. Còn đủ điện cho 1 giờ nữa. Thêm vào lúc nào để đoạn tối dài nhất ngắn lại?', 'On an 18:00–06:00 night, a farm already lights 20:00–23:00 and 02:00–05:00. There is power for 1 more hour. When should it go to shorten the longest dark span?'),
            options: [
              { text: q('Từ 00:00 đến 01:00, giữa hai đợt đèn', 'From 00:00 to 01:00, between the two blocks'), correct: true, feedback: q('Chính xác! Đoạn 23:00–02:00 dài 3 giờ là dài nhất. Thêm đèn ở đây thì đoạn tối dài nhất chỉ còn 2 giờ.', 'Correct! 23:00–02:00 is the longest at 3 h. A lamp there leaves a longest dark span of 2 h.') },
              { text: q('Từ 18:00 đến 19:00, ngay khi trời tối', 'From 18:00 to 19:00, right when it gets dark'), feedback: q('Đoạn 18:00–20:00 ngắn lại, nhưng đoạn 23:00–02:00 vẫn tối liền 3 giờ.', '18:00–20:00 gets shorter, but 23:00–02:00 is still 3 h of unbroken dark.') },
              { text: q('Từ 05:00 đến 06:00, sát lúc trời sáng', 'From 05:00 to 06:00, just before sunrise'), feedback: q('Đoạn này vốn chỉ dài 1 giờ. Đoạn tối dài nhất không đổi.', 'That span is only 1 h long. The longest dark span does not change.') },
              { text: q('Lúc nào cũng được, vì đều là 1 giờ đèn', 'Any time works, as it is 1 h of light anyway'), feedback: q('Tổng giờ đèn như nhau, nhưng chỗ đặt đèn quyết định đoạn tối nào bị cắt.', 'The total is the same, but the position decides which dark span is cut.') }
            ],
            explain: q('Ba đoạn tối: 18:00–20:00 là 2 giờ, 23:00–02:00 là 3 giờ, 05:00–06:00 là 1 giờ. Phải cắt đoạn 3 giờ.', 'The three dark spans: 18:00–20:00 is 2 h, 23:00–02:00 is 3 h, 05:00–06:00 is 1 h. The 3 h span is the one to cut.')
            },
          {
            id: 'b7dl-p3',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figDataP3(),
              alt: q('Biểu đồ số liệu giả định: chiếu 8 giờ được 18 nụ/trụ, 9 giờ được 34 nụ/trụ, 10 giờ được 35 nụ/trụ.', 'Sample bar chart: 8 h yields 18 buds/post, 9 h yields 34 buds/post, 10 h yields 35 buds/post.')
            },
            prompt: q(
              'Xem biểu đồ số liệu giả định về số nụ/trụ khi chiếu 8, 9, 10 giờ/đêm. Mức nào vừa nhiều nụ vừa tránh tốn điện thừa?',
              'Check the sample chart of buds/post for 8, 9, and 10 h/night. Which duration balances high buds without wasting power?'
            ),
            options: [
              { text: q('Chọn 8 giờ vì tốn ít điện nhất dù số nụ giảm gần một nửa.', 'Choose 8 h to save power even though buds drop nearly in half.'), feedback: q('Ở 8 giờ chỉ đạt 18 nụ/trụ, thấp hơn tới 16 nụ so với mức 9 giờ.', 'At 8 h you only get 18 buds/post, 16 buds fewer than at 9 h.') },
              { text: q('Chọn 10 giờ vì chiếu càng lâu thì số nụ luôn tăng gấp đôi.', 'Choose 10 h because longer lighting always doubles the buds.'), feedback: q('Biểu đồ cho thấy từ 9 lên 10 giờ chỉ tăng thêm đúng 1 nụ (34 lên 35), không tăng gấp đôi.', 'The chart shows 9 to 10 h adds only 1 bud (34 to 35), nowhere near double.') },
              { text: q('Chọn 8 giờ rồi tăng số bóng lên gấp đôi để đạt đủ 34 nụ.', 'Choose 8 h and double the number of bulbs to reach 34 buds.'), feedback: q('Biểu đồ khảo sát theo số giờ chiếu mỗi đêm; ở 9 giờ đạt 34 nụ mà không cần tăng gấp đôi bóng.', 'The chart compares hours per night; 9 h already yields 34 buds without doubling bulbs.') },
              { text: q('Chọn 9 giờ vì đạt 34 nụ, tăng lên 10 giờ chỉ thêm đúng 1 nụ.', 'Choose 9 h for 34 buds; adding a 10th hour gains only 1 bud.'), correct: true, feedback: q('Chuẩn xác! Từ 8 lên 9 giờ tăng 16 nụ, nhưng từ 9 lên 10 giờ chỉ thêm 1 nụ trong khi tốn thêm 1 giờ điện mỗi đêm.', 'Spot on! 8 to 9 h adds 16 buds, whereas 9 to 10 h gains only 1 bud for an extra hour of electricity.') }
            ],
            explain: q('Mức 9 giờ đạt 34 nụ/trụ (tăng mạnh từ 18), còn tăng thêm lên 10 giờ chỉ thêm 1 nụ nên 9 giờ hợp lý nhất.', '9 h reaches 34 buds/post (up strongly from 18), while 10 h adds just 1 bud, making 9 h optimal.')
          },
          {
            id: 'b7dl-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Một vườn thanh long ở Tiền Giang bật đèn từ 21:00 đến 05:00 sáng hôm sau, có ngắt nghỉ 30 phút (00:00–00:30). Đèn bật sáng thực tế bao nhiêu giờ?',
              'A Tien Giang dragon fruit farm runs lamps from 21:00 to 05:00 with a 30-minute break (00:00–00:30). How many actual hours are the lamps on?'
            ),
            answer: 7.5,
            tolerance: 0,
            unit: q('giờ', 'hours'),
            wrongFeedback: q('Tính riêng hai lần đèn sáng: từ 21:00 đến 00:00 và từ 00:30 đến 05:00, rồi cộng lại.', 'Work out the two lit parts: 21:00 to 00:00 and 00:30 to 05:00, then add them.'),
            commonErrors: [{ value: 8, feedback: q('Đây là cả khoảng từ lúc bật tới lúc tắt. Trong đó có lúc đèn nghỉ.', 'That is the whole span from start to end. The lamps rest for part of it.') }],
            explain: q('21:00–00:00 là 3 giờ, 00:30–05:00 là 4,5 giờ; 3 + 4,5 = 7,5 giờ.', '21:00–00:00 is 3 h, 00:30–05:00 is 4.5 h; 3 + 4.5 = 7.5 h.')
            },
          {
            id: 'b7dl-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Theo khảo nghiệm tại Bình Thuận, nếu vườn đổi toàn bộ bóng sợi đốt 60 W sang bóng compact 20 W với cùng số giờ chiếu mỗi đêm, điều gì xảy ra?',
              'Per Binh Thuan trials, if a farm replaces 60 W incandescent bulbs with 20 W compact lamps for the same nightly hours, what happens?'
            ),
            options: [
              { text: q('Giảm một nửa lượng điện, số nụ ra hoa tăng gấp đôi.', 'Cuts power by one half and flower buds double.'), feedback: q('20 W chỉ bằng 1/3 của 60 W, không phải một nửa; con tính lại phần điện giảm và xem lại mức ra hoa.', '20 W is 1/3 of 60 W, not half; recalculate the electricity saved and recheck the flowering result.') },
              { text: q('Giảm hai phần ba lượng điện, hiệu quả ra hoa tương đương.', 'Cuts power by two thirds with comparable flowering.'), correct: true, feedback: q('Chính xác! Giảm từ 60 W xuống 20 W tiết kiệm (60 − 20) / 60 = 2/3 lượng điện mà vẫn kích thích ra hoa tương đương.', 'Correct! Dropping from 60 W to 20 W saves (60 − 20) / 60 = 2/3 of electricity with comparable flowering.') },
              { text: q('Giảm một phần tư lượng điện nhưng cây không ra hoa nữa.', 'Cuts power by a quarter but plants stop flowering.'), feedback: q('20 W chỉ bằng 1/3 của 60 W nên không phải giảm 1/4, và bóng compact 20 W vẫn kích thích thanh long ra hoa tốt.', '20 W is 1/3 of 60 W so it is not a 1/4 cut, and 20 W compact lamps still trigger dragonfruit flowering well.') },
              { text: q('Giữ nguyên lượng điện tiêu thụ vì số giờ chiếu không đổi.', 'Keeps power use the same, as hours stay equal.'), feedback: q('Cùng số giờ chiếu nhưng công suất giảm từ 60 W xuống 20 W (còn 1/3), nên điện năng tiêu thụ sẽ giảm mạnh.', 'With the same lighting hours, power drops from 60 W to 20 W (to 1/3), so electricity use drops sharply.') }
            ],
            explain: q('(60 − 20) / 60 = 2/3 điện năng tiết kiệm được khi dùng bóng compact 20 W mà hiệu quả ra hoa vẫn tương đương (trích VAAS 12(73)/2016).', '(60 − 20) / 60 = 2/3 of electricity is saved with 20 W compact lamps with comparable flowering (cited in VAAS 12(73)/2016).')
          },
          {
            id: 'b7dl-p6',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Đêm 12 giờ. Phải thắp lần lượt hai khu, mỗi khu 8 giờ. An nói: "8 + 8 = 16, chưa tới 24 giờ nên một đêm là kịp." An sai ở đâu?', 'The night is 12 h. Two plots must be lit in turn, 8 h each. An says: "8 + 8 = 16, under 24 h, so one night is enough." Where is An wrong?'),
            options: [
              { text: q('Phải so 16 giờ với đêm 12 giờ, không phải 24', 'Compare 16 h with the 12 h night, not with 24'), correct: true, feedback: q('Chính xác! Đèn phải ngắt đoạn tối nên chỉ tính giờ trong đêm. 16 giờ nhiều hơn 12 giờ nên không kịp.', 'Correct! The lamps must break the dark, so only night hours count. 16 h is more than 12 h, so one night is not enough.') },
              { text: q('An cộng sai: hai khu cần tới 24 giờ đèn', 'An added wrong: two plots need 24 lamp hours'), feedback: q('Phép cộng 8 + 8 = 16 đúng. Con xem lại con số 24 mà An đem so.', '8 + 8 = 16 is right. Look again at the 24 that An compares it with.') },
              { text: q('Phải lấy trung bình hai khu, chỉ cần 8 giờ', 'Average the two plots, so only 8 h is needed'), feedback: q('Hai khu thắp lần lượt nên phải cộng hai lượt, không lấy trung bình.', 'The plots are lit in turn, so add the two turns; do not average.') },
              { text: q('Phải cộng thêm 12 giờ ban ngày, thành 28 giờ', 'Add 12 daytime hours as well, making 28 hours'), feedback: q('Ban ngày trời đã sáng, không cần tính giờ đèn cho ban ngày.', 'It is already light by day, so no lamp hours are counted then.') }
            ],
            explain: q('Thắp lần lượt hai khu cần 8 + 8 = 16 giờ, mà đêm chỉ có 12 giờ. Một đêm không đủ cho cả hai khu.', 'Lighting the plots in turn takes 8 + 8 = 16 h, but the night has only 12 h. One night cannot cover both.')
            }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về mùa vụ ngày dài–ngày ngắn, ánh sáng thực tế và công suất đèn vào vườn thanh long.', 'Apply seasonal day length, real orchard lighting, and lamp wattage to dragon fruit farm decisions.'),
        questions: [
          {
            id: 'b7dl-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Vì sao vào tháng 6–7 (chính vụ mùa hè), nhà vườn thanh long ở Bình Thuận không cần chong đèn ban đêm mà cây vẫn ra hoa tự nhiên?',
              'Why do Binh Thuan dragon fruit farms bloom naturally in June–July (summer main season) without running night lamps?'
            ),
            options: [
              { text: q('Mùa hè mưa nhiều giúp rễ hút đủ nước nên không cần ánh sáng.', 'Summer rain supplies enough water so light cues are not needed.'), feedback: q('Nước giúp cây khoẻ nhưng yếu tố kích hoạt ra hoa chính của thanh long vẫn là độ dài ngày và đêm.', 'Water keeps plants healthy, yet day–night length remains the main trigger for flowering.') },
              { text: q('Mùa hè có ngày dài, đêm ngắn tự nhiên nên cây nhận đủ tín hiệu.', 'Summer brings natural long days and short nights for bud cues.'), correct: true, feedback: q('Chính xác! Thanh long là cây ngày dài; mùa hè đêm tự nhiên đã đủ ngắn để cây phân hoá mầm hoa mà không cần đèn.', 'Correct! Dragon fruit is a long-day plant; natural summer nights are short enough for flowering without lamps.') },
              { text: q('Mùa hè nắng gắt, cây quang hợp mạnh nên độ dài đêm không quan trọng.', 'Strong summer sun boosts photosynthesis, so night length does not matter.'), feedback: q('Nắng giúp cây khoẻ, nhưng tín hiệu ra hoa của thanh long là đêm ngắn.', 'Sun keeps the plant strong, but short nights are the flowering cue for dragon fruit.') },
              { text: q('Thanh long mùa hè chuyển sang nhóm cây ngày ngắn để tự ra hoa.', 'In summer dragon fruit switches into a short-day plant to bloom.'), feedback: q('Đặc tính sinh học của loài không đổi theo mùa; thanh long luôn là cây ngày dài.', 'A species’ photoperiod type does not flip by season; dragon fruit stays a long-day plant.') }
            ],
            explain: q('Thanh long là cây ngày dài: mùa hè (tháng 6–7) có ngày dài, đêm ngắn tự nhiên nên cây ra hoa chính vụ mà không cần chong đèn.', 'Dragon fruit is a long-day plant: natural long summer days and short nights in June–July trigger main-season blooms.')
          },
          {
            id: 'b7dl-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cùng loại bóng, giả sử hai lịch cho số nụ như nhau. Lịch A: 10 giờ/đêm, 13 đêm. Lịch B: 8 giờ/đêm, 17 đêm. Lịch nào tốn ít điện hơn?', 'Same bulbs; suppose both plans give equal buds. Plan A: 10 h a night, 13 nights. Plan B: 8 h a night, 17 nights. Which plan uses less electricity?'),
            options: [
              { text: q('Lịch B, vì mỗi đêm bật ít hơn tới 2 giờ', 'Plan B, as it runs 2 hours less each night'), feedback: q('Mỗi đêm ít hơn, nhưng B kéo dài hơn 4 đêm. Con tính tổng số giờ của cả đợt.', 'Less each night, but B runs 4 more nights. Work out the total for the whole run.') },
              { text: q('Lịch A, vì tổng số giờ đèn ít hơn 6 giờ', 'Plan A, as its total is 6 lamp hours less'), correct: true, feedback: q('Đúng! A: 10 × 13 = 130 giờ. B: 8 × 17 = 136 giờ. Cùng loại bóng, ít giờ hơn thì tốn ít điện hơn.', 'Right! A: 10 × 13 = 130 h. B: 8 × 17 = 136 h. With the same bulbs, fewer hours use less electricity.') },
              { text: q('Lịch B, vì nhiều đêm hơn thì nụ dày hơn', 'Plan B, as more nights give denser buds'), feedback: q('Đề đã cho số nụ như nhau. Câu hỏi là lịch nào tốn ít điện hơn.', 'The question says the buds are equal. It asks which plan uses less electricity.') },
              { text: q('Như nhau, vì cả hai đều đủ số đêm cần', 'The same, as both have enough nights'), feedback: q('Đủ số đêm chưa nói gì về điện. Con nhân số giờ mỗi đêm với số đêm.', 'Having enough nights says nothing about electricity. Multiply hours per night by nights.') }
            ],
            explain: q('Số giờ đèn cả đợt = số giờ mỗi đêm × số đêm. A: 130 giờ, B: 136 giờ, nên A tốn ít điện hơn.', 'Total lamp hours = hours per night × nights. A: 130 h, B: 136 h, so A uses less electricity.')
            },
          {
            id: 'b7dl-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Lan nói: "Đèn đêm làm thanh long ra hoa chỉ vì cây được quang hợp thêm." Kết quả nào (giả sử) cho thấy Lan sai?', 'Lan says: "Night lamps make dragon fruit flower only because the plant gets extra photosynthesis." Which (assumed) result shows Lan is wrong?'),
            options: [
              { text: q('Thắp thêm 8 giờ đèn vào ban ngày, vườn vẫn không ra nụ', 'With 8 extra lamp hours by day, the farm still has no buds'), correct: true, feedback: q('Chính xác! Cây được thêm ánh sáng mà không ra nụ, nên thêm quang hợp không phải là lí do.', 'Correct! Extra light without buds means extra photosynthesis is not the reason.') },
              { text: q('Thắp đèn ban đêm đủ lịch, vườn ra nụ đều khắp các cành', 'With lamps every night on plan, buds form on every stem'), feedback: q('Kết quả này hợp với cả lời Lan lẫn cách giải thích bằng đoạn tối, nên chưa cho thấy ai sai.', 'This fits both Lan\'s idea and the dark-span idea, so it does not show who is wrong.') },
              { text: q('Hàng bị cây to che nắng ban ngày có cành gầy và yếu hơn', 'Rows shaded by big trees by day have thinner, weaker stems'), feedback: q('Điều này cho thấy nắng cần cho sức sống của cây, chưa nói gì về tác dụng của đèn đêm.', 'This shows sunlight matters for health; it says nothing about night lamps.') },
              { text: q('Bóng 60 W sờ gần thấy nóng hơn hẳn bóng 20 W cùng giàn', 'A 60 W bulb feels much hotter up close than a 20 W bulb'), feedback: q('Độ nóng của bóng không liên quan tới lời của Lan về quang hợp.', 'Bulb heat has nothing to do with Lan\'s claim about photosynthesis.') }
            ],
            explain: q('Nếu chỉ cần thêm quang hợp thì đèn bật ban ngày cũng phải làm cây ra nụ. Đèn đêm có tác dụng vì nó cắt ngắn đoạn tối.', 'If extra photosynthesis were enough, daytime lamps would also bring buds. Night lamps work because they cut the dark span.')
            },
          {
            id: 'b7dl-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Trong đợt chong đèn 12–18 đêm, đến đêm thứ 14 vườn chú Tư đã nhú nụ đều trên hầu hết các cành. Chú Tư nên làm gì tiếp?',
              'During a 12–18 night cycle, by night 14 Uncle Tu’s farm already has buds emerging evenly on most stems. What should he do next?'
            ),
            options: [
              { text: q('Ngừng chong đèn và chuyển sang chăm sóc, tưới nước để nuôi nụ lớn.', 'Stop night lighting and shift to watering and care to grow the buds.'), correct: true, feedback: q('Chuẩn xác! Khi nụ đã nhú đều tức là cây đã hoàn tất phân hoá mầm hoa; lúc này dừng đèn và tập trung chăm nụ.', 'Spot on! Even bud emergence means induction is complete; stop lighting and focus on watering and caring for buds.') },
              { text: q('Tiếp tục chong thêm tới đủ 18 đêm theo khung tối đa để nụ ra dày hơn.', 'Keep lighting to the 18-night max so even more buds emerge on stems.'), feedback: q('Khi nụ đã nhú đều trên hầu hết các cành thì chong thêm chỉ tốn điện và có thể làm nụ yếu, cần tắt đèn chăm nụ.', 'Once buds emerge evenly on most stems, extra lighting wastes power and can stress buds; stop and care for them.') },
              { text: q('Giảm chiếu xuống 4 giờ/đêm suốt hai tuần nữa để nuôi nụ lớn nhanh hơn.', 'Cut lighting to 4 h/night for two more weeks to help buds grow faster.'), feedback: q('Từ lúc nhú nụ đến nở hoa, cây quang hợp nhờ nắng ban ngày và cần tưới bón hợp lý, không cần tiếp tục chong đèn.', 'Once buds appear, daytime sunlight and proper watering grow them—extra night lighting is unnecessary.') },
              { text: q('Ngừng tưới nước hoàn toàn trong hai tuần tiếp theo để nụ không bị rụng.', 'Stop watering completely for the next two weeks so the buds do not drop.'), feedback: q('Giai đoạn nuôi nụ và hoa rất cần đủ ẩm và dinh dưỡng hợp lý, không được bỏ khô cây.', 'Developing buds and flowers need steady moisture and nutrients rather than drying out.') }
            ],
            explain: q('Khi nụ đã nhú đều trên cành (trong khoảng 12–18 đêm), nhà vườn ngừng chong đèn để chuyển sang giai đoạn chăm sóc nuôi nụ và quả.', 'Once buds emerge evenly on stems (within 12–18 nights), growers stop lighting and shift to caring for buds and fruit.')
          }
        ],
        mission: q(
          'Hôm nay con hãy xem đồng hồ mặt trời lặn và mọc ở địa phương mình, rồi thử tính độ dài ban đêm hiện tại và tìm khung 8 giờ đặt cân ở giữa đêm.',
          'Today check local sunset and sunrise times, calculate tonight’s total darkness, and find the 8-hour window centred at the midpoint of the night.'
        )
      },
      review: {
        cards: [
          { id: 'b7dl-r1', front: q('Thanh long là cây ngày dài hay cây ngày ngắn?', 'Is dragon fruit a long-day or short-day plant?'), back: q('Thanh long là cây ngày dài; nó ra hoa tự nhiên vào mùa ngày dài và cần ngắt đêm dài vào mùa trái vụ.', 'Dragon fruit is a long-day plant; it blooms naturally in long-day seasons and needs night-break lighting off-season.') },
          { id: 'b7dl-r2', front: q('Trong việc chong đèn thanh long, yếu tố nào quan trọng hơn tổng số giờ bật đèn?', 'In dragon fruit lighting, what matters more than total lamp hours alone?'), back: q('Độ dài của đoạn tối liền mạch dài nhất trong đêm và việc chiếu lặp lại đủ nhiều đêm liên tiếp.', 'The length of the longest unbroken dark span and lighting consistently over consecutive nights.') },
          { id: 'b7dl-r3', front: q('Cách tính số giờ đèn bật qua nửa đêm (ví dụ 21:00 đến 04:00)?', 'How do you calculate lamp hours across midnight (e.g., 21:00 to 04:00)?'), back: q('Tách tại mốc 00:00: (24 − 21) + 4 = 3 + 4 = 7 giờ.', 'Split at 00:00: (24 − 21) + 4 = 3 + 4 = 7 hours.') },
          { id: 'b7dl-r4', front: q('Theo Trung tâm Nghiên cứu Thanh Long Bình Thuận (trích trên VAAS 12(73)/2016), đổi bóng sợi đốt 60 W sang compact 20 W tiết kiệm mấy phần điện?', 'Per the Binh Thuan Dragon Fruit Research Centre (cited in VAAS 12(73)/2016), switching 60 W incandescent to 20 W compact saves what fraction of electricity?'), back: q('Tiết kiệm 2/3 lượng điện năng (40 W / 60 W) trong khi hiệu quả ra hoa tương đương.', 'Saves 2/3 of electricity (40 W / 60 W) while achieving similar flowering.') },
          { id: 'b7dl-r5', front: q('Vì sao nói "thắp đèn ban đêm để cây quang hợp tạo quả" là ngộ nhận?', 'Why is "night lamps replace daytime photosynthesis" a misconception?'), back: q('Ánh đèn đêm chủ yếu gửi tín hiệu phá vỡ đêm dài kích thích hormone ra hoa; quang hợp chính vẫn nhờ nắng ban ngày.', 'Night lamps mainly send a dark-breaking cue for flowering hormones; daytime sunlight drives photosynthesis.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
