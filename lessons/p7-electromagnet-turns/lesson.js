/* p7-electromagnet-turns - Thêm vòng dây, nam châm điện hút thêm bao nhiêu? (KHTN 7 Nam châm điện x Toán 7 Đại lượng tỉ lệ thuận).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * All clip counts are assumed illustrative classroom numbers (giả sử); direct proportion holds only approximately in a limited range.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Nail electromagnet with 20, 40, 60 turns (assumed clips: 4, 8, 12) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="58" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Thí nghiệm pin 1,5 V (giả sử)', '1.5 V battery trial (assumed)', 18, BLUE) +
    '<rect x="12" y="82" width="118" height="148" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(71, 110, '20 vòng', '20 turns', 18, ORANGE) + F(71, 166, '4 ghim', INK, 20) + F(71, 204, 'y/x = ?', MUTED, 18) +
    '<rect x="141" y="82" width="118" height="148" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 110, '40 vòng', '40 turns', 18, GREEN) + F(200, 166, '8 ghim', INK, 20) + F(200, 204, 'y/x = ?', MUTED, 18) +
    '<rect x="270" y="82" width="118" height="148" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(329, 110, '60 vòng', '60 turns', 18, PURPLE) + F(329, 166, '12 ghim', INK, 20) + F(329, 204, 'y/x = ?', MUTED, 18), 244);

  /* Why chain 1: Direct proportion y = k·x in the 10-60 turns range */
  var picProp = card(
    '<rect x="12" y="14" width="376" height="96" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 44, 'Tỉ số không đổi (10–60 vòng):', 'Constant ratio (10–60 turns):', 18, PURPLE) +
    F(200, 96, 'y / x = k', INK, 21) +
    '<rect x="12" y="124" width="376" height="98" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 154, 'Công thức gần đúng:', 'Approximate formula:', 18, GREEN) +
    F(200, 206, 'y = k · x', GREEN, 22), 234);

  /* Why chain 2: Saturation limit (not infinite) */
  var picLimit = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Quấn quá nhiều (70–80+ vòng):', 'Too many turns (70–80+):', 18, ORANGE) +
    B(200, 86, 'Lõi sắt bão hoà, dây nóng', 'Iron saturates, wire heats up', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Tỉ lệ thuận chỉ gần đúng', 'Proportion is approximate', 18, RED) +
    B(200, 200, 'trong khoảng thí nghiệm nhỏ', 'only in a limited range', 18, INK), 242);

  /* Connect figure: Data table of turns vs clips (20, 40, 60 -> 4, 8, 12) */
  var picTable = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.purple + '"/>' +
    seg(12, 70, 388, 70, PURPLE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(142, 12, 142, 234, '#cbd5e1', 1.8) + seg(266, 12, 266, 234, '#cbd5e1', 1.8) +
    B(77, 36, 'Vòng (x)', 'Turns (x)', 18, PURPLE) + B(204, 36, 'Ghim (y)', 'Clips (y)', 18, BLUE) + B(327, 36, 'Tỉ số y/x', 'Ratio y/x', 18, GREEN) +
    F(77, 104, '20', INK, 20) + F(204, 104, '4', BLUE, 20) + F(327, 104, '?', GREEN, 20) +
    F(77, 158, '40', INK, 20) + F(204, 158, '8', BLUE, 20) + F(327, 158, '?', GREEN, 20) +
    F(77, 212, '60', INK, 20) + F(204, 212, '12', BLUE, 20) + F(327, 212, '?', GREEN, 20), 248);

  /* Apply figure: Group 2 table with 2 batteries (assumed: 15->6, 30->12, 45->18, k=0.4) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.green + '"/>' +
    seg(12, 70, 388, 70, GREEN, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(142, 12, 142, 234, '#cbd5e1', 1.8) + seg(266, 12, 266, 234, '#cbd5e1', 1.8) +
    B(77, 36, 'Vòng (x)', 'Turns (x)', 18, GREEN) + B(204, 36, 'Ghim (y)', 'Clips (y)', 18, BLUE) + B(327, 36, 'Tỉ số y/x', 'Ratio y/x', 18, ORANGE) +
    F(77, 104, '15', INK, 20) + F(204, 104, '6', BLUE, 20) + F(327, 104, '0,4', ORANGE, 20) +
    F(77, 158, '30', INK, 20) + F(204, 158, '12', BLUE, 20) + F(327, 158, '0,4', ORANGE, 20) +
    F(77, 212, '45', INK, 20) + F(204, 212, '18', BLUE, 20) + F(327, 212, '0,4', ORANGE, 20), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'NAM CHÂM ĐIỆN & TỈ LỆ THUẬN', 'ELECTROMAGNET & PROPORTION', { size: 19, weight: 800, fill: '#5b21b6' });
    s += cell(10, 100, PURPLE) + B(122, 140, 'Đại lượng tỉ lệ thuận', 'Direct proportion', 18, PURPLE) +
      F(122, 206, 'y = k · x', INK, 22) +
      B(122, 252, 'Tỉ số y/x = k', 'Ratio y/x = k', 18, BLUE);
    s += cell(245, 100, GREEN) + B(357, 140, 'Tăng vòng dây', 'More coil turns', 18, GREEN) +
      B(357, 196, 'Từ trường mạnh lên', 'Stronger field', 18, INK) +
      B(357, 252, 'Hút thêm ghim sắt', 'Picks more clips', 18, GREEN);
    s += cell(10, 322, ORANGE) + B(122, 362, 'Giới hạn mô hình', 'Model limit', 18, ORANGE) +
      B(122, 418, 'Lõi sắt bão hoà', 'Iron core saturates', 18, INK) +
      B(122, 474, 'Không tăng vô hạn', 'Not infinite', 18, RED);
    s += cell(245, 322, BLUE) + B(357, 362, 'Đảo chiều dòng điện', 'Reverse current', 18, BLUE) +
      B(357, 418, 'Đổi cực Bắc–Nam', 'Flips N–S poles', 18, INK) +
      B(357, 474, 'Độ mạnh không đổi', 'Same strength', 18, BLUE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Chỉ dùng pin nhỏ, cấm điện ổ cắm!', 'Use small battery only, no wall AC!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpProp = card(F(200, 68, 'y = k · x (k = y/x)', PURPLE, 22) +
    B(200, 134, 'Hai đại lượng tỉ lệ thuận gần đúng', 'Approximately directly proportional', 18, INK), 210);
  var kpLim = card(B(200, 62, 'Lõi sắt bão hoà khi quấn quá nhiều', 'Iron core saturates at high turns', 18, ORANGE) +
    B(200, 134, 'Không thể hút mạnh mãi vô hạn', 'Cannot grow infinitely strong', 18, RED), 210);
  var kpPol = card(B(200, 62, 'Đảo cực pin chỉ đổi cực Bắc–Nam', 'Reversing battery flips N–S poles', 18, BLUE) +
    B(200, 134, 'Số ghim hút được vẫn giữ nguyên', 'Number of clips stays the same', 18, INK), 210);
  var kpSafe = card(B(200, 62, 'Chỉ dùng pin nhỏ, cấm ổ cắm điện', 'Small batteries only, never wall AC', 18, RED) +
    B(200, 134, 'Ngắt mạch khi thấy cuộn dây nóng', 'Disconnect if the coil gets warm', 18, INK), 210);

  KL.registerLesson({
    id: 'p7-electromagnet-turns',
    version: 2,
    minutes: 22,
    summary: {
      vi: 'Tăng số vòng dây quấn quanh đinh sắt từ 20 lên 60 vòng thì số ghim hút được tăng thế nào, và vì sao không tăng mãi được?',
      en: 'As coil turns around an iron nail rise from 20 to 60, how do picked paperclips grow, and why does growth eventually stop?'
    },

    terms: [
      { vi: 'nam châm điện', en: 'electromagnet', note: { vi: 'cuộn dây dẫn có dòng điện chạy qua, thường có lõi sắt non bên trong', en: 'current-carrying coil, usually wound around a soft iron core' } },
      { vi: 'đại lượng tỉ lệ thuận', en: 'direct proportion', note: { vi: 'khi y = kx (k ≠ 0), tỉ số y/x không đổi', en: 'when y = kx (k ≠ 0), the ratio y/x stays constant' } },
      { vi: 'hệ số tỉ lệ k', en: 'proportionality constant k', note: { vi: 'thương số y/x giúp dự đoán số ghim trong khoảng tuyến tính', en: 'constant ratio y/x used to predict clips in the linear range' } },
      { vi: 'bão hoà từ', en: 'magnetic saturation', note: { vi: 'lõi sắt đạt giới hạn từ hoá nên thêm vòng dây hút thêm rất ít', en: 'iron core reaches its magnetic limit so extra turns add little force' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Nam châm điện — KHTN 7', en: 'Electromagnets — Science 7' },
        url: 'https://www.youtube.com/watch?v=ZTJ3w_PB5ss' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Tự làm nam châm điện đơn giản hút ghim', en: 'Making a simple electromagnet picking clips' },
        url: 'https://www.youtube.com/watch?v=ddlJe9CO-Iw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thí nghiệm chế tạo nam châm điện quấn dây', en: 'Building a coiled electromagnet experiment' },
        url: 'https://www.youtube.com/watch?v=ZIUZPopaqTw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Số vòng dây ảnh hưởng đến nam châm điện (tiếng Anh)', en: 'Electromagnet strength and number of coils experiment' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('electromagnet strength number of coils paperclips experiment') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đại lượng tỉ lệ thuận Toán 7 (tiếng Anh)', en: 'Direct proportion y = kx word problems Grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('direct proportion constant of proportionality grade 7') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Thí nghiệm ở lớp dùng 1 pin 1,5 V cố định (số giả sử): 20 vòng dây hút 4 ghim, 40 vòng hút 8 ghim, 60 vòng hút 12 ghim.',
          en: 'In a classroom trial with one fixed 1.5 V battery (assumed): 20 turns pick up 4 clips, 40 turns pick up 8, and 60 turns pick up 12.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Thí nghiệm giả sử: 20 vòng hút 4 ghim, 40 vòng hút 8 ghim, 60 vòng hút 12 ghim.', en: 'Assumed trial: 20 turns → 4 clips, 40 → 8, 60 → 12.' }
        },
        prompt: { vi: 'Nếu tiếp tục quấn tới 600 vòng trên cùng chiếc đinh sắt nhỏ và 1 pin đó, nam châm có chắc chắn hút được 120 ghim không?', en: 'If you wind 600 turns on the same small nail and 1.5 V battery, will it surely lift 120 paperclips?' },
        options: [
          { text: { vi: 'Không, lõi sắt bão hoà nên có giới hạn', en: 'No, iron saturation limits the force' } },
          { text: { vi: 'Có, tỉ lệ thuận luôn đúng mọi số vòng', en: 'Yes, direct proportion holds forever' } },
          { text: { vi: 'Không, quấn càng nhiều thì hút càng ít', en: 'No, more turns always attract fewer' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Không!** Trong khoảng 10–60 vòng, số ghim tăng tỉ lệ thuận với số vòng dây. Nhưng khi quấn quá nhiều, **lõi sắt bị bão hoà từ** và dây dài làm tăng điện trở nên sức hút không thể tăng mãi.',
          en: '**No!** Between 10 and 60 turns, the clip count rises in direct proportion to coil turns. At very high turns, the **iron core saturates** and longer wire adds resistance, so strength levels off.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo hoặc bấm chọn số vòng dây từ 10 đến 80 (số ghim giả sử cố định) để xem tỉ số y/x ở khoảng 10–60 vòng và hiện tượng bão hoà ở 70–80 vòng.',
          en: 'Select coil turns from 10 to 80 (fixed assumed clip counts) to inspect y/x in 10–60 turns and saturation at 70–80 turns.'
        },
        widget: 'p7-electromagnet-turns/coil-lab',
        tasks: [
          { id: 'try-linear', auto: true, text: { vi: 'Chọn 40 hoặc 60 vòng để thấy tỉ số y/x không đổi.', en: 'Pick 40 or 60 turns to see that the ratio y/x stays the same.' } },
          { id: 'try-sat', auto: true, text: { vi: 'Tăng lên 80 vòng để quan sát lõi sắt bắt đầu bão hoà (tỉ số giảm).', en: 'Increase to 80 turns to observe saturation (ratio drops).' } },
          { id: 'check-k', auto: true, text: { vi: 'Xác định đúng hệ số tỉ lệ k = y/x trong khoảng 10–60 vòng.', en: 'Identify the proportionality constant k = y/x for 10–60 turns.' } },
          { id: 'check-50', auto: true, text: { vi: 'Dự đoán đúng số ghim hút được tại 50 vòng dây.', en: 'Predict the paperclips lifted at 50 turns.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Trong khoảng thí nghiệm vừa phải, số ghim hút được **gần như tỉ lệ thuận** với số vòng dây (`y = kx`), nhưng vật lí luôn có giới hạn bão hoà.',
            en: 'In a moderate range, picked clips are **approximately directly proportional** to coil turns (`y = kx`), until physical saturation sets in.'
          } },
          { type: 'chain', title: { vi: 'Tỉ lệ thuận trong khoảng nhỏ và giới hạn vật lí', en: 'Direct proportion & physical limits' }, items: [
            { svg: picProp, alt: { vi: 'Trong 10-60 vòng, tỉ số y/x = k không đổi, suy ra công thức gần đúng y = kx.', en: 'From 10 to 60 turns, y/x = k stays constant, giving y = kx.' },
              text: { vi: 'Khi tỉ số `y/x` không đổi bằng hệ số `k`, ta viết được công thức gần đúng `y = kx`.', en: 'When the ratio `y/x` stays constant at `k`, we write the approximate formula `y = kx`.' } },
            { svg: picLimit, alt: { vi: 'Khi quấn quá nhiều vòng (70-80+), lõi sắt bão hoà và điện trở dây tăng.', en: 'At 70-80+ turns, iron core saturates and wire resistance rises.' },
              text: { vi: 'Quấn quá nhiều vòng làm **lõi sắt bão hoà**, nên công thức chỉ dùng trong khoảng nhỏ.', en: 'Too many turns **saturate the core**, so the linear model has a limit.' } }
          ] },
          { type: 'check', question: { id: 'p7et-c1', type: 'mcq',
            prompt: { vi: 'Với bảng thí nghiệm giả sử: 20 vòng → 4 ghim, 40 vòng → 8 ghim, 60 vòng → 12 ghim, hệ số tỉ lệ k = y/x bằng bao nhiêu?', en: 'From the assumed table (20→4, 40→8, 60→12), what is the constant k = y/x?' },
            options: [
              { text: { vi: 'k = 0,2', en: 'k = 0.2' }, correct: true, feedback: { vi: 'Chuẩn! 4/20 = 8/40 = 12/60 = 0,2 (mỗi 5 vòng thêm 1 ghim).', en: 'Right! 4/20 = 8/40 = 12/60 = 0.2.' } },
              { text: { vi: 'k = 5', en: 'k = 5' }, feedback: { vi: '5 là tỉ số x/y (số vòng trên 1 ghim); đề hỏi k = y/x, con chia ngược lại nhé.', en: '5 is the ratio x/y (turns per clip); the question asks for k = y/x, so divide the other way round.' } },
              { text: { vi: 'k = 80', en: 'k = 80' }, feedback: { vi: '80 là tích 20 × 4 (dùng cho tỉ lệ nghịch), ở đây ta chia y/x.', en: '80 is 20 × 4 (inverse proportion); divide y/x instead.' } },
              { text: { vi: 'k = 4', en: 'k = 4' }, feedback: { vi: '4 là số ghim ở 20 vòng, chưa chia cho 20.', en: '4 is the clip count at 20 turns; divide by 20.' } }
            ],
            explain: { vi: 'k = y/x = 4/20 = 8/40 = 12/60 = 0,2.', en: 'k = y/x = 4/20 = 0.2.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn điện:** Thí nghiệm nam châm điện **chỉ dùng pin nhỏ** (1,5 V – 3 V), **tuyệt đối không cắm điện ổ cắm**. Không đóng mạch quá lâu vì cuộn dây nóng lên.',
            en: '**Electrical safety:** Use **small batteries only** (1.5 V – 3 V), **never wall AC sockets**. Disconnect after testing because the coil heats up.'
          } },
          { type: 'check', question: { id: 'p7et-c2', type: 'mcq',
            prompt: { vi: 'Khi làm thí nghiệm nam châm điện trên lớp, yêu cầu an toàn nào là bắt buộc?', en: 'Which safety rule is mandatory when building a classroom electromagnet?' },
            options: [
              { text: { vi: 'Chỉ dùng pin nhỏ, ngắt khi dây nóng', en: 'Use small battery, unplug if warm' }, correct: true, feedback: { vi: 'Đúng! Pin nhỏ an toàn và ngắt mạch sớm tránh dây nóng bỏng tay.', en: 'Right! Small batteries stay safe, and disconnecting prevents overheating.' } },
              { text: { vi: 'Cắm thẳng hai đầu dây vào ổ điện', en: 'Plug both coil ends into wall AC' }, feedback: { vi: 'Cực kì nguy hiểm! Tuyệt đối cấm dùng điện lưới cho thí nghiệm này.', en: 'Extremely dangerous! Never connect a coil to wall AC power.' } },
              { text: { vi: 'Giữ mạch đóng kín suốt cả tiếng', en: 'Keep circuit closed for an hour' }, feedback: { vi: 'Đóng mạch lâu làm pin nhanh hết và dây đồng nóng lên gây bỏng.', en: 'Leaving it closed overheats the wire and drains the battery.' } },
              { text: { vi: 'Dùng dây trần không lớp cách điện', en: 'Use bare uninsulated copper wire' }, feedback: { vi: 'Dây trần chập các vòng với nhau làm ngắn mạch và rất nóng.', en: 'Bare wire shorts turns together and heats up dangerously.' } }
            ],
            explain: { vi: 'Chỉ dùng nguồn pin nhỏ (1,5 V–3 V) và ngắt mạch ngay sau khi đo để tránh nóng dây.', en: 'Always use low-voltage batteries and disconnect right after measuring.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đại lượng tỉ lệ thuận y = kx, tăng vòng hút mạnh hơn, giới hạn bão hoà lõi sắt, đảo chiều dòng điện đổi cực từ.', en: 'Four-box map: direct proportion y = kx, more turns stronger pull, core saturation limit, reversing current flips poles.' },
          caption: { vi: 'Tóm tắt quan hệ tỉ lệ thuận gần đúng giữa số vòng dây và sức hút nam châm điện.', en: 'Summary of approximate direct proportion in electromagnets.' }
        },
        keyPoints: [
          { svg: kpProp, alt: { vi: 'Trong khoảng nhỏ, số ghim gần tỉ lệ thuận số vòng: y = kx.', en: 'In a limited range, clips follow y = kx.' },
            text: { vi: 'Trong khoảng nhỏ, số ghim gần tỉ lệ thuận số vòng (`y = kx`).', en: 'In a moderate range, clips roughly follow `y = kx`.' } },
          { svg: kpLim, alt: { vi: 'Quấn quá nhiều làm lõi sắt bão hoà, không tăng vô hạn.', en: 'High turns saturate the iron core.' },
            text: { vi: 'Quấn quá nhiều làm lõi sắt bão hoà, sức hút không tăng mãi.', en: 'Too many turns saturate the core; pull cannot grow forever.' } },
          { svg: kpPol, alt: { vi: 'Đảo cực pin chỉ đổi cực Bắc-Nam, không làm yếu đi.', en: 'Reversing battery flips poles without weakening.' },
            text: { vi: 'Đảo chiều dòng điện chỉ đổi cực Bắc–Nam, độ mạnh không đổi.', en: 'Reversing current flips N–S poles, keeping strength unchanged.' } },
          { svg: kpSafe, alt: { vi: 'Chỉ dùng pin nhỏ, cấm ổ cắm, ngắt khi dây nóng.', en: 'Small batteries only; disconnect when warm.' },
            text: { vi: 'Chỉ dùng pin nhỏ, cấm điện ổ cắm, ngắt khi dây nóng.', en: 'Use small batteries only; disconnect if the coil warms.' } }
        ],
        links: [
          { lesson: 'p7-electromagnet', note: { vi: 'Bài Nam châm điện giải thích cấu tạo cuộn dây, lõi sắt và cách đổi cực từ.', en: 'Electromagnets explains coil structure, iron core, and magnetic poles.' } },
          { lesson: 'm7-proportional', note: { vi: 'Bài Đại lượng tỉ lệ thuận giúp lập công thức y = kx và kiểm tra tỉ số không đổi.', en: 'Direct proportion builds skill in finding k = y/x and solving y = kx.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7et-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picTable,
              alt: { vi: 'Bảng thí nghiệm giả sử: x = 20, 40, 60 vòng ứng với y = 4, 8, 12 ghim, cột tỉ số y/x để trống.', en: 'Assumed table: x = 20, 40, 60 turns give y = 4, 8, 12 clips; the y/x column is blank.' }
            },
            prompt: { vi: 'Nhìn bảng số liệu giả sử trên (khoảng 20–60 vòng). Công thức nào biểu diễn đúng mối liên hệ giữa số ghim y và số vòng x?', en: 'From the assumed table (20–60 turns), which formula relates clips y to turns x?' },
            options: [
              { text: { vi: 'y = 0,2x', en: 'y = 0.2x' }, correct: true, feedback: { vi: 'Chuẩn! Vì y/x = 0,2 không đổi nên y = 0,2x.', en: 'Right! Constant y/x = 0.2 gives y = 0.2x.' } },
              { text: { vi: 'y = 5x', en: 'y = 5x' }, feedback: { vi: 'Nếu y = 5x thì 20 vòng sẽ ra 100 ghim, trái với bảng (4 ghim); con tính lại y/x.', en: 'If y = 5x, 20 turns would give 100 clips, which disagrees with the table (4 clips); recalculate y/x.' } },
              { text: { vi: 'y = 80 / x', en: 'y = 80 / x' }, feedback: { vi: 'y = 80/x là tỉ lệ nghịch (x tăng thì y giảm), trái với bảng.', en: 'y = 80/x is inverse proportion, contradicting the table.' } },
              { text: { vi: 'y = x − 16', en: 'y = x − 16' }, feedback: { vi: 'Thử x = 60: 60 − 16 = 44 ≠ 12; không đúng quy luật tỉ lệ thuận.', en: 'At x = 60, 60 − 16 = 44 ≠ 12; it fails direct proportion.' } }
            ],
            explain: { vi: 'Tỉ số y/x = 4/20 = 8/40 = 12/60 = 0,2 không đổi, nên y = 0,2x.', en: 'Constant ratio y/x = 0.2 gives y = 0.2x.' } },

          { id: 'p7et-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo công thức gần đúng y = 0,2x (khoảng 10–60 vòng), nếu quấn 50 vòng dây thì dự đoán hút được mấy ghim giấy?', en: 'Using the approximate model y = 0.2x (10–60 turns), how many paperclips are predicted for 50 turns?' },
            answer: 10, tolerance: 0, unit: { vi: 'ghim', en: 'clips' },
            commonErrors: [
              { value: 250, feedback: { vi: 'Bạn nhân 50 × 5 thay vì 50 × 0,2 (= 50 ÷ 5 = 10 ghim).', en: 'Multiply 50 × 0.2 = 10, not 50 × 5.' } }
            ],
            wrongFeedback: { vi: 'Thay x = 50 vào y = 0,2 · x.', en: 'Substitute x = 50 into y = 0.2x.' },
            explain: { vi: 'y = 0,2 × 50 = 10 (ghim).', en: 'y = 0.2 × 50 = 10 clips.' } },

          { id: 'p7et-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn An viết: "40 vòng hút 8 ghim, vì tỉ lệ nghịch nên 80 vòng chỉ hút 4 ghim." An sai ở đâu?', en: 'An writes: "40 turns lift 8 clips, so by inverse proportion 80 turns lift only 4 clips." What is the mistake?' },
            options: [
              { text: { vi: 'Nhầm tỉ lệ thuận với tỉ lệ nghịch', en: 'Confused direct with inverse' }, correct: true, feedback: { vi: 'Chuẩn! Tăng số vòng làm từ trường mạnh hơn (tăng cùng chiều), không phải tỉ lệ nghịch.', en: 'Right! More turns strengthen the field (direct, not inverse).' } },
              { text: { vi: 'Chia sai phép tính 8 ÷ 2', en: 'Divided 8 ÷ 2 incorrectly' }, feedback: { vi: '8 ÷ 2 = 4 đúng số học, nhưng chọn sai loại tỉ lệ.', en: '8 ÷ 2 = 4 is fine arithmetic, but the proportion type is wrong.' } },
              { text: { vi: 'Số vòng không ảnh hưởng số ghim', en: 'Turns do not affect clip count' }, feedback: { vi: 'Số vòng dây ảnh hưởng trực tiếp tới độ mạnh nam châm điện.', en: 'Coil turns directly affect electromagnet strength.' } },
              { text: { vi: 'An đúng vì dây dài không hút được', en: 'An is right because coils weaken' }, feedback: { vi: 'Tăng vòng làm sức hút tăng (dù chậm dần khi bão hoà), không tụt từ 8 xuống 4.', en: 'More turns increase pull until saturation; it does not halve.' } }
            ],
            explain: { vi: 'Khi tăng số vòng (trong khoảng thí nghiệm), số ghim tăng theo — đó là tỉ lệ thuận gần đúng, không phải tỉ lệ nghịch.', en: 'Clips increase with turns (approximate direct proportion), not inverse.' } },

          { id: 'p7et-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo công thức gần đúng y = 0,2x, muốn hút được 6 ghim giấy thì cần quấn khoảng bao nhiêu vòng dây?', en: 'Using y = 0.2x, about how many coil turns are needed to lift 6 paperclips?' },
            answer: 30, tolerance: 0, unit: { vi: 'vòng', en: 'turns' },
            commonErrors: [
              { value: 1.2, feedback: { vi: 'Tìm x thì chia 6 ÷ 0,2 = 30 vòng, không nhân 6 × 0,2.', en: 'Divide 6 ÷ 0.2 = 30 turns, do not multiply.' } }
            ],
            wrongFeedback: { vi: 'Từ 6 = 0,2 · x, suy ra x = 6 ÷ 0,2 = 30.', en: 'Solve 6 = 0.2x → x = 6 ÷ 0.2.' },
            explain: { vi: 'x = 6 ÷ 0,2 = 30 (vòng dây).', en: 'x = 6 ÷ 0.2 = 30 turns.' } },

          { id: 'p7et-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giữ nguyên 40 vòng dây và pin 1,5 V, nhưng đảo ngược hai đầu cực dương–âm của pin. Điều gì xảy ra?', en: 'Keep 40 turns and the 1.5 V battery, but swap the positive and negative battery terminals. What happens?' },
            options: [
              { text: { vi: 'Đổi cực Bắc–Nam, sức hút như cũ', en: 'Poles flip N–S, strength unchanged' }, correct: true, feedback: { vi: 'Chính xác! Đảo chiều dòng điện đổi cực từ của nam châm điện nhưng không làm giảm số ghim hút được.', en: 'Exact! Reversing current flips N–S poles while keeping strength the same.' } },
              { text: { vi: 'Nam châm mất hết từ tính ngay', en: 'Electromagnet loses all magnetism' }, feedback: { vi: 'Dòng điện vẫn chạy qua cuộn dây nên nam châm vẫn hút ghim bình thường.', en: 'Current still flows, so the electromagnet still attracts clips.' } },
              { text: { vi: 'Số ghim hút giảm đi một nửa', en: 'Lifted clips drop by half' }, feedback: { vi: 'Cường độ dòng điện và số vòng không đổi nên độ mạnh không đổi.', en: 'Current and turns are unchanged, so strength stays the same.' } },
              { text: { vi: 'Đinh sắt đẩy toàn bộ ghim ra xa', en: 'Nail pushes all paperclips away' }, feedback: { vi: 'Cả cực Bắc lẫn cực Nam đều hút sắt (ghim giấy) như nhau.', en: 'Both North and South poles attract iron paperclips equally.' } }
            ],
            explain: { vi: 'Đảo chiều dòng điện chỉ làm đổi cực Bắc–Nam của nam châm điện; độ mạnh (số ghim hút được) không đổi.', en: 'Reversing current flips magnetic poles without changing lifting strength.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Tổ 2 làm thí nghiệm giả sử với 2 pin nối tiếp (hình trên): 15 vòng → 6 ghim, 30 vòng → 12 ghim, 45 vòng → 18 ghim. Trả lời 3 câu hỏi.',
          en: 'Group 2 ran an assumed trial with 2 batteries in series (table above): 15→6, 30→12, 45→18. Answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng tổ 2 (2 pin, giả sử): 15 vòng -> 6 ghim, 30 vòng -> 12 ghim, 45 vòng -> 18 ghim (tỉ số y/x = 0,4).', en: 'Group 2 assumed table: 15→6, 30→12, 45→18 (ratio 0.4).' }
        },
        questions: [
          { id: 'p7et-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng tổ 2 (y/x = 0,4), dự đoán nếu quấn 60 vòng dây thì hút được khoảng mấy ghim?', en: 'From Group 2\'s table (y/x = 0.4), how many clips are predicted for 60 turns?' },
            answer: 24, tolerance: 0, unit: { vi: 'ghim', en: 'clips' },
            commonErrors: [
              { value: 12, feedback: { vi: '12 là của thí nghiệm 1 pin (k = 0,2); bảng tổ 2 có k = 0,4 nên 0,4 × 60 = 24.', en: 'Group 2 has k = 0.4, so 0.4 × 60 = 24 clips.' } }
            ],
            wrongFeedback: { vi: 'Tính y = 0,4 × 60.', en: 'Compute y = 0.4 × 60.' },
            explain: { vi: 'y = 0,4 × 60 = 24 (ghim).', en: 'y = 0.4 × 60 = 24 clips.' } },

          { id: 'p7et-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo cùng công thức y = 0,4x của tổ 2, muốn hút khoảng 10 ghim cần quấn bao nhiêu vòng dây?', en: 'Using Group 2\'s y = 0.4x, how many turns are needed for about 10 clips?' },
            answer: 25, tolerance: 0, unit: { vi: 'vòng', en: 'turns' },
            commonErrors: [
              { value: 4, feedback: { vi: 'Tìm x thì chia 10 ÷ 0,4 = 25 vòng, không nhân 10 × 0,4.', en: 'Divide 10 ÷ 0.4 = 25 turns.' } }
            ],
            wrongFeedback: { vi: 'Tính x = 10 ÷ 0,4.', en: 'Compute x = 10 ÷ 0.4.' },
            explain: { vi: 'x = 10 ÷ 0,4 = 25 (vòng dây).', en: 'x = 10 ÷ 0.4 = 25 turns.' } },

          { id: 'p7et-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Khi tổ 2 thử quấn tới 150 vòng trên cùng đinh sắt nhỏ, số ghim tăng rất chậm rồi dừng lại thay vì lên 60 ghim. Vì sao?', en: 'When Group 2 tries 150 turns on the same small nail, clips level off instead of reaching 60. Why?' },
            options: [
              { text: { vi: 'Lõi sắt bão hoà, dây dài tăng cản trở', en: 'Core saturates & longer wire resists' }, correct: true, feedback: { vi: 'Chuẩn! Mô hình tỉ lệ thuận chỉ gần đúng trong khoảng nhỏ; lõi sắt không thể mạnh mãi.', en: 'Right! Iron saturation and higher wire resistance limit the linear model.' } },
              { text: { vi: 'Do bảng tổ 2 tính sai tỉ số 0,4', en: 'Because Group 2 miscalculated 0.4' }, feedback: { vi: '6/15 = 12/30 = 18/45 = 0,4 hoàn toàn đúng; giới hạn đến từ bản chất vật lí.', en: '0.4 is exact; the limit is physical saturation.' } },
              { text: { vi: 'Vì ghim giấy chuyển thành phi kim', en: 'Because paperclips turn non-metallic' }, feedback: { vi: 'Ghim vẫn là thép; nguyên nhân là lõi sắt bão hoà từ và điện trở tăng.', en: 'Clips stay steel; iron saturation and wire resistance cause the cap.' } },
              { text: { vi: 'Vì tỉ lệ thuận chuyển thành tỉ lệ nghịch', en: 'Because it flips to inverse proportion' }, feedback: { vi: 'Số ghim không tụt ngược về 0 mà chững lại gần mức tối đa của lõi sắt.', en: 'Clips level off near a maximum rather than following inverse proportion.' } }
            ],
            explain: { vi: 'Khi quấn quá nhiều vòng, lõi sắt đạt bão hoà từ và dây dài làm tăng điện trở nên số ghim không tăng tuyến tính nữa.', en: 'Iron core saturation and added wire resistance cap the pull at high turns.' } }
        ],
        mission: {
          vi: 'Nếu làm thí nghiệm nam châm điện trên lớp với pin 1,5 V (có thầy cô hướng dẫn), hãy đo số ghim ở 20, 40, 60 vòng, tính y/x rồi kiểm xem tỉ số có gần bằng nhau không (nhớ ngắt mạch ngay sau khi đo).',
          en: 'In a supervised class lab with a 1.5 V battery, count clips at 20, 40, and 60 turns, compute y/x, and check if the ratios match (disconnect right after).'
        }
      },

      review: {
        cards: [
          { id: 'p7et-r1', front: { vi: 'Hai đại lượng y và x tỉ lệ thuận khi nào?', en: 'When are y and x directly proportional?' },
            back: { vi: 'Khi y = kx (k ≠ 0), tức tỉ số y/x không đổi.', en: 'When y = kx (k ≠ 0), so the ratio y/x is constant.' } },
          { id: 'p7et-r2', front: { vi: 'Tăng số vòng dây (trong khoảng nhỏ) làm sức hút nam châm điện đổi thế nào?', en: 'How do more coil turns (in a moderate range) affect electromagnet pull?' },
            back: { vi: 'Tăng gần tỉ lệ thuận với số vòng dây.', en: 'Strength rises approximately in direct proportion to turns.' } },
          { id: 'p7et-r3', front: { vi: 'Vì sao không thể quấn thật nhiều vòng để hút mạnh vô hạn?', en: 'Why can\'t winding endless turns make an infinitely strong magnet?' },
            back: { vi: 'Vì lõi sắt bị bão hoà từ và dây dài hơn làm tăng điện trở.', en: 'Iron core saturation and higher wire resistance limit the force.' } },
          { id: 'p7et-r4', front: { vi: 'Đảo chiều dòng điện (đảo cực pin) làm thay đổi điều gì ở nam châm điện?', en: 'What changes when you reverse the battery connections?' },
            back: { vi: 'Đổi cực Bắc–Nam của nam châm điện; độ mạnh không đổi.', en: 'The North–South poles flip; lifting strength stays the same.' } },
          { id: 'p7et-r5', front: { vi: 'Quy tắc an toàn quan trọng nhất khi làm nam châm điện ở lớp là gì?', en: 'What is the top safety rule for a classroom electromagnet?' },
            back: { vi: 'Chỉ dùng pin nhỏ (1,5–3 V), cấm cắm điện ổ cắm, ngắt khi dây nóng.', en: 'Use small batteries only, never wall AC, and disconnect if warm.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
