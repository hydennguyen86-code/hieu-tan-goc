/* s3-ruler-catch - Bắt thước rơi: con phản ứng nhanh cỡ nào? (Liên môn TNXH 3 Cơ quan thần kinh x Toán 3 Đo độ dài cm, mm).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All ruler catch measurements (cm, mm) are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Nam catches at 13 cm vs Binh catches at 22 cm (assumed) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="236" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(102, 40, 'Nam: 13 cm', 'Nam: 13 cm', 19, BLUE) +
    '<rect x="86" y="88" width="32" height="120" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    seg(74, 156, 130, 156, BLUE, 4) +
    F(102, 232, '13 cm', BLUE, 20) +
    '<rect x="208" y="12" width="180" height="236" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(298, 40, 'Bình: 22 cm', 'Binh: 22 cm', 19, RED) +
    '<rect x="282" y="88" width="32" height="120" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    seg(270, 120, 326, 120, RED, 4) +
    F(298, 232, '22 cm', RED, 20), 262);

  /* Why figure 1: Eye -> Brain -> Hand + 14 cm 5 mm = 145 mm */
  var picChain = card(
    '<rect x="12" y="12" width="376" height="114" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 42, 'Mắt thấy → Não lệnh → Tay bắt', 'Eyes see → Brain → Hand', 18, BLUE) +
    B(200, 92, 'Đường tin mất thời gian ngắn', 'Signal takes a brief moment', 18, INK) +
    '<rect x="12" y="138" width="376" height="114" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 168, 'Đổi 1 cm = 10 mm để đọc đủ', 'Use 1 cm = 10 mm to read all', 18, ORANGE) +
    F(200, 228, '14 cm 5 mm = 145 mm', INK, 20), 266);

  /* Why figure 2: Assumed 3 alert trials of Nam vs sleepy */
  var picTable = card(
    '<rect x="10" y="10" width="380" height="260" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 32, '3 lượt của Nam (giả sử)', 'Nam 3 trials (assumed)', 18, BLUE) +
    seg(10, 64, 390, 64, BLUE, 2) + seg(10, 114, 390, 114, '#cbd5e1', 1.5) +
    seg(10, 164, 390, 164, '#cbd5e1', 1.5) + seg(10, 214, 390, 214, '#cbd5e1', 1.5) +
    seg(210, 64, 210, 270, '#cbd5e1', 1.8) +
    B(110, 84, 'L1 · Tỉnh táo', 'T1 · Alert', 18, INK) + F(300, 96, '152 mm', INK, 19) +
    B(110, 134, 'L2 · Nhanh nhất', 'T2 · Fastest', 18, GREEN) + F(300, 146, '126 mm', GREEN, 20) +
    B(110, 184, 'L3 · Tỉnh táo', 'T3 · Alert', 18, INK) + F(300, 196, '140 mm', INK, 19) +
    B(110, 234, 'Lúc buồn ngủ', 'When sleepy', 18, RED) + F(300, 246, '214 mm', RED, 20), 282);

  /* Connect figure: zoomed ruler 11 cm -> 12 cm (240 px = 10 mm, a mm tick every 24 px), catch mark at 11 cm 3 mm; Eye -> Brain -> Hand */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="202" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Mắt thấy → ? → Tay bắt', 'Eyes → ? → Hand catch', 18, BLUE) +
    '<rect x="44" y="94" width="312" height="40" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    seg(80, 94, 80, 134, '#78350f', 2.5) + seg(320, 94, 320, 134, '#78350f', 2.5) +
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return seg(80 + k * 24, 94, 80 + k * 24, k === 5 ? 120 : 110, '#78350f', 1.8); }).join('') +
    seg(152, 82, 152, 144, RED, 4) +
    F(80, 164, '11 cm', '#78350f', 19) + F(152, 164, '+3 mm', RED, 19) + F(320, 164, '12 cm', '#78350f', 19) +
    B(200, 186, 'Vạch bắt: 11 cm 3 mm (giả sử)', 'Catch: 11 cm 3 mm (assumed)', 18, INK), 226);

  /* Apply figure: Minh's 4 trials (morning vs late night, assumed) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="226" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 36, 'Bảng đo của Minh (giả sử)', 'Minh reaction log (assumed)', 18, GREEN) +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 154, 388, 154, '#cbd5e1', 1.5) +
    seg(200, 70, 200, 238, '#cbd5e1', 1.8) +
    B(106, 94, 'Sáng (tỉnh táo)', 'Morning (alert)', 18, GREEN) +
    F(106, 140, 'L1: 132 mm', INK, 19) + F(106, 198, 'L2: 124 mm', GREEN, 20) +
    B(294, 94, 'Tối (buồn ngủ)', 'Night (sleepy)', 18, RED) +
    F(294, 140, 'L3: 178 mm', INK, 19) + F(294, 198, 'L4: 186 mm', RED, 20), 252);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'BẮT THƯỚC RƠI & ĐO ĐỘ DÀI', 'RULER CATCH & LENGTH', { size: 22, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + B(122, 140, 'Đường thần kinh', 'Nerve pathway', 22, BLUE) +
      B(122, 196, 'Mắt thấy thước', 'Eyes see drop', 22, INK) +
      B(122, 252, 'Não lệnh tay bắt', 'Brain tells hand', 22, GREEN);
    s += cell(245, 100, ORANGE) + B(357, 140, 'Đổi cm sang mm', 'Convert cm to mm', 22, ORANGE) +
      B(357, 196, '1 cm = 10 mm', '1 cm = 10 mm', 22, INK) +
      B(357, 252, 'Không bỏ phần mm', 'Keep extra mm', 22, RED);
    s += cell(10, 322, GREEN) + B(122, 362, 'So nhanh – chậm', 'Compare speed', 22, GREEN) +
      B(122, 418, 'Số mm nhỏ: nhanh', 'Smaller mm = fast', 22, GREEN) +
      B(122, 474, 'Trừ tìm độ chênh', 'Subtract for gap', 22, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Giữ não tỉnh táo', 'Stay alert', 22, PURPLE) +
      B(357, 418, 'Ngủ đủ sẽ nhanh', 'Sleep boosts speed', 22, GREEN) +
      B(357, 474, 'Thả bất ngờ ở 0', 'Surprise drop at 0', 22, INK);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Số cm lớn KHÔNG phải nhanh hơn!', 'Bigger cm is NOT faster!', 22, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpNerve = card(B(200, 64, 'Mắt thấy, não lệnh, tay bắt', 'Eyes see, brain orders, hand catches', 18, BLUE) +
    B(200, 134, 'Tín hiệu cần thời gian đi', 'Signals need time to travel', 18, INK), 210);
  var kpMm = card(B(200, 64, 'Đổi 1 cm bằng 10 mm', 'Convert 1 cm to 10 mm', 18, ORANGE) +
    B(200, 134, 'Đọc đủ cả vạch mm lẻ', 'Read every extra mm tick', 18, INK), 210);
  var kpSmall = card(B(200, 64, 'Số mm càng nhỏ càng nhanh', 'Smaller mm means faster catch', 18, GREEN) +
    B(200, 134, 'Thước rơi ngắn là bắt sớm', 'Shorter fall means earlier catch', 18, INK), 210);
  var kpSleep = card(B(200, 64, 'Ngủ đủ giúp phản ứng nhanh', 'Good sleep keeps reactions sharp', 18, PURPLE) +
    B(200, 134, 'Buồn ngủ làm vạch trôi dài', 'Sleepiness makes marks slide far', 18, INK), 210);

  KL.registerLesson({
    id: 's3-ruler-catch',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Thả chiếc thước 30 cm rồi bắt lại: số cm lớn hơn là nhanh hay chậm, và vì sao buồn ngủ lại bắt chậm hơn?',
      en: 'Drop a 30 cm ruler and catch it: is a bigger mark faster or slower, and why does sleepiness slow you down?'
    },

    terms: [
      { vi: 'phản ứng', en: 'reaction', note: { vi: 'hoạt động cơ thể đáp lại tín hiệu sau khi mắt thấy và não ra lệnh', en: 'body response after eyes see a signal and the brain sends an order' } },
      { vi: 'mi-li-mét (mm)', en: 'millimetre (mm)', note: { vi: 'đơn vị đo độ dài nhỏ, 1 cm = 10 mm giúp đọc vạch chính xác', en: 'small length unit with 1 cm = 10 mm for precise ruler reading' } },
      { vi: 'vạch bắt', en: 'catch mark', note: { vi: 'số đo ngay mép ngón tay giữ được chiếc thước đang rơi', en: 'the ruler mark where your fingers stop the falling ruler' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'TNXH 3 Bài 22: Cơ quan thần kinh', en: 'Nature & Society 3: the nervous system' },
        url: 'https://www.youtube.com/watch?v=eRosQ4mpxiU' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Toán 3 Bài 30: Mi-li-mét', en: 'Maths 3: millimetres' },
        url: 'https://www.youtube.com/watch?v=tXvncUQJp5g' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-18',
        title: { vi: 'Toán 3: Mi-li-mét (tiết 1)', en: 'Maths 3: millimetres (part 1)' },
        url: 'https://www.youtube.com/watch?v=8-U6FCOHa1Y' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm bắt thước rơi cho thiếu nhi (tiếng Anh)', en: 'Ruler drop reaction time experiment for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('ruler drop reaction time experiment for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc vạch cm và mm trên thước kẻ (tiếng Anh)', en: 'Reading ruler cm and mm grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading ruler cm and mm for grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nam và Bình chơi trò thả thước 30 cm bất ngờ (giả sử). Nam bắt ở vạch 13 cm, còn Bình bắt ở vạch 22 cm. Bình reo: "Số tớ lớn hơn nên tớ nhanh hơn!"',
          en: 'Nam and Binh play a surprise 30 cm ruler-drop game (assumed). Nam catches at 13 cm and Binh at 22 cm. Binh cheers: "My number is bigger so I am faster!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Hai thước 30 cm giả sử: Nam bắt ở 13 cm, Bình bắt ở 22 cm.', en: 'Two assumed 30 cm rulers: Nam catches at 13 cm, Binh at 22 cm.' }
        },
        prompt: { vi: 'Theo con, ai phản ứng nhanh hơn trong hai bạn?', en: 'Who reacted faster between the two friends?' },
        options: [
          { text: { vi: 'Bình nhanh hơn vì 22 lớn hơn 13', en: 'Binh is faster since 22 beats 13' } },
          { text: { vi: 'Hai bạn nhanh bằng nhau vì cùng thước', en: 'Both are equal using the same ruler' } },
          { text: { vi: 'Nam nhanh hơn vì thước rơi ngắn hơn', en: 'Nam is faster with a shorter fall' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Nam nhanh hơn!** Vạch 0 cm ở đầu dưới: thước mới rơi 13 cm tay Nam đã bắt kịp, còn của Bình trôi tới 22 cm mới dừng.',
          en: '**Nam is faster!** 0 cm starts at the bottom: Nam caught it after 13 cm, while Binh’s ruler slipped to 22 cm.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn lượt Tỉnh táo hoặc Buồn ngủ (số đo giả sử), bấm "Bắt!" để xem vạch cm + mm rồi hoàn thành hai nhiệm vụ.',
          en: 'Pick Alert or Sleepy mode (assumed marks), press "Catch!" to reveal the cm + mm mark, then complete both tasks.'
        },
        widget: 's3-ruler-catch/ruler-drop',
        tasks: [
          { id: 'try-alert', auto: true, text: { vi: 'Bấm bắt ít nhất 2 lượt ở chế độ Tỉnh táo.', en: 'Catch at least 2 trials in Alert mode.' } },
          { id: 'try-tired', auto: true, text: { vi: 'Chuyển sang chế độ Buồn ngủ và bấm bắt để so vạch.', en: 'Switch to Sleepy mode and catch to compare the mark.' } },
          { id: 'check-read', auto: true, text: { vi: 'Đổi đúng số đo Lượt 3 (13 cm 5 mm) sang mm.', en: 'Convert Trial 3 (13 cm 5 mm) to mm.' } },
          { id: 'check-faster', auto: true, text: { vi: 'Chọn đúng lần phản ứng nhanh hơn giữa 14 cm 2 mm và 20 cm 8 mm.', en: 'Pick the faster catch between 14 cm 2 mm and 20 cm 8 mm.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Mắt thấy thước rơi, não lệnh tay bóp. Đọc đủ cm và mm để đo chính xác.',
            en: 'Eyes see the ruler fall and the brain orders the hand. Read cm and mm accurately.'
          } },
          { type: 'chain', title: { vi: 'Đường thần kinh và bảng đo mm', en: 'Nerve pathway and mm table' }, items: [
            { svg: picChain, alt: { vi: 'Mắt thấy → não ra lệnh → tay bắt; đổi 14 cm 5 mm = 145 mm.', en: 'Eyes see → brain orders → hand catches; 14 cm 5 mm = 145 mm.' },
              text: { vi: 'Đổi **1 cm = 10 mm**, cộng phần vạch nhỏ: 145 mm.', en: 'Use **1 cm = 10 mm**, then add extra ticks: 145 mm.' } },
            { svg: picTable, alt: { vi: 'Bảng 3 lượt tỉnh táo giả sử của Nam: L1 152 mm, L2 nhanh nhất 126 mm, L3 140 mm, lúc buồn ngủ 214 mm.', en: 'Nam assumed 3 alert trials: T1 152 mm, T2 fastest 126 mm, T3 140 mm, sleepy 214 mm.' },
              text: { vi: 'Số **mm nhỏ là nhanh**; buồn ngủ làm vạch trôi tới 214 mm.', en: '**Smaller mm is faster**; sleepiness pushes the catch to 214 mm.' } }
          ] },
          { type: 'check', question: { id: 's3rc-c1', type: 'mcq',
            prompt: { vi: 'Ngón tay con bắt đúng vạch 16 cm 7 mm. Số đo đó bằng bao nhiêu mm?', en: 'Your fingers catch at 16 cm 7 mm. How many mm is that?' },
            options: [
              { text: { vi: '167 mm', en: '167 mm' }, correct: true, feedback: { vi: 'Đúng! 16 cm = 160 mm, cộng thêm 7 mm thành 167 mm.', en: 'Right! 16 cm = 160 mm, plus 7 mm makes 167 mm.' } },
              { text: { vi: '23 mm', en: '23 mm' }, feedback: { vi: 'Con cộng nhầm 16 + 7 rồi; phải đổi 16 cm = 160 mm trước.', en: 'You added 16 + 7; convert 16 cm = 160 mm first.' } },
              { text: { vi: '160 mm', en: '160 mm' }, feedback: { vi: '160 mm mới là 16 cm, con quên cộng 7 mm lẻ rồi.', en: '160 mm is only 16 cm; remember the extra 7 mm.' } },
              { text: { vi: '157 mm', en: '157 mm' }, feedback: { vi: '157 mm là 15 cm 7 mm, không phải 16 cm 7 mm.', en: '157 mm is 15 cm 7 mm, not 16 cm 7 mm.' } }
            ],
            explain: { vi: '16 cm = 160 mm, thêm 7 mm được 167 mm.', en: '16 cm = 160 mm, plus 7 mm equals 167 mm.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo đo công bằng:** Đặt sẵn hai ngón tay ở vạch **0 cm** và để bạn thả thước **bất ngờ**, không hô đếm trước.',
            en: '**Fair test tip:** Hold your fingers ready at **0 cm** and have your friend drop the ruler **by surprise**, without counting down.'
          } },
          { type: 'check', question: { id: 's3rc-c2', type: 'mcq',
            prompt: { vi: 'Vì sao khi buồn ngủ hoặc mệt mắt, vạch bắt thước thường trôi xuống số mm lớn hơn?', en: 'Why does the catch mark usually slide to a bigger mm number when you are sleepy?' },
            options: [
              { text: { vi: 'Bộ não xử lý tin và ra lệnh chậm hơn', en: 'The brain sends hand orders slower' }, correct: true, feedback: { vi: 'Chính xác! Não mệt nên đường truyền mắt → não → tay chậm lại, thước rơi dài hơn.', en: 'Exact! A tired brain slows the eye-to-hand signal, so the ruler falls farther.' } },
              { text: { vi: 'Chiếc thước tự nặng hơn vào buổi tối', en: 'The ruler gets much heavier at night' }, feedback: { vi: 'Khối lượng chiếc thước không đổi; chính phản ứng của cơ thể chậm đi khi buồn ngủ.', en: 'The ruler weight never changes; your body reaction slows when sleepy.' } },
              { text: { vi: 'Tay tự bắt mà không cần tới bộ não', en: 'The hand catches without brain help' }, feedback: { vi: 'Bắt thước cần mắt nhìn và não ra lệnh, nên buồn ngủ làm kết quả chậm đi rõ.', en: 'Catching needs eyes and brain, so sleepiness clearly slows it down.' } },
              { text: { vi: 'Vạch chia mm trên thước giãn dài ra', en: 'The mm ticks stretch wider apart' }, feedback: { vi: 'Vạch thước luôn cố định; thước rơi dài hơn là do tay bóp trễ hơn.', en: 'Ruler ticks never stretch; the longer fall comes from a slower pinch.' } }
            ],
            explain: { vi: 'Khi buồn ngủ, bộ não xử lý tín hiệu và gửi lệnh xuống tay chậm hơn nên thước kịp rơi đoạn dài hơn.', en: 'When sleepy, the brain processes signals and orders the hand slower, so the ruler falls farther.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đường thần kinh mắt-não-tay, đổi 1 cm = 10 mm, số mm nhỏ là nhanh, giữ não tỉnh táo.', en: 'Four-box map: eye-brain-hand pathway, 1 cm = 10 mm, smaller mm is faster, stay alert.' },
          caption: { vi: 'Tóm tắt cách đo và so tốc độ phản ứng bằng thước 30 cm.', en: 'Summary of measuring and comparing reaction speed with a 30 cm ruler.' }
        },
        keyPoints: [
          { svg: kpNerve, alt: { vi: 'Mắt thấy, não lệnh, tay bắt.', en: 'Eyes see, brain orders, hand catches.' },
            text: { vi: 'Mắt thấy, não lệnh, tay bắt.', en: 'Eyes see, brain orders, hand catches.' } },
          { svg: kpMm, alt: { vi: 'Đổi 1 cm bằng 10 mm.', en: 'Convert 1 cm to 10 mm.' },
            text: { vi: 'Đổi 1 cm bằng 10 mm.', en: 'Convert 1 cm to 10 mm.' } },
          { svg: kpSmall, alt: { vi: 'Số mm càng nhỏ càng nhanh.', en: 'Smaller mm means faster catch.' },
            text: { vi: 'Số mm càng nhỏ càng nhanh.', en: 'Smaller mm means faster catch.' } },
          { svg: kpSleep, alt: { vi: 'Ngủ đủ giúp phản ứng nhanh.', en: 'Good sleep keeps reactions sharp.' },
            text: { vi: 'Ngủ đủ giúp phản ứng nhanh.', en: 'Good sleep keeps reactions sharp.' } }
        ],
        links: [
          { lesson: 's3-nervous', note: { vi: 'Bài Cơ quan thần kinh giới thiệu não, tuỷ sống, dây thần kinh và thói quen ngủ đủ giấc.', en: 'Nervous system introduces brain, spinal cord, nerves, and healthy sleep habits.' } },
          { lesson: 'm3-measure', note: { vi: 'Bài Đo độ dài giúp con luyện đổi cm sang mm và đọc vạch bắt đầu từ 0.', en: 'Measuring length helps you practise cm-to-mm conversion and zero alignment.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3rc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Thước phóng to chỉ vạch 11 cm 3 mm kèm đường truyền mắt → dấu hỏi → tay.', en: 'Zoomed ruler at 11 cm 3 mm with the pathway Eyes → question mark → Hand.' }
            },
            prompt: { vi: 'Nhìn hình nối bài Thần kinh và Đo độ dài (giả sử). Vạch bắt bằng bao nhiêu mm và cơ quan nào ra lệnh cho tay bóp lại?', en: 'Look at the linked diagram (assumed). How many mm is the mark, and which organ orders the hand to pinch?' },
            options: [
              { text: { vi: '113 mm và bộ não gửi lệnh xuống tay', en: '113 mm and the brain orders the hand' }, correct: true, feedback: { vi: 'Chuẩn! 11 cm 3 mm = 113 mm, và bộ não xử lý tin từ mắt để ra lệnh cho tay.', en: 'Spot on! 11 cm 3 mm = 113 mm, and the brain orders the hand.' } },
              { text: { vi: '14 mm và tay tự bóp không cần não', en: '14 mm and hand pinches without brain' }, feedback: { vi: '11 + 3 = 14 là quên đổi cm sang mm, và bộ não luôn cần ra lệnh khi bắt thước.', en: '11 + 3 = 14 skips cm-to-mm conversion, and the brain is needed.' } },
              { text: { vi: '110 mm và đôi mắt trực tiếp bóp thước', en: '110 mm and the eyes pinch the ruler' }, feedback: { vi: '110 mm thiếu 3 mm lẻ, và mắt chỉ nhìn thấy chứ không bóp tay.', en: '110 mm misses 3 mm, and eyes only see.' } },
              { text: { vi: '131 mm và tim gửi lệnh xuống ngón tay', en: '131 mm and the heart orders fingers' }, feedback: { vi: 'Con viết ngược chữ số hàng chục và hàng đơn vị, và tim không điều khiển phản ứng.', en: 'You swapped the tens and units digits, and the heart does not control reactions.' } }
            ],
            explain: { vi: '11 cm 3 mm = 113 mm; bộ não nhận tin từ mắt và phát lệnh xuống cơ tay.', en: '11 cm 3 mm = 113 mm; the brain receives eye signals and orders the hand.' } },

          { id: 's3rc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Hà bắt được chiếc thước ở vạch 17 cm 6 mm (giả sử). Đổi số đo đó sang mi-li-mét (mm).', en: 'Ha catches the ruler at 17 cm 6 mm (assumed). Convert this mark to millimetres (mm).' },
            answer: 176, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 23, feedback: { vi: '17 + 6 = 23 là chưa đổi 17 cm = 170 mm.', en: '17 + 6 = 23 skips converting 17 cm = 170 mm.' } },
              { value: 170, feedback: { vi: '170 mm mới là 17 cm, nhớ cộng thêm 6 mm nữa.', en: '170 mm is just 17 cm; add the 6 mm too.' } }
            ],
            wrongFeedback: { vi: 'Đổi 17 cm = 170 mm rồi cộng thêm 6 mm.', en: 'Convert 17 cm = 170 mm, then add 6 mm.' },
            explain: { vi: '17 cm 6 mm = 170 mm + 6 mm = 176 mm.', en: '17 cm 6 mm = 170 mm + 6 mm = 176 mm.' } },

          { id: 's3rc-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Tùng bắt thước ở vạch 16 cm 3 mm nhưng chỉ ghi vào bảng "16 cm" và bỏ qua 3 mm. Cách ghi này có lỗi gì?', en: 'Tung catches at 16 cm 3 mm but writes only "16 cm", dropping 3 mm. What is the mistake?' },
            options: [
              { text: { vi: 'Mất phần mm nên dễ so nhầm lượt sát nhau', en: 'Loses mm and miscompares close trials' }, correct: true, feedback: { vi: 'Đúng! Ví dụ 16 cm 3 mm và 16 cm 8 mm đều bị ghi 16 cm dù chênh 5 mm.', en: 'Right! 16 cm 3 mm and 16 cm 8 mm both read 16 cm despite a 5 mm gap.' } },
              { text: { vi: 'Đo thước rơi bắt buộc ghi bằng đơn vị mét', en: 'Ruler marks must be written in metres' }, feedback: { vi: 'Thước dài 30 cm nên dùng cm và mm vừa nhất, không dùng mét.', en: 'A 30 cm ruler fits cm and mm best, not metres.' } },
              { text: { vi: 'Không sai vì 3 mm quá nhỏ để ảnh hưởng', en: 'No mistake since 3 mm is too tiny' }, feedback: { vi: 'Khi hai lượt đo sát nhau, 3 mm đủ quyết định lượt nào nhanh hơn.', en: 'When two trials are close, 3 mm can decide which is faster.' } },
              { text: { vi: 'Tùng phải cộng 16 + 3 thành 19 cm', en: 'Tung should add 16 + 3 to get 19 cm' }, feedback: { vi: '3 mm không phải 3 cm; đúng phải là 163 mm.', en: '3 mm is not 3 cm; the right total is 163 mm.' } }
            ],
            explain: { vi: 'Bỏ phần mm lẻ làm mất độ chính xác khi so sánh các lần bắt gần nhau.', en: 'Dropping the extra mm loses accuracy when comparing close catches.' } },

          { id: 's3rc-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử lúc tỉnh táo Lan bắt ở 128 mm. Sau khi xem điện thoại lâu mỏi mắt, Lan bắt ở 165 mm. Lần sau thước rơi dài hơn lần trước bao nhiêu mm?', en: 'Assume Lan catches at 128 mm when alert and 165 mm after long screen time. How many mm farther did the ruler fall?' },
            answer: 37, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 293, feedback: { vi: 'Tìm dài hơn bao nhiêu thì trừ: 165 − 128 = 37 mm.', en: 'Subtract 165 − 128 = 37 mm, do not add.' } },
              { value: 47, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 15 − 8 = 7, nhớ 1 nên 16 − 13 = 3.', en: 'Check the borrow: 15 − 8 = 7, borrow 1 so 16 − 13 = 3.' } }
            ],
            wrongFeedback: { vi: 'Lấy 165 trừ 128.', en: 'Subtract 128 from 165.' },
            explain: { vi: '165 − 128 = 37 (mm).', en: '165 − 128 = 37 mm.' } },

          { id: 's3rc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu người thả thước hô "1, 2, 3 thả!" thay vì thả bất ngờ thì kết quả đo sẽ thế nào?', en: 'If the dropper counts "1, 2, 3, drop!" instead of dropping by surprise, what happens to the test?' },
            options: [
              { text: { vi: 'Người bắt đoán trước nên kết quả bị lệch', en: 'Catcher guesses early and skews results' }, correct: true, feedback: { vi: 'Chuẩn! Phải thả bất ngờ để mắt thật sự thấy thước rơi rồi não mới ra lệnh.', en: 'Right! Surprise drops ensure the eyes truly see the fall first.' } },
              { text: { vi: 'Tiếng hô làm chiếc thước rơi chậm lại nhiều', en: 'Counting makes the ruler fall much slower' }, feedback: { vi: 'Tiếng hô không đổi tốc độ rơi của thước; nó chỉ làm bạn bắt đoán trước thời điểm.', en: 'Counting does not slow the ruler; it lets the catcher guess the timing.' } },
              { text: { vi: 'Kết quả chính xác hơn vì chuẩn bị kỹ hơn', en: 'Results get more accurate with warning' }, feedback: { vi: 'Đoán trước tạo ra số đo nhỏ giả tạo, không phản ánh tốc độ phản ứng thật.', en: 'Anticipation gives an artificially small mark, not true reaction speed.' } },
              { text: { vi: 'Thước đứng yên không rơi xuống được nữa', en: 'The ruler stops falling down altogether' }, feedback: { vi: 'Thước vẫn rơi bình thường, chỉ là phép đo không còn công bằng.', en: 'The ruler still falls; the test is just no longer fair.' } }
            ],
            explain: { vi: 'Thả bất ngờ mới đo đúng thời gian từ lúc mắt thấy thước rơi tới lúc tay bóp lại.', en: 'A surprise drop is required to measure real eye-to-hand reaction.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng đo phản ứng giả sử của Minh ở buổi sáng và tối muộn trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read Minh’s assumed morning and late-night reaction table above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng đo giả sử của Minh: Buổi sáng 132 mm, 124 mm; Tối muộn 178 mm, 186 mm.', en: 'Minh assumed table: Morning 132 mm, 124 mm; Night 178 mm, 186 mm.' }
        },
        questions: [
          { id: 's3rc-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng của Minh trên, hiệu giữa lần thước rơi dài nhất (186 mm) và lần ngắn nhất (124 mm) là bao nhiêu mm?', en: 'From Minh’s table, what is the difference in mm between the longest fall (186 mm) and shortest fall (124 mm)?' },
            answer: 62, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 54, feedback: { vi: '178 − 124 = 54 chưa dùng lần dài nhất (186 mm).', en: '178 − 124 = 54 misses the longest fall (186 mm).' } },
              { value: 46, feedback: { vi: '178 − 132 = 46 chưa dùng cặp 186 mm và 124 mm.', en: '178 − 132 = 46 does not use 186 mm and 124 mm.' } }
            ],
            wrongFeedback: { vi: 'Lấy 186 trừ 124.', en: 'Subtract 124 from 186.' },
            explain: { vi: '186 − 124 = 62 (mm).', en: '186 − 124 = 62 mm.' } },

          { id: 's3rc-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trong bảng trên, lần bắt nhanh nhất của Minh (124 mm) tương ứng với vạch 12 cm và thêm mấy mm?', en: 'In the table above, Minh’s fastest catch (124 mm) is at 12 cm plus how many mm?' },
            answer: 4, tolerance: 0, unit: { vi: 'mm', en: 'mm' },
            commonErrors: [
              { value: 24, feedback: { vi: '12 cm đã là 120 mm rồi, chỉ còn thừa 124 − 120 = 4 mm.', en: '12 cm is already 120 mm, leaving only 4 mm.' } }
            ],
            wrongFeedback: { vi: 'Vì 12 cm = 120 mm nên phần lẻ là 124 − 120.', en: 'Since 12 cm = 120 mm, subtract 124 − 120.' },
            explain: { vi: '124 mm = 120 mm + 4 mm = 12 cm 4 mm.', en: '124 mm = 120 mm + 4 mm = 12 cm 4 mm.' } },

          { id: 's3rc-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi người lớn lái xe mà đang buồn ngủ, điều gì xảy ra nếu gặp vật cản bất ngờ trên đường?', en: 'When an adult drives while sleepy and meets a sudden obstacle, what happens?' },
            options: [
              { text: { vi: 'Phản ứng đạp phanh chậm, xe trôi xa hơn', en: 'Braking slows and the car rolls farther' }, correct: true, feedback: { vi: 'Đúng! Giống như thước rơi dài hơn khi buồn ngủ, xe trôi thêm đoạn dài dễ mất an toàn.', en: 'Right! Just like a longer ruler drop, the vehicle rolls farther and becomes unsafe.' } },
              { text: { vi: 'Chân tự đạp phanh không cần tới bộ não', en: 'The foot brakes without needing the brain' }, feedback: { vi: 'Mắt phải thấy vật cản và báo lên não ra lệnh; buồn ngủ làm phản ứng chậm đi.', en: 'Eyes must see the hazard and tell the brain; sleepiness slows that response.' } },
              { text: { vi: 'Xe tự giảm tốc nên dừng ngắn hơn hẳn', en: 'The car slows itself and stops shorter' }, feedback: { vi: 'Xe không tự dừng vì người lái buồn ngủ; phản ứng chậm luôn làm xe trôi xa hơn.', en: 'A car does not stop on its own when the driver is sleepy.' } },
              { text: { vi: 'Tốc độ phản ứng vẫn hệt như lúc tỉnh táo', en: 'Reaction speed stays identical to alert' }, feedback: { vi: 'Bảng đo cho thấy lúc buồn ngủ phản ứng chậm hơn rõ rệt.', en: 'The data clearly shows slower reactions when sleepy.' } }
            ],
            explain: { vi: 'Buồn ngủ làm chậm đường truyền thần kinh nên người lái đạp phanh trễ hơn và xe trôi xa hơn.', en: 'Sleepiness slows nerve signals, delaying braking and lengthening stopping distance.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ hoặc bạn chơi thử 3 lượt thả thước 30 cm bất ngờ từ vạch 0 cm, đọc đúng cả cm và mm rồi tìm lượt nhanh nhất của con nhé.',
          en: 'Try 3 surprise 30 cm ruler drops from 0 cm with a parent or friend, read both cm and mm, and find your fastest trial.'
        }
      },

      review: {
        cards: [
          { id: 's3rc-r1', front: { vi: 'Khi bắt thước rơi, số mm lớn hơn hay nhỏ hơn là phản ứng nhanh hơn?', en: 'In a ruler-drop test, is a bigger or smaller mm mark faster?' },
            back: { vi: 'Số mm nhỏ hơn là nhanh hơn, vì thước mới rơi đoạn ngắn tay con đã bắt kịp.', en: 'Smaller mm is faster, because your hand caught the ruler after a shorter fall.' } },
          { id: 's3rc-r2', front: { vi: 'Đọc vạch 15 cm và thêm 6 vạch nhỏ thì đổi sang mm thế nào?', en: 'How do you convert 15 cm plus 6 tiny ticks into mm?' },
            back: { vi: 'Đổi 15 cm = 150 mm rồi cộng 6 mm, được 156 mm.', en: 'Convert 15 cm = 150 mm, then add 6 mm to get 156 mm.' } },
          { id: 's3rc-r3', front: { vi: 'Vì sao khi buồn ngủ vạch bắt thước thường trôi xuống dài hơn?', en: 'Why does the catch mark usually slide farther when sleepy?' },
            back: { vi: 'Vì não xử lý tin từ mắt và gửi lệnh xuống tay chậm lại khi cơ thể mệt mỏi.', en: 'Because the brain processes eye signals and sends hand orders slower when tired.' } },
          { id: 's3rc-r4', front: { vi: 'Muốn biết lần buồn ngủ (192 mm) chậm hơn lần tỉnh táo (138 mm) bao nhiêu mm, ta tính thế nào?', en: 'How do you find how much farther 192 mm is than 138 mm?' },
            back: { vi: 'Lấy số lớn trừ số bé: 192 − 138 = 54 mm.', en: 'Subtract the smaller mark from the larger: 192 − 138 = 54 mm.' } },
          { id: 's3rc-r5', front: { vi: 'Khi chơi đo phản ứng bằng thước 30 cm, cần giữ hai quy tắc nào để đo công bằng?', en: 'What two rules keep a 30 cm ruler-drop test fair?' },
            back: { vi: 'Đặt sẵn ngón tay ở vạch 0 cm và thả thước bất ngờ, không đếm trước.', en: 'Start fingers at 0 cm and drop by surprise without counting down.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
