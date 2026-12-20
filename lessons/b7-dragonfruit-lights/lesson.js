/* b7-dragonfruit-lights — Thắp đèn cho thanh long ra hoa (v3 — vòng 3)
 * Liên môn: KHTN 7 (Cảm ứng, sinh sản ở thực vật — KNTT) × Toán 7 (Đọc dữ liệu, tính thời gian).
 * Nguồn tham khảo:
 *   - Nguyễn Minh Châu, Ngô Minh Dũng, Nguyễn Đoàn Thắng (2016), Tạp chí KHCN Nông nghiệp Việt Nam (VAAS), Số 12(73)/2016, tr. 66–71 (gồm tóm tắt tiếng Anh ở tr. 66 về quy trình 11 giờ tại Bình Thuận và 7 giờ 30 phút tại Tiền Giang có ngắt nghỉ 30 phút 00:00–00:30; thí nghiệm đèn compact 17,3 / 20 / 22 W tại Tiền Giang; trích kết quả bóng 20 W so với 60 W của Trung tâm Nghiên cứu và Phát triển Cây Thanh Long Bình Thuận).
 *   - Tài liệu khuyến nông Bình Thuận (KS. Trần Ngọc Hùng, Trạm Khuyến nông Hàm Thuận Nam, tổng hợp trên CVGreen).
 *   - SGK Khoa học tự nhiên 7 & Toán 7 (Kết nối tri thức với cuộc sống).
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (17,85 px >= 17,5 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#0f172a', PAPER = '#f8fafc', BLUE = '#0284c7', GREEN = '#047857', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (viewBox 400×268, size 21, không chồng chữ khi hiện song ngữ) */
  function figHook() {
    var s = [
      T(200, 26, 'Hai vườn đều bật đèn 8 giờ', 'Both farms run lamps 8 h', { size: 21, weight: 800, fill: '#fef08a' }),
      T(200, 76, 'Vườn A: 1 đợt (18h–02h)', 'Farm A: 1 block (18h–02h)', { size: 21, weight: 700, fill: '#e2e8f0' }),
      '<rect x="24" y="110" width="234" height="36" rx="6" fill="#f59e0b"/>',
      '<rect x="258" y="110" width="118" height="36" rx="6" fill="#334155"/>',
      T(200, 176, 'Vườn B: 2 đợt (19h–23h, 01h–05h)', 'Farm B: 2 blocks (19h–23h, 01h–05h)', { size: 21, weight: 700, fill: '#e2e8f0' }),
      '<rect x="24" y="210" width="29" height="36" rx="4" fill="#334155"/>',
      '<rect x="53" y="210" width="118" height="36" rx="6" fill="#f59e0b"/>',
      '<rect x="171" y="210" width="58" height="36" rx="4" fill="#334155"/>',
      '<rect x="229" y="210" width="118" height="36" rx="6" fill="#f59e0b"/>',
      '<rect x="347" y="210" width="29" height="36" rx="4" fill="#334155"/>'
    ];
    return svgWrap(400, 268, s.join(''), '#0f172a');
  }

  /* Why 1 (viewBox 400×336, size 21, thoáng song ngữ) */
  function figWhyNightBreak() {
    var s = [
      T(200, 26, 'Phá vỡ đêm dài để tạo nụ', 'Breaking long nights forms buds', { size: 21, weight: 800, fill: INK }),
      T(200, 78, 'Không đèn: đêm tối liền mạch', 'No lamp: one long dark span', { size: 21, fill: '#334155' }),
      '<rect x="24" y="112" width="352" height="52" rx="8" fill="#1e293b"/>',
      T(200, 134, '18:00 — tối liên tục — 06:00', '18:00 — unbroken dark — 06:00', { size: 21, weight: 700, fill: '#f8fafc' }),
      T(200, 194, 'Có đèn: chia nhỏ đoạn tối', 'With lamp: splits dark span', { size: 21, fill: GREEN }),
      '<rect x="24" y="228" width="98" height="52" rx="8" fill="#334155"/>',
      '<rect x="128" y="228" width="144" height="52" rx="8" fill="#f59e0b"/>',
      '<rect x="278" y="228" width="98" height="52" rx="8" fill="#334155"/>',
      T(200, 250, 'Bật đèn', 'Lamp on', { size: 21, weight: 800, fill: INK }),
      T(200, 306, 'Cây nhận tín hiệu ngày dài', 'Plant senses long-day cue', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 336, s.join(''));
  }

  /* Why 2 (viewBox 400×286, size 21, không lộ đáp án p5) */
  function figWhyPractice() {
    var s = [
      T(200, 26, 'Thực tế vườn thanh long', 'Field lighting practice', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="62" width="360" height="64" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 90, 'Thường chiếu ~8–11 giờ/đêm', 'Often lit ~8–11 h/night', { size: 21, weight: 700, fill: AMBER }),
      '<rect x="20" y="138" width="360" height="64" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 166, 'Bật đèn vào mùa ngày ngắn', 'Lit in short-day months', { size: 21, weight: 700, fill: BLUE }),
      '<rect x="20" y="214" width="360" height="64" rx="10" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 242, 'Chọn loại đèn theo khảo nghiệm', 'Pick lamp type from trials', { size: 21, weight: 700, fill: GREEN })
    ];
    return svgWrap(400, 286, s.join(''));
  }

  /* Connect p2 (viewBox 400×336, size 21, thoáng song ngữ) */
  function figConnectP2() {
    var s = [
      T(200, 26, 'Hai lịch 6 giờ (đêm 18h–06h)', 'Two 6-h plans (18h–06h night)', { size: 21, weight: 800, fill: INK }),
      T(200, 78, 'Lịch A: 18:00–00:00', 'Plan A: 18:00–00:00', { size: 21, weight: 700, fill: BLUE }),
      '<rect x="24" y="112" width="176" height="52" rx="6" fill="#f59e0b"/>',
      '<rect x="200" y="112" width="176" height="52" rx="6" fill="#1e293b"/>',
      T(112, 134, 'Đèn 6 g', '6 h on', { size: 21, weight: 700, fill: INK }),
      T(288, 134, 'Tối 6 g', '6 h dark', { size: 21, weight: 700, fill: '#f8fafc' }),
      T(200, 194, 'Lịch B: 21:00–03:00', 'Plan B: 21:00–03:00', { size: 21, weight: 700, fill: GREEN }),
      '<rect x="24" y="228" width="88" height="52" rx="6" fill="#1e293b"/>',
      '<rect x="112" y="228" width="176" height="52" rx="6" fill="#f59e0b"/>',
      '<rect x="288" y="228" width="88" height="52" rx="6" fill="#1e293b"/>',
      T(68, 250, '3 g', '3 h', { size: 21, weight: 700, fill: '#f8fafc' }),
      T(200, 250, 'Đèn 6 g', '6 h on', { size: 21, weight: 700, fill: INK }),
      T(332, 250, '3 g', '3 h', { size: 21, weight: 700, fill: '#f8fafc' }),
      T(200, 306, 'So đoạn tối dài nhất', 'Compare longest dark span', { size: 21, fill: '#475569' })
    ];
    return svgWrap(400, 336, s.join(''));
  }

  /* Data chart p3 (viewBox 400×296, size 21, thoáng song ngữ) */
  function figDataP3() {
    var s = [
      T(200, 26, 'Số nụ/trụ (số liệu giả định)', 'Buds/post (sample data)', { size: 21, weight: 800, fill: INK }),
      '<rect x="50" y="174" width="76" height="62" rx="6" fill="#94a3b8"/>',
      T(88, 142, '18 nụ', '18', { size: 21, weight: 800, fill: '#334155' }),
      T(88, 264, '8 giờ', '8 h', { size: 21, weight: 700, fill: INK }),
      '<rect x="162" y="118" width="76" height="118" rx="6" fill="#059669"/>',
      T(200, 86, '34 nụ', '34', { size: 21, weight: 800, fill: GREEN }),
      T(200, 264, '9 giờ', '9 h', { size: 21, weight: 700, fill: INK }),
      '<rect x="274" y="114" width="76" height="122" rx="6" fill="#0284c7"/>',
      T(312, 82, '35 nụ', '35', { size: 21, weight: 800, fill: BLUE }),
      T(312, 264, '10 giờ', '10 h', { size: 21, weight: 700, fill: INK })
    ];
    return svgWrap(400, 296, s.join(''));
  }

  /* Summary map: bảng 2 × 2 riêng của b7-dragonfruit-lights (Luật 61, viewBox 400×286, size 21) */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Bốn bước lập lịch đèn', 'Four lighting steps', { size: 21, weight: 800, fill: INK }),
      '<rect x="14" y="68" width="180" height="94" rx="12" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>',
      T(104, 108, '1. Ngắt đêm', '1. Split night', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="206" y="68" width="180" height="94" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>',
      T(296, 108, '2. Tính giờ', '2. Count hours', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="14" y="174" width="180" height="94" rx="12" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>',
      T(104, 214, '3. Đủ số đêm', '3. Enough nights', { size: 21, weight: 800, fill: '#6d28d9' }),
      '<rect x="206" y="174" width="180" height="94" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>',
      T(296, 214, '4. Đọc số liệu', '4. Read data', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 286, s.join(''));
  }

  /* KeyPoint card riêng của b7-dragonfruit-lights: dải nhấn trái + mũi tên tam giác (viewBox 400×108, size 21) */
  function figKpBloom(accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="388" height="96" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-width="2"/>' +
      '<rect x="6" y="6" width="14" height="96" rx="6" fill="' + accent + '"/>' +
      '<polygon points="32,42 50,54 32,66" fill="' + accent + '"/>' +
      T(224, 52, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b7-dragonfruit-lights',
    version: 3,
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
          'Vào mùa ngày ngắn (đêm dài 12 giờ từ 18:00 đến 06:00), hai vườn thanh long đều bật đèn đúng 8 giờ mỗi đêm: Vườn A bật liền 1 đợt (18:00–02:00), còn Vườn B chia 2 đợt (19:00–23:00 và 01:00–05:00). Vườn nào dễ phân hóa mầm hoa hơn?',
          'During a 12-hour short-day night (18:00–06:00), two dragon fruit farms both run lamps for 8 hours: Farm A uses 1 block (18:00–02:00), while Farm B uses 2 blocks (19:00–23:00 and 01:00–05:00). Which farm forms buds more easily?'
        ),
        figure: {
          svg: figHook(),
          alt: q('So sánh hai lịch chiếu cùng 8 giờ: Vườn A bật liền 18h–02h còn Vườn B chia hai đợt 19h–23h và 01h–05h.', 'Comparing two 8-h schedules: Farm A runs one block 18h–02h while Farm B splits into 19h–23h and 01h–05h.')
        },
        prompt: q('Theo em, vườn nào dễ phân hóa mầm hoa hơn và vì sao?', 'Which farm induces flower buds more easily, and why?'),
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
                alt: q('Nhà vườn chọn thời lượng chiếu, bật đèn vào mùa ngày ngắn và chọn loại đèn theo khảo nghiệm.', 'Growers set lighting hours, light in short-day months and pick lamps from trials.'),
                text: q('Thời lượng chiếu và loại đèn chọn theo khảo nghiệm.', 'Lighting duration and lamp type follow field trials.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn: Tạp chí VAAS 12(73)/2016, tr. 66–71 (Nguyễn Minh Châu và cs., gồm tóm tắt tiếng Anh tr. 66; trích kết quả Trung tâm NC Thanh Long Bình Thuận) và khuyến nông Bình Thuận.',
              'Sources: VAAS Journal 12(73)/2016, pp. 66–71 (Nguyen Minh Chau et al., incl. English abstract p. 66; citing Binh Thuan Dragon Fruit Center) & Binh Thuan extension guides.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b7dl-w1',
              type: 'mcq',
              prompt: q('Vì sao nhà vườn thường phải chong đèn liên tiếp nhiều đêm (khoảng 12–18 đêm tùy mùa) thay vì chỉ bật đèn đúng một đêm duy nhất?', 'Why do growers light dragon fruit for many consecutive nights (about 12–18 nights by season) instead of just one night?'),
              options: [
                { text: q('Để bóng đèn kịp làm ấm đất quanh gốc trụ và tăng tốc độ hút nước.', 'So lamps gradually warm the soil around posts and boost water uptake.'), feedback: q('Đèn chong gửi tín hiệu ánh sáng tới cành thanh long chứ không dùng để sưởi ấm đất.', 'Night lamps send a light signal to stems rather than warming the soil.') },
                { text: q('Để cây tích lũy đủ tín hiệu ngày dài liên tục rồi mới phân hóa nụ.', 'So plants accumulate enough repeated long-day cues to form flower buds.'), correct: true, feedback: q('Chính xác! Một đêm đơn lẻ không đủ kích hoạt hormone ra hoa; cây cần nhận tín hiệu ngắt đêm lặp lại nhiều đêm liền.', 'Correct! A single night is not enough to trigger flowering hormones; plants need repeated night-break cues over consecutive nights.') },
                { text: q('Để thay thế ánh nắng ban ngày khi trời nhiều mây trong suốt hai tuần.', 'To replace daytime sunlight whenever skies stay cloudy for two weeks.'), feedback: q('Cây vẫn quang hợp chính nhờ ánh sáng mặt trời ban ngày; đèn đêm chủ yếu điều khiển nhịp ra hoa.', 'Daytime sunlight still drives photosynthesis; night lamps mainly control flowering cues.') },
                { text: q('Để cành thanh long kịp lớn dài thêm trước khi bắt đầu giai đoạn đậu quả.', 'So cactus stems grow longer before entering the fruit-setting stage.'), feedback: q('Mục tiêu của đợt chong đèn 12–18 đêm là kích thích phân hóa mầm hoa trên các cành đã trưởng thành.', 'The 12–18 night cycle aims to induce flower buds on mature stems, not grow new stem length.') }
              ],
              explain: q('Cây cần tích lũy tín hiệu ngắt đêm lặp lại nhiều đêm liên tiếp (thường 12–18 đêm tùy mùa) để phân hóa mầm hoa.', 'Plants must accumulate repeated night-break cues over consecutive nights (often 12–18 by season) to form flower buds.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bảng 2 × 2 bốn bước lập lịch đèn: ngắt đêm, tính giờ, đủ số đêm, đọc số liệu.', '2 × 2 grid of four lighting steps: split night, count hours, enough nights, read data.')
        },
        keyPoints: [
          {
            svg: figKpBloom(AMBER, '#fffbeb', 'Ngắt đêm dài tạo hoa trái vụ', 'Break nights for blooms'),
            alt: q('Thắp đèn phá vỡ đêm dài giúp cây ngày dài ra hoa trái vụ.', 'Breaking long nights triggers off-season blooms in long-day plants.'),
            text: q('Thắp đèn ngắt đêm dài để cây nhận tín hiệu ngày dài.', 'Night lamps break long nights to mimic long days.')
          },
          {
            svg: figKpBloom(BLUE, '#f0f9ff', 'Bố trí khung giờ chiếu hợp lý', 'Place lamp hours wisely'),
            alt: q('Vị trí khung giờ bật đèn quyết định hiệu quả ngắt đêm dài.', 'Lamp timing determines how well the long night is broken.'),
            text: q('Vị trí khung giờ bật đèn ảnh hưởng lớn đến hiệu quả ngắt đêm.', 'Lamp timing strongly affects how well the long night is broken.')
          },
          {
            svg: figKpBloom(GREEN, '#ecfdf5', 'Đọc số liệu thực nghiệm vườn', 'Read field trial data'),
            alt: q('Đọc số liệu thực nghiệm để chọn thời lượng chiếu và loại đèn phù hợp.', 'Use field trial data to pick lighting duration and suitable lamp types.'),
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
      /* Luật 61: thứ tự practice riêng của b7-dragonfruit-lights: compute -> connect -> real-world -> compute -> what-if -> find-error */
      practice: {
        questions: [
          {
            id: 'b7dl-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Theo khuyến nông Bình Thuận, mỗi đợt chong đèn kéo dài khoảng 12–18 đêm. Giả sử một vườn bắt đầu bật đèn từ tối ngày 4/11 (tính tối 4/11 là đêm thứ 1) và chiếu liên tiếp đúng 15 đêm thì vườn nhú nụ. Hỏi đêm thứ 15 rơi vào tối ngày bao nhiêu tháng 11?',
              'Per Binh Thuan extension guides, a lighting cycle takes about 12–18 nights. Suppose a farm starts lighting on the night of Nov 4 (night 1) and lights for 15 consecutive nights until buds appear. On which day of November does night 15 fall?'
            ),
            answer: 18,
            tolerance: 0,
            unit: q('tháng 11', 'Nov'),
            wrongFeedback: q('Tính tối 4/11 là đêm thứ 1, nên đêm thứ 15 rơi vào ngày 4 + 15 − 1 = 18 (tối 18/11).', 'Counting Nov 4 as night 1, night 15 falls on 4 + 15 − 1 = 18 (Nov 18).'),
            explain: q('Từ tối 4/11 (đêm 1) đếm đủ 15 đêm liên tiếp là 4 + 15 − 1 = 18, tức tối ngày 18/11.', 'Counting 15 consecutive nights starting with Nov 4 as night 1 gives 4 + 15 − 1 = 18 (Nov 18).')
          },
          {
            id: 'b7dl-p2',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectP2(),
              alt: q('Lịch A bật 18:00 đến 00:00 còn tối 6 giờ; Lịch B bật 21:00 đến 03:00 chia tối thành hai đoạn 3 giờ.', 'Plan A 18:00–00:00 leaves 6 h dark; Plan B 21:00–03:00 leaves two 3 h dark spans.')
            },
            prompt: q(
              'Nối bài Cảm ứng và Sinh sản ở thực vật (KHTN 7): vì cảm ứng ánh sáng để chuyển sang ra hoa (sinh sản hữu tính) phụ thuộc đoạn tối liên tục dài nhất, trong hai lịch cùng chiếu 6 giờ ở hình trên, lịch nào tạo đoạn tối dài nhất ngắn hơn và ngắn hơn bao nhiêu?',
              'Linking Plant Responses and Reproduction (Science 7): since light-response flowering (sexual reproduction) depends on the longest unbroken dark span, which 6-h plan above gives a shorter max dark span and by how much?'
            ),
            options: [
              { text: q('Lịch B ngắn hơn 3 giờ', 'Plan B is 3 h shorter'), correct: true, feedback: q('Chính xác! Lịch A còn đoạn tối liền mạch 6 giờ; Lịch B chia tối thành hai đoạn 3 giờ nên ngắn hơn 6 − 3 = 3 giờ.', 'Correct! Plan A leaves 6 h unbroken dark; Plan B splits it into two 3 h spans, 6 − 3 = 3 h shorter.') },
              { text: q('Lịch A ngắn hơn 3 giờ', 'Plan A is 3 h shorter'), feedback: q('Lịch A để nguyên đoạn tối 6 giờ từ 00:00 đến 06:00, dài hơn đoạn tối 3 giờ của Lịch B.', 'Plan A leaves 6 h dark from 00:00 to 06:00, longer than Plan B’s 3 h spans.') },
              { text: q('Lịch B ngắn hơn 6 giờ', 'Plan B is 6 h shorter'), feedback: q('Lịch B vẫn còn đoạn tối dài nhất là 3 giờ, nên chênh lệch là 6 − 3 = 3 giờ chứ không phải 6 giờ.', 'Plan B still has a 3 h max dark span, so the difference is 6 − 3 = 3 h, not 6 h.') },
              { text: q('Hai lịch tối bằng nhau', 'Both have equal dark'), feedback: q('Cùng tổng 6 giờ đèn nhưng vị trí giữa đêm của Lịch B cắt đôi khoảng tối tốt hơn nhiều.', 'Same 6 h total, yet placing the lamp across midnight in Plan B cuts the dark span in half.') }
            ],
            explain: q('Lịch A có đoạn tối dài nhất 6 giờ; Lịch B chia thành hai đoạn 3 giờ nên ngắn hơn 3 giờ.', 'Plan A leaves 6 h max dark; Plan B splits it into two 3 h spans, 3 h shorter.')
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
              'Xem biểu đồ số liệu giả định về số nụ trung bình trên một trụ theo số giờ chiếu đèn mỗi đêm (8, 9, 10 giờ). Để vừa đạt nhiều nụ vừa tránh lãng phí điện, nhà vườn nên chọn mức nào?',
              'Look at the sample chart of average buds per post for 8, 9, and 10 lighting hours per night. To get plenty of buds without wasting power, which option is best?'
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
              'Giả sử một vườn thanh long ở Tiền Giang bật đèn từ 21:00 đến 05:00 sáng hôm sau, có ngắt nghỉ 30 phút lúc nửa đêm (00:00–00:30) theo quy trình trên Tạp chí VAAS 12(73)/2016 (tr. 66). Hỏi tổng thời gian đèn bật sáng thực tế là bao nhiêu giờ?',
              'Suppose a dragon fruit farm in Tien Giang runs lamps from 21:00 to 05:00, with a 30-minute break at midnight (00:00–00:30) per VAAS Journal 12(73)/2016 (p. 66). How many actual hours were the lamps on?'
            ),
            answer: 7.5,
            tolerance: 0,
            unit: q('giờ', 'hours'),
            wrongFeedback: q('Từ 21:00 đến 05:00 là 8 giờ; trừ 0,5 giờ (30 phút) nghỉ giữa đêm còn 7,5 giờ.', 'From 21:00 to 05:00 is 8 h; subtracting the 0.5-h (30-min) break leaves 7.5 h.'),
            explain: q('8 − 0,5 = 7,5 giờ bật sáng thực tế (khớp tổng 7 giờ 30 phút trong quy trình tại Tiền Giang, Tạp chí VAAS 12(73)/2016, tr. 66).', '8 − 0.5 = 7.5 actual lit hours (matching the 7 h 30 min Tien Giang procedure in VAAS Journal 12(73)/2016, p. 66).')
          },
          {
            id: 'b7dl-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Theo kết quả của Trung tâm Nghiên cứu và Phát triển Cây Thanh Long Bình Thuận (trích trên Tạp chí VAAS 12(73)/2016), nếu vườn đổi toàn bộ bóng sợi đốt 60 W sang bóng compact 20 W với cùng số giờ chiếu mỗi đêm, điều gì sẽ xảy ra?',
              'Per the Binh Thuan Dragon Fruit Research Center (cited in VAAS Journal 12(73)/2016), if a farm switches 60 W incandescent bulbs to 20 W compact lamps for the same nightly hours, what happens?'
            ),
            options: [
              { text: q('Giảm một nửa lượng điện, số nụ ra hoa tăng gấp đôi.', 'Cuts power by half while flower buds double.'), feedback: q('20 W chỉ bằng 1/3 của 60 W nên tiết kiệm được 2/3 điện, còn mức ra hoa là tương đương nhau.', '20 W is 1/3 of 60 W (saving 2/3 power), and flowering results are comparable.') },
              { text: q('Giảm hai phần ba lượng điện, hiệu quả ra hoa tương đương.', 'Cuts power by two thirds with comparable flowering.'), correct: true, feedback: q('Chính xác! Giảm từ 60 W xuống 20 W tiết kiệm (60 − 20) / 60 = 2/3 lượng điện mà vẫn kích thích ra hoa tương đương.', 'Correct! Dropping from 60 W to 20 W saves (60 − 20) / 60 = 2/3 of electricity with comparable flowering.') },
              { text: q('Giảm một phần tư lượng điện nhưng cây không ra hoa nữa.', 'Cuts power by a quarter but plants stop flowering.'), feedback: q('Kết quả tại Bình Thuận cho thấy bóng compact 20 W giảm 2/3 điện năng và cho hiệu quả ra hoa tương đương bóng 60 W.', 'Binh Thuan results showed 20 W compact lamps cut power by 2/3 with comparable flowering to 60 W.') },
              { text: q('Giữ nguyên lượng điện tiêu thụ vì số giờ chiếu không đổi.', 'Keeps power use unchanged because lighting hours stay equal.'), feedback: q('Cùng số giờ chiếu nhưng công suất giảm còn 1/3 (20 W so với 60 W) nên điện năng giảm 2/3.', 'Same hours at 1/3 wattage (20 W vs 60 W) cuts electricity use by 2/3.') }
            ],
            explain: q('(60 − 20) / 60 = 2/3 lượng điện năng được tiết kiệm khi dùng bóng compact 20 W mà hiệu quả ra hoa vẫn tương đương.', '(60 − 20) / 60 = 2/3 of electricity is saved with 20 W compact lamps while keeping comparable flowering.')
          },
          {
            id: 'b7dl-p6',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Giả sử một đợt chong đèn kéo dài 15 đêm, mỗi đêm bật từ 20:30 đến 05:30 sáng hôm sau. An lấy 20,5 − 5,5 = 15 giờ/đêm rồi nhân 15 đêm được 225 giờ. An sai ở đâu và tổng đúng là bao nhiêu?',
              'Suppose a lighting cycle lasts 15 nights from 20:30 to 05:30. An computes 20.5 − 5.5 = 15 h/night × 15 = 225 h. What is An’s error and the true total?'
            ),
            options: [
              { text: q('Trừ ngược qua nửa đêm; đúng là 9 giờ/đêm và tổng 135 giờ.', 'Subtracted across midnight; true rate is 9 h/night and 135 h total.'), correct: true, feedback: q('Chính xác! Tách tại 00:00 được (24 − 20,5) + 5,5 = 3,5 + 5,5 = 9 giờ/đêm, nên 15 × 9 = 135 giờ.', 'Correct! Splitting at 00:00 gives (24 − 20.5) + 5.5 = 9 h/night, so 15 × 9 = 135 hours.') },
              { text: q('Tính đúng 15 giờ/đêm nhưng nhân nhầm; tổng đúng là 210 giờ.', 'Got 15 h/night right but mis-multiplied; true total is 210 h.'), feedback: q('20:30 đến 05:30 qua nửa đêm chỉ dài 9 giờ/đêm chứ không phải 15 giờ/đêm, nên 15 × 9 = 135 giờ.', '20:30 to 05:30 across midnight is only 9 h/night, not 15 h/night, so 15 × 9 = 135 h.') },
              { text: q('Cộng dư 1 giờ mỗi đêm; đúng là 14 giờ/đêm và tổng 210 giờ.', 'Added an extra hour nightly; true rate is 14 h/night and 210 h total.'), feedback: q('Khi qua nửa đêm phải tách tại 00:00: (24 − 20,5) + 5,5 = 9 giờ/đêm, 15 đêm là 135 giờ.', 'Across midnight you must split at 00:00: (24 − 20.5) + 5.5 = 9 h/night, 15 nights is 135 h.') },
              { text: q('Đếm thừa 1 giờ ở mốc 00:00; đúng là 10 giờ/đêm và 150 giờ.', 'Counted midnight twice; true rate is 10 h/night and 150 h total.'), feedback: q('Từ 20:30 đến 00:00 là 3,5 giờ, cộng 5,5 giờ sau 00:00 bằng đúng 9 giờ/đêm, 15 đêm là 135 giờ.', '20:30 to 00:00 is 3.5 h plus 5.5 h after midnight equals 9 h/night, so 15 nights is 135 h.') }
            ],
            explain: q('Qua nửa đêm phải tách tại 00:00: (24 − 20,5) + 5,5 = 9 giờ/đêm; 15 đêm là 15 × 9 = 135 giờ.', 'Across midnight, split at 00:00: (24 − 20.5) + 5.5 = 9 h/night; 15 nights is 15 × 9 = 135 hours.')
          }
        ]
      },
      /* Luật 61, 59, 72, 82 (Vòng 3): apply đổi a2 sang điều chỉnh số đêm theo mùa lạnh, không lặp đoạn tối hay widget */
      apply: {
        intro: q('Vận dụng kiến thức về chu kì sáng–tối, số đêm chiếu theo mùa và công suất đèn để xử lý tình huống thực tế ở vườn thanh long.', 'Apply photoperiod cues, seasonal lighting nights, and lamp wattage to real dragon fruit farm decisions.'),
        questions: [
          {
            id: 'b7dl-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử một vườn thanh long đang chong đèn tới đêm thứ 6 thì gặp sự cố mất điện liền 4 đêm liên tiếp rồi mới bật lại. Điều gì dễ xảy ra nhất với đợt ra nụ này?',
              'Suppose a dragon fruit farm reaches night 6 of lighting when a power outage lasts 4 consecutive nights before lamps resume. What is most likely to happen to bud formation?'
            ),
            options: [
              { text: q('Cây vẫn ra nụ bình thường vì 4 đêm tối không làm mất tín hiệu cũ.', 'Plants still bud normally since 4 dark nights do not erase prior cues.'), feedback: q('Mất điện liền 4 đêm làm đứt quãng chuỗi tín hiệu ngắt đêm liên tục nên vườn khó phân hóa nụ đều.', 'Four consecutive dark nights interrupt the unbroken cue chain, reducing or delaying bud formation.') },
              { text: q('Quá trình tích lũy tín hiệu bị gián đoạn nên vườn ra nụ ít hoặc chậm.', 'Signal accumulation is disrupted, so the farm forms fewer or late buds.'), correct: true, feedback: q('Chính xác! Vì cây cần tín hiệu ngắt đêm liên tiếp nhiều đêm, gián đoạn 4 đêm làm giảm hiệu quả phân hóa mầm hoa.', 'Correct! Because plants need consecutive night-break cues, a 4-night gap weakens or delays bud induction.') },
              { text: q('Đợt ra nụ vẫn đạt đúng tiến độ vì 6 đêm đầu đã đủ hoàn toàn cho vụ.', 'Bud formation stays on schedule since the first 6 nights are enough.'), feedback: q('Thực tế cần khoảng 12–18 đêm liên tiếp tùy mùa; 6 đêm chưa đủ để hoàn tất phân hóa mầm hoa.', 'Field practice usually needs 12–18 consecutive nights by season; 6 nights are not yet enough.') },
              { text: q('Chỉ cần bật bù thêm 4 giờ vào đêm thứ 11 là bù đủ 4 đêm mất điện.', 'Just add 4 extra hours on night 11 to make up for 4 outage nights.'), feedback: q('Tín hiệu phân hóa nụ cần lặp lại từng đêm chứ không thể dồn giờ bù vào một đêm duy nhất.', 'Flowering cues must repeat night by night and cannot be banked into one extra-long night.') }
            ],
            explain: q('Cây cần tích lũy tín hiệu ngắt đêm liên tục nhiều đêm; mất điện liền 4 đêm làm gián đoạn quá trình phân hóa mầm hoa.', 'Plants need continuous night-break cues over consecutive nights; a 4-night outage disrupts bud induction.')
          },
          {
            id: 'b7dl-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Theo khuyến nông Bình Thuận, vào các tháng trời lạnh (tháng 11–12), vườn thường phải chong đèn lâu hơn (tới 16–18 đêm) so với đầu vụ ấm (12–14 đêm). Giả sử giữa tháng 12 trời lạnh, đến đêm thứ 12 vườn chưa thấy nụ nhú đều. Nhà vườn nên làm gì?',
              'Per Binh Thuan extension guides, cooler months (Nov–Dec) often need longer lighting (16–18 nights) than warmer early-season months (12–14 nights). Suppose in cool mid-December buds have not emerged evenly by night 12. What should the grower do?'
            ),
            options: [
              { text: q('Tắt đèn ngay vì đã đạt đúng mốc tối thiểu 12 đêm của khuyến nông.', 'Stop lighting immediately since the 12-night minimum has been met.'), feedback: q('Mốc 12 đêm thường chỉ đủ khi thời tiết ấm; trời lạnh tháng 12 cây chậm phân hóa nụ hơn nên cần theo dõi và chong thêm.', '12 nights usually fits warmer weather; in cool December buds form slower, so monitor and extend within 16–18 nights.') },
              { text: q('Theo dõi đầu cành và tiếp tục chong thêm trong khung 16–18 đêm.', 'Check stem tips and keep lighting within the 16–18 night window.'), correct: true, feedback: q('Chính xác! Trời lạnh làm quá trình phân hóa mầm hoa chậm hơn, nên nhà vườn theo dõi nụ và kéo dài đợt chong tới khoảng 16–18 đêm.', 'Correct! Cooler temperatures slow bud induction, so monitoring stems and continuing into the 16–18 night range is appropriate.') },
              { text: q('Treo gấp đôi số bóng đèn để cây ra nụ ngay trong 2 đêm tới.', 'Double the bulbs so buds form within the next 2 nights.'), feedback: q('Thêm bóng không rút ngắn số đêm cần chong; cây vẫn cần chong đủ số đêm theo khảo nghiệm.', 'More bulbs do not shorten the nights needed; the plant still needs the full number of lit nights from trials.') },
              { text: q('Bón thật nhiều phân đạm để thúc cành ra nụ nhanh hơn.', 'Apply lots of nitrogen to push stems to bud faster.'), feedback: q('Bỏ khô cây và tắt đèn sớm khi nụ chưa nhú sẽ làm lỡ cả đợt hoa trái vụ; cần giữ ẩm hợp lý và chong thêm đêm.', 'Stopping water and lamps before buds appear wastes the cycle; keep moderate moisture and continue lighting.') }
            ],
            explain: q('Trời lạnh làm cây chậm phân hóa mầm hoa hơn nên cần theo dõi đầu cành và kéo dài đợt chong trong khung 16–18 đêm.', 'Cool weather slows bud induction, so growers monitor stems and extend lighting within the 16–18 night window.')
          },
          {
            id: 'b7dl-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Lan nói: "Cứ treo bóng sợi đốt thật mạnh loại 100 W và bật suốt cả đêm thì cây quang hợp mạnh nhất và chắc chắn ra nhiều hoa gấp đôi." Nhận định của Lan sai ở điểm nào?',
              'Lan says: "Hang high-wattage 100 W incandescent bulbs all night so plants photosynthesize hardest and double their flowers." Where is Lan’s mistake?'
            ),
            options: [
              { text: q('Cây ra hoa nhờ ngắt đêm đúng lịch, không phụ thuộc công suất quá lớn.', 'Flowering relies on dark-breaking timing, not huge bulb wattage.'), correct: true, feedback: q('Chính xác! Quá trình tạo nụ phụ thuộc thời gian và phổ ánh sáng thích hợp chứ không phải công suất đèn càng lớn hoa càng nhiều.', 'Correct! Bud induction depends on timing and suitable light spectrum, not maximum bulb wattage.') },
              { text: q('Bóng 100 W không tạo được nụ vì chỉ bóng compact mới kích thích hoa.', '100 W bulbs cannot induce buds because only compact lamps trigger blooms.'), feedback: q('Bóng sợi đốt vẫn kích thích được ra hoa nhưng tốn điện và tỏa nhiều nhiệt; bóng compact công suất nhỏ đã đủ hiệu quả.', 'Incandescent bulbs can induce buds, yet waste power and heat; lower-wattage compact lamps already work well.') },
              { text: q('Bật đèn suốt đêm làm cây ngừng hô hấp hoàn toàn nên không đậu quả.', 'All-night lamps stop plant respiration completely so no fruit can set.'), feedback: q('Cây vẫn hô hấp suốt ngày đêm; lỗi của Lan là nghĩ đèn đêm thay quang hợp ban ngày và công suất càng lớn hoa càng gấp đôi.', 'Plants respire day and night; Lan’s error is thinking huge wattage doubles flowers via night photosynthesis.') },
              { text: q('Thanh long là cây ngày ngắn nên cứ có ánh đèn ban đêm là hoa ngừng nở.', 'Dragon fruit is a short-day plant, so night lighting stops flowering.'), feedback: q('Ngược lại, thanh long là cây ngày dài nên thắp đèn phá vỡ đêm dài giúp cây ra hoa.', 'The opposite—dragon fruit is a long-day plant, so breaking long nights promotes flowering.') }
            ],
            explain: q('Đèn đêm gửi tín hiệu ngắt đêm dài chứ không thay quang hợp ban ngày; bóng compact công suất phù hợp đã đủ hiệu quả.', 'Night lamps send a photoperiod cue rather than replacing daytime photosynthesis; suitable compact lamps work effectively.')
          },
          {
            id: 'b7dl-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Theo khuyến nông Bình Thuận, một đợt chong đèn thường kéo dài 12–18 đêm tùy giống và thời tiết. Giả sử đến đêm thứ 14, vườn nhà chú Tư đã thấy nụ hoa nhú đều trên hầu hết các cành. Chú Tư nên làm gì tiếp theo?',
              'Per Binh Thuan extension guides, a lighting cycle lasts 12–18 nights by variety and weather. Suppose by night 14, Uncle Tu’s farm already has buds emerging evenly on most stems. What should he do next?'
            ),
            options: [
              { text: q('Ngừng chong đèn và chuyển sang chăm sóc, tưới nước để nuôi nụ lớn.', 'Stop night lighting and shift to watering and care to grow the buds.'), correct: true, feedback: q('Chuẩn xác! Khi nụ đã nhú đều tức là cây đã hoàn tất phân hóa mầm hoa; lúc này dừng đèn và tập trung chăm nụ.', 'Spot on! Even bud emergence means induction is complete; stop lighting and focus on watering and caring for buds.') },
              { text: q('Tiếp tục chong thêm tới đủ 18 đêm theo khung tối đa để nụ ra dày hơn.', 'Keep lighting to the 18-night max so even more buds emerge on stems.'), feedback: q('Khi nụ đã nhú đều trên hầu hết các cành thì chong thêm chỉ tốn điện và có thể làm nụ yếu, cần tắt đèn chăm nụ.', 'Once buds emerge evenly on most stems, extra lighting wastes power and can stress buds; stop and care for them.') },
              { text: q('Giảm chiếu xuống 4 giờ/đêm suốt hai tuần nữa để nuôi nụ lớn nhanh hơn.', 'Cut lighting to 4 h/night for two more weeks to help buds grow faster.'), feedback: q('Từ lúc nhú nụ đến nở hoa, cây quang hợp nhờ nắng ban ngày và cần tưới bón hợp lý, không cần tiếp tục chong đèn.', 'Once buds appear, daytime sunlight and proper watering grow them—extra night lighting is unnecessary.') },
              { text: q('Ngừng tưới nước hoàn toàn trong hai tuần tiếp theo để nụ không bị rụng.', 'Stop watering completely for the next two weeks so the buds do not drop.'), feedback: q('Giai đoạn nuôi nụ và hoa rất cần đủ ẩm và dinh dưỡng hợp lý, không được bỏ khô cây.', 'Developing buds and flowers need steady moisture and nutrients rather than drying out.') }
            ],
            explain: q('Khi nụ đã nhú đều trên cành (trong khoảng 12–18 đêm), nhà vườn ngừng chong đèn để chuyển sang giai đoạn chăm sóc nuôi nụ và quả.', 'Once buds emerge evenly on stems (within 12–18 nights), growers stop lighting and shift to caring for buds and fruit.')
          }
        ],
        mission: q(
          'Hôm nay con hãy xem đồng hồ mặt trời lặn và mọc ở địa phương mình, rồi thử tính độ dài ban đêm hiện tại và tìm khung 8 giờ đặt cân ở giữa đêm.',
          'Today check local sunset and sunrise times, calculate tonight’s total darkness, and find the 8-hour window centered at the midpoint of the night.'
        )
      },
      review: {
        cards: [
          { id: 'b7dl-r1', front: q('Thanh long là cây ngày dài hay cây ngày ngắn?', 'Is dragon fruit a long-day or short-day plant?'), back: q('Thanh long là cây ngày dài; nó ra hoa tự nhiên vào mùa ngày dài và cần ngắt đêm dài vào mùa trái vụ.', 'Dragon fruit is a long-day plant; it blooms naturally in long-day seasons and needs night-break lighting off-season.') },
          { id: 'b7dl-r2', front: q('Trong việc chong đèn thanh long, yếu tố nào quan trọng hơn tổng số giờ bật đèn?', 'In dragon fruit lighting, what matters more than total lamp hours alone?'), back: q('Độ dài của đoạn tối liền mạch dài nhất trong đêm và việc chiếu lặp lại đủ nhiều đêm liên tiếp.', 'The length of the longest unbroken dark span and lighting consistently over consecutive nights.') },
          { id: 'b7dl-r3', front: q('Cách tính số giờ đèn bật qua nửa đêm (ví dụ 21:00 đến 04:00)?', 'How do you calculate lamp hours across midnight (e.g., 21:00 to 04:00)?'), back: q('Tách tại mốc 00:00: (24 − 21) + 4 = 3 + 4 = 7 giờ.', 'Split at 00:00: (24 − 21) + 4 = 3 + 4 = 7 hours.') },
          { id: 'b7dl-r4', front: q('Theo Trung tâm Nghiên cứu Thanh Long Bình Thuận (trích trên VAAS 12(73)/2016), đổi bóng sợi đốt 60 W sang compact 20 W tiết kiệm mấy phần điện?', 'Per the Binh Thuan Dragon Fruit Research Center (cited in VAAS 12(73)/2016), switching 60 W incandescent to 20 W compact saves what fraction of electricity?'), back: q('Tiết kiệm 2/3 lượng điện năng (40 W / 60 W) trong khi hiệu quả ra hoa tương đương.', 'Saves 2/3 of electricity (40 W / 60 W) while achieving similar flowering.') },
          { id: 'b7dl-r5', front: q('Vì sao nói "thắp đèn ban đêm để cây quang hợp tạo quả" là ngộ nhận?', 'Why is "night lamps replace daytime photosynthesis" a misconception?'), back: q('Ánh đèn đêm chủ yếu gửi tín hiệu phá vỡ đêm dài kích thích hormone ra hoa; quang hợp chính vẫn nhờ nắng ban ngày.', 'Night lamps mainly send a dark-breaking cue for flowering hormones; daytime sunlight drives photosynthesis.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
