/* p7-noise-map - Bản đồ tiếng ồn quanh trường: đặt góc đọc sách ở đâu? (Liên môn KHTN 7 Độ to của âm x Toán 7 Biểu đồ đoạn thẳng).
 * Original text, problems and figures; aligned with KHTN 7 KNTT (Bài 13–14) & Toán 7 KNTT (Bài 19).
 * 70 dB is only a comparison mark chosen for this lesson (not a safety threshold). Hearing risk depends on both sound
 * level and exposure time (WHO fact sheet "Deafness and hearing loss", safe listening:
 * https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss).
 * All school, canteen and corridor dB measurements are assumed illustrative data (số liệu giả sử).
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

  /* Hook figure: Separate assumed example (Near gate 9h: 58 dB, dismissal: > 80 dB vs Inner room 45–47 dB) so Explore answers are not leaked */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="232" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(102, 38, 'Gần cổng (giả sử)', 'Near gate (assumed)', 18, ORANGE) +
    B(102, 104, '9h: 58 dB', '9h: 58 dB', 18, INK) +
    B(102, 158, 'Tan học: > 80 dB', 'Dismissal: > 80 dB', 18, RED) +
    B(102, 206, 'Dao động mạnh', 'Spikes sharply', 18, RED) +
    '<rect x="208" y="12" width="180" height="232" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(298, 38, 'Góc trong (giả sử)', 'Inner room (assumed)', 18, GREEN) +
    B(298, 104, '9h: 45 dB', '9h: 45 dB', 18, INK) +
    B(298, 158, 'Tan học: 47 dB', 'Dismissal: 47 dB', 18, GREEN) +
    B(298, 206, 'Cả 2 lần đều thấp', 'Low both times', 18, GREEN), 258);

  /* Why figure 1: Two-line comparison (Yard vs Library + 70 dB dashed), x-axis proportional to real hours [7, 9, 10, 11] */
  var picLines = card(
    '<rect x="10" y="10" width="380" height="260" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 34, 'Sân trường vs Thư viện (giả sử)', 'Yard vs Library (assumed)', 18, BLUE) +
    seg(56, 78, 56, 224, '#475569', 2) + seg(56, 224, 356, 224, '#475569', 2) +
    '<line x1="56" y1="126" x2="352" y2="126" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6,4"/>' +
    F(64, 118, '70 dB', RED, 18, 'start') +
    /* x: 7h=78, 9h=207, 10h=271.5, 11h=336 (span 4h = 258 px); Yard: 62, 54, 84, 68 -> y = 224 - (db-30)/60*146 */
    '<polyline points="78,146 207,166 271.5,93 336,132" fill="none" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
    '<circle cx="78" cy="146" r="5" fill="' + ORANGE + '"/><circle cx="207" cy="166" r="5" fill="' + ORANGE + '"/><circle cx="271.5" cy="93" r="5" fill="' + ORANGE + '"/><circle cx="336" cy="132" r="5" fill="' + ORANGE + '"/>' +
    /* Library: 42, 38, 46, 40 */
    '<polyline points="78,195 207,205 271.5,185 336,200" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>' +
    '<circle cx="78" cy="195" r="5" fill="' + GREEN + '"/><circle cx="207" cy="205" r="5" fill="' + GREEN + '"/><circle cx="271.5" cy="185" r="5" fill="' + GREEN + '"/><circle cx="336" cy="200" r="5" fill="' + GREEN + '"/>' +
    F(78, 250, '7h', INK, 18) + F(207, 250, '9h', INK, 18) + F(271.5, 250, '10h', INK, 18) + F(336, 250, '11h', INK, 18), 282);

  /* Why figure 2: Three core rules for dB & line graphs (no leaking p3 or p5) */
  var picRules = card(
    '<rect x="12" y="12" width="376" height="74" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 38, 'Hại tai: do cả độ to lẫn thời gian nghe', 'Ear harm: loudness and time both count', 18, RED) +
    '<rect x="12" y="96" width="376" height="74" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 122, 'Đoạn thẳng nêu xu hướng theo giờ', 'Line graphs show hourly trends', 18, BLUE) +
    '<rect x="12" y="180" width="376" height="74" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 206, 'Điểm giữa hai mốc không là số đo', 'Midpoints are not measured data', 18, ORANGE), 268);

  /* Connect figure: Canteen line graph (8h:48, 10h:62, 12h:79, 14h:51 dB assumed) - uniform dot/label color so 12h is not visually spoiled */
  var picConnect = card(
    '<rect x="10" y="10" width="380" height="252" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 34, 'Độ ồn Nhà ăn theo giờ (giả sử)', 'Canteen noise by hour (assumed)', 18, PURPLE) +
    seg(54, 78, 54, 218, '#475569', 2) + seg(54, 218, 356, 218, '#475569', 2) +
    '<line x1="54" y1="125" x2="352" y2="125" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6,4"/>' +
    F(352, 117, '70 dB', RED, 18, 'end') +
    /* y = 218 - (db-30)/60*140 -> 48:176, 62:143, 79:104, 51:169 */
    '<polyline points="78,176 164,143 250,104 336,169" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
    '<circle cx="78" cy="176" r="5" fill="' + PURPLE + '"/><circle cx="164" cy="143" r="5" fill="' + PURPLE + '"/><circle cx="250" cy="104" r="5" fill="' + PURPLE + '"/><circle cx="336" cy="169" r="5" fill="' + PURPLE + '"/>' +
    F(78, 166, '48', PURPLE, 18) + F(164, 168, '62', PURPLE, 18) + F(250, 94, '79', PURPLE, 18) + F(336, 159, '51', PURPLE, 18) +
    F(78, 244, '8h', INK, 18) + F(164, 244, '10h', INK, 18) + F(250, 244, '12h', INK, 18) + F(336, 244, '14h', INK, 18), 274);

  /* Apply figure: 2 candidate spots (Corridor B vs Club room, assumed) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="236" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="56" rx="10" fill="' + FILL.blue + '"/>' +
    B(200, 34, 'So 2 vị trí đặt góc đọc sách (giả sử)', '2 reading-corner spots (assumed)', 18, BLUE) +
    seg(10, 66, 390, 66, BLUE, 2) + seg(10, 156, 390, 156, '#cbd5e1', 1.5) +
    B(200, 88, 'Hành lang dãy B (dB)', 'Corridor B (dB)', 18, ORANGE) +
    F(200, 142, '8h:55 · 10h:76 · 12h:68 · 14h:52', ORANGE, 18) +
    B(200, 178, 'Phòng câu lạc bộ (dB)', 'Club room (dB)', 18, GREEN) +
    F(200, 232, '8h:44 · 10h:49 · 12h:45 · 14h:41', GREEN, 18), 258);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐỘ TO ÂM & BIỂU ĐỒ ĐOẠN THẲNG', 'LOUDNESS & LINE GRAPHS', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, ORANGE) + B(122, 140, 'Độ to âm (dB)', 'Loudness (dB)', 18, ORANGE) +
      B(122, 196, 'Biên độ lớn → âm to', 'Larger amp → loud', 18, INK) +
      B(122, 252, 'To + nghe lâu → hại', 'Loud + long → harm', 18, RED);
    s += cell(245, 100, BLUE) + B(357, 140, 'Biểu đồ đoạn thẳng', 'Line graph', 18, BLUE) +
      B(357, 196, 'Theo dõi theo giờ', 'Track over time', 18, INK) +
      B(357, 252, 'Tìm đỉnh & mức tăng', 'Find peak & jump', 18, BLUE);
    s += cell(10, 322, GREEN) + B(122, 362, 'Chọn chỗ yên tĩnh', 'Pick quiet spot', 18, GREEN) +
      B(122, 418, 'Đo đủ nhiều mốc giờ', 'Measure many hours', 18, INK) +
      B(122, 474, 'Chọn đường thấp nhất', 'Pick the lowest line', 18, GREEN);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Tránh hiểu nhầm', 'Avoid traps', 18, PURPLE) +
      B(357, 418, 'Giữa 2 mốc ≠ số đo', 'Midpoint ≠ reading', 18, RED) +
      B(357, 474, 'So cùng mốc giờ đo', 'Match hours first', 18, BLUE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Đo nhiều giờ mới chọn đúng chỗ yên!', 'Measure all hours to pick quiet!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: keyPoint <= 14 words) */
  var kpDb = card(B(200, 64, 'Độ to đo bằng dB, phụ thuộc biên độ', 'Loudness in dB depends on amplitude', 18, ORANGE) +
    B(200, 134, 'Âm to và nghe lâu đều dễ hại tai', 'Loudness and long exposure both matter', 18, INK), 210);
  var kpLine = card(B(200, 64, 'Biểu đồ đoạn thẳng theo dõi theo giờ', 'Line graphs track change over hours', 18, BLUE) +
    B(200, 134, 'So nhiều đường tìm nơi yên ổn định', 'Compare lines to pick a quiet spot', 18, INK), 210);
  var kpTrap = card(B(200, 64, 'Điểm giữa hai mốc không phải số đo', 'Points between readings are not data', 18, PURPLE) +
    B(200, 134, 'Đoạn dốc hơn cho thấy tăng nhanh hơn', 'Steeper lines mean faster increases', 18, INK), 210);
  var kpQuiet = card(B(200, 64, 'Đo nhiều khung giờ rồi đọc biểu đồ', 'Measure multiple hours and read graph', 18, GREEN) +
    B(200, 134, 'Chọn nơi thấp nhất ở các mốc đã đo', 'Pick the lowest spot at the readings', 18, INK), 210);

  KL.registerLesson({
    id: 'p7-noise-map',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Đo độ to tiếng ồn quanh trường bằng ứng dụng dB và vẽ biểu đồ đoạn thẳng: nơi nào yên nhất ở các mốc giờ đã đo để đặt góc đọc sách?',
      en: 'Measure school noise in dB and plot a line graph over time: which spot is quietest at the measured hours for a reading corner?'
    },

    terms: [
      { vi: 'đề-xi-ben (dB)', en: 'decibel (dB)', note: { vi: 'đơn vị đo độ to của âm; tác hại với tai phụ thuộc cả mức âm và thời gian nghe', en: 'unit of sound loudness; harm to hearing depends on both sound level and listening time' } },
      { vi: 'biểu đồ đoạn thẳng', en: 'line graph', note: { vi: 'biểu đồ nối các điểm dữ liệu theo thứ tự thời gian để thấy xu hướng tăng giảm', en: 'graph connecting ordered time points to show rising and falling trends' } },
      { vi: 'mốc so sánh 70 dB', en: '70 dB comparison mark', note: { vi: 'mốc 70 dB để so sánh trong bài, không phải ranh giới an toàn; mức âm và thời gian nghe cùng quan trọng', en: 'a 70 dB mark used for comparison in this lesson, not a safety line; sound level and listening time both matter' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 13: Độ cao và độ to của âm', en: 'Science 7: pitch and loudness' },
        url: 'https://www.youtube.com/watch?v=B-IBQJ8bqGg' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7 Bài 14: Chống ô nhiễm tiếng ồn', en: 'Science 7: reducing noise pollution' },
        url: 'https://www.youtube.com/watch?v=D_FPD2fYMv4' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 7 Bài 19: Biểu đồ đoạn thẳng', en: 'Maths 7: line graphs' },
        url: 'https://www.youtube.com/watch?v=1gPKr-MFxEc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc biểu đồ đoạn thẳng lớp 7 (tiếng Anh)', en: 'Reading line graphs over time grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('reading line graphs change over time grade 7') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thang đo decibel và bảo vệ tai (tiếng Anh)', en: 'Decibel scale noise pollution hearing protection' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('decibel scale noise pollution hearing protection kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhóm đo độ ồn thử quanh trường (giả sử): góc gần cổng lúc 9 giờ chỉ 58 dB, nhưng giờ tan học vọt lên trên 80 dB; còn một phòng phía trong đo 2 lần đều chỉ 45–47 dB. Nam nói: "Đặt bàn đọc sách sát cổng cũng ổn vì lúc 9 giờ khá yên!"',
          en: 'A group tests school noise (assumed): near the gate is 58 dB at 9h but tops 80 dB at dismissal, while an inner room reads 45–47 dB both times. Nam says: "By the gate is fine since 9h is quiet!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Gần cổng 9h 58 dB, tan học trên 80 dB; Góc trong 9h 45 dB, tan học 47 dB (giả sử).', en: 'Near gate 9h 58 dB, dismissal > 80 dB; Inner room 9h 45 dB, dismissal 47 dB (assumed).' }
        },
        prompt: { vi: 'Theo con, đề xuất của Nam có hợp lí không?', en: 'Is Nam’s suggestion reasonable?' },
        options: [
          { text: { vi: 'Hợp lí, chỉ cần yên lúc 9 giờ là đủ', en: 'Yes, being quiet at 9h is enough' } },
          { text: { vi: 'Không, giờ tan học gần cổng vượt 80 dB', en: 'No, dismissal noise near the gate tops 80 dB' } },
          { text: { vi: 'Hợp lí, trên 80 dB vẫn êm như 47 dB', en: 'Yes, over 80 dB is as quiet as 47 dB' } }
        ],
        answer: 1,
        reveal: {
          vi: '**Không hợp lí!** Đo một thời điểm dễ bỏ sót giờ cao điểm: giờ tan học gần cổng vượt **80 dB** (cao hơn nhiều so với mốc 70 dB dùng để so sánh trong bài). Cùng mở biểu đồ bên dưới đo đủ 4 khu vực trong trường nhé!',
          en: '**Not reasonable!** One reading misses peak hours: dismissal near the gate tops **80 dB** (well above the 70 dB comparison mark used in this lesson). Let’s open the chart below to check 4 school zones!'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn lần lượt các địa điểm quanh trường để xem đường biểu đồ dB theo giờ (số đo giả sử) rồi hoàn thành hai nhiệm vụ.',
          en: 'Switch between school locations to view their dB line graphs over time (assumed data), then complete both tasks.'
        },
        widget: 'p7-noise-map/noise-line',
        tasks: [
          { id: 'try-places', auto: true, text: { vi: 'Xem đường dB của ít nhất 3 địa điểm quanh trường.', en: 'Inspect dB line graphs for at least 3 school places.' } },
          { id: 'check-peak', auto: true, text: { vi: 'Xác định đúng giờ ồn nhất tại Sân trường.', en: 'Identify the loudest hour at the School yard.' } },
          { id: 'check-corner', auto: true, text: { vi: 'Chọn đúng nơi đặt góc đọc sách yên tĩnh nhất.', en: 'Pick the quietest place for the reading corner.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đặt nhiều đường dB lên cùng biểu đồ đoạn thẳng giúp ta thấy ngay mốc giờ nào cao hơn mốc so sánh 70 dB và nơi nào yên nhất ở các mốc đã đo.',
            en: 'Plotting dB series on one line graph shows which readings sit above the 70 dB comparison mark and which spot is quietest at the measured hours.'
          } },
          { type: 'chain', title: { vi: 'So hai đường dB và ba quy tắc đọc biểu đồ', en: 'Comparing dB lines and three reading rules' }, items: [
            { svg: picLines, alt: { vi: 'Biểu đồ đoạn thẳng Sân trường (62, 54, 84, 68 dB) và Thư viện (42, 38, 46, 40 dB) với đường mốc so sánh 70 dB.', en: 'Line graph of School yard (62, 54, 84, 68 dB) vs Library (42, 38, 46, 40 dB) with a 70 dB comparison line.' },
              text: { vi: 'Mỗi đường nối 4 mốc đo theo đúng khoảng cách thời gian, đặt cạnh đường **mốc 70 dB** dùng để so sánh.', en: 'Each line connects 4 time-spaced readings beside the **70 dB mark** (chosen for comparison in this lesson).' } },
            { svg: picRules, alt: { vi: 'Ba quy tắc: tác hại với tai do cả độ to lẫn thời gian nghe; biểu đồ đoạn thẳng theo dõi theo giờ; điểm giữa hai mốc không phải số đo.', en: 'Three rules: ear harm depends on loudness and listening time; line graphs track time trends; midpoints are not measured data.' },
              text: { vi: 'Độ to (dB) gắn với biên độ dao động; không tự suy diễn số liệu ở điểm giữa hai mốc đo.', en: 'Loudness (dB) tracks vibration amplitude; never treat midpoints between hours as readings.' } }
          ] },
          { type: 'check', question: { id: 'p7nm-c1', type: 'mcq',
            prompt: { vi: 'Trên biểu đồ Sân trường (7h: 62; 9h: 54; 10h: 84; 11h: 68 dB), có mấy lần đo cao hơn mốc 70 dB dùng để so sánh trong bài?', en: 'On the School yard graph (7h: 62, 9h: 54, 10h: 84, 11h: 68 dB), how many readings are above the 70 dB comparison mark used in this lesson?' },
            options: [
              { text: { vi: '1 mốc đo, vào lúc 10 giờ', en: '1 reading, at 10h' }, correct: true, feedback: { vi: 'Chính xác! Chỉ mốc 10 giờ (84 dB) nằm phía trên đường mốc 70 dB.', en: 'Exact! Only the 10h reading (84 dB) sits above the 70 dB mark.' } },
              { text: { vi: '2 mốc đo, lúc 7 giờ và 10 giờ', en: '2 readings, at 7h and 10h' }, feedback: { vi: 'Lúc 7 giờ sân đo 62 dB, vẫn dưới mốc 70 dB.', en: 'At 7h the yard is 62 dB, still below 70 dB.' } },
              { text: { vi: '2 mốc đo, lúc 10 giờ và 11 giờ', en: '2 readings, at 10h and 11h' }, feedback: { vi: 'Lúc 11 giờ sân đo 68 dB, sát nhưng vẫn dưới 70 dB.', en: 'At 11h the yard is 68 dB, close to yet still below 70 dB.' } },
              { text: { vi: 'Không có mốc đo nào vượt 70 dB', en: 'No readings exceed 70 dB' }, feedback: { vi: 'Quan sát mốc 10 giờ trên biểu đồ: điểm 84 dB nằm cao hơn hẳn đường 70 dB.', en: 'Check 10h on the graph: 84 dB is well above the 70 dB line.' } }
            ],
            explain: { vi: 'Trong 4 mốc đo của Sân trường, chỉ duy nhất lúc 10 giờ (84 dB) cao hơn mốc 70 dB.', en: 'Among the 4 School yard readings, only 10h (84 dB) is above the 70 dB mark.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mốc 70 dB trong bài chỉ để so sánh**, không phải ranh giới "an toàn". Theo WHO, tác hại với tai phụ thuộc **cả mức âm và thời gian nghe**: âm càng to thì càng chỉ nên nghe trong thời gian ngắn.',
            en: '**The 70 dB line in this lesson is only a comparison mark**, not a "safe" limit. WHO notes that harm to hearing depends on **both sound level and listening time**: the louder the sound, the shorter the time it should be heard.'
          } },
          { type: 'check', question: { id: 'p7nm-c2', type: 'mcq',
            prompt: { vi: 'Vì sao nên chọn biểu đồ đoạn thẳng thay vì biểu đồ cột khi theo dõi tiếng ồn tại một điểm theo các mốc giờ?', en: 'Why prefer a line graph over a bar chart when tracking noise at one place across hours?' },
            options: [
              { text: { vi: 'Thấy rõ xu hướng tăng giảm theo giờ', en: 'Shows trends over time clearly' }, correct: true, feedback: { vi: 'Đúng! Độ dốc của các đoạn thẳng làm nổi bật ngay lúc tăng vọt hay giảm mạnh.', en: 'Right! Segment slopes immediately highlight sharp rises and drops.' } },
              { text: { vi: 'Biểu đồ cột không vẽ được đơn vị dB', en: 'Bar charts cannot display dB units' }, feedback: { vi: 'Biểu đồ cột vẫn ghi được dB, nhưng biểu đồ đoạn thẳng phù hợp nhất cho chuỗi thời gian.', en: 'Bar charts can show dB, yet line graphs best reveal time trends.' } },
              { text: { vi: 'Đoạn thẳng tự đo được số dB ở mọi phút trong ngày', en: 'The line measures dB at every single minute' }, feedback: { vi: 'Đoạn nối chỉ thể hiện xu hướng, không thay thế được phép đo thật ở giữa.', en: 'Connecting segments only show trend, not real measurements in between.' } },
              { text: { vi: 'Biểu đồ đoạn thẳng không cần trục tung ghi số', en: 'Line graphs do not need a vertical dB axis' }, feedback: { vi: 'Biểu đồ đoạn thẳng vẫn bắt buộc có trục tung ghi giá trị dB.', en: 'Line graphs still require a vertical dB axis.' } }
            ],
            explain: { vi: 'Biểu đồ đoạn thẳng làm rõ xu hướng tăng, giảm và độ dốc biến động theo thời gian.', en: 'Line graphs highlight trends and how steeply values change over time.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: độ to âm dB, âm to và nghe lâu đều dễ hại tai; biểu đồ đoạn thẳng theo giờ; đo nhiều mốc, chọn đường thấp nhất; tránh lỗi điểm giữa và lệch giờ.', en: 'Four-box map: loudness in dB, loud and long exposure both harm; hourly line graphs; measure many hours and pick the lowest line; avoid midpoint and hour-mismatch traps.' },
          caption: { vi: 'Tóm tắt đo tiếng ồn bằng dB và đọc biểu đồ đoạn thẳng theo giờ.', en: 'Summary of measuring noise in dB and reading hourly line graphs.' }
        },
        keyPoints: [
          { svg: kpDb, alt: { vi: 'Độ to đo bằng dB; âm to và nghe lâu đều dễ hại tai.', en: 'Loudness in dB; loudness and long exposure both matter.' },
            text: { vi: 'Độ to đo bằng dB; mức âm và thời gian nghe đều quan trọng.', en: 'Loudness is measured in dB; sound level and listening time both matter.' } },
          { svg: kpLine, alt: { vi: 'Biểu đồ đoạn thẳng theo dõi xu hướng theo giờ.', en: 'Line graphs track change over hours.' },
            text: { vi: 'Biểu đồ đoạn thẳng theo dõi độ ồn theo giờ và tìm đỉnh.', en: 'Line graphs track hourly noise changes and spot peaks.' } },
          { svg: kpTrap, alt: { vi: 'Điểm giữa hai mốc không phải số đo; đoạn dốc hơn tăng nhanh hơn.', en: 'Midpoints are not readings; steeper lines rise faster.' },
            text: { vi: 'Điểm giữa không phải số đo; đoạn dốc hơn cho thấy tăng nhanh hơn.', en: 'Midpoints are not real data; steeper lines show faster increases.' } },
          { svg: kpQuiet, alt: { vi: 'Đo nhiều giờ, đọc biểu đồ và chọn nơi thấp nhất ở các mốc đã đo.', en: 'Measure multiple hours, read the graph, pick the lowest spot at the readings.' },
            text: { vi: 'Đo nhiều mốc giờ, chọn nơi thấp nhất ở các mốc đã đo.', en: 'Measure several hours and pick the spot lowest at the measured times.' } }
        ],
        links: [
          { lesson: 'p7-sound', note: { vi: 'Bài Âm thanh giải thích mối liên hệ giữa biên độ dao động, độ to (dB) và bảo vệ tai.', en: 'Sound explains how vibration amplitude determines loudness (dB) and ear safety.' } },
          { lesson: 'm7-data', note: { vi: 'Bài Dữ liệu và biểu đồ ôn lại cách đọc đoạn dốc nhất và tránh suy diễn điểm giữa.', en: 'Data and charts reviews reading steepest segments and avoiding midpoint assumptions.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p7nm-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ đoạn thẳng Nhà ăn giả sử: 8h 48 dB, 10h 62 dB, 12h 79 dB, 14h 51 dB; đường nét đứt là mốc so sánh 70 dB.', en: 'Assumed canteen line graph: 8h 48 dB, 10h 62 dB, 12h 79 dB, 14h 51 dB; dashed 70 dB comparison line.' }
            },
            prompt: { vi: 'Nhìn biểu đồ Nhà ăn nối bài Âm thanh và Biểu đồ đoạn thẳng (giả sử). Mốc giờ nào cao hơn mốc so sánh 70 dB và lúc đó biên độ dao động âm thế nào?', en: 'Look at the linked Canteen graph (assumed). Which hour is above the 70 dB comparison mark, and how does sound amplitude compare?' },
            options: [
              { text: { vi: '12 giờ (79 dB) và biên độ lớn nhất', en: '12h (79 dB) with the largest amplitude' }, correct: true, feedback: { vi: 'Chuẩn! Chỉ mốc 12h (79 dB) cao hơn đường 70 dB, tương ứng biên độ dao động âm lớn nhất.', en: 'Spot on! Only 12h (79 dB) is above the 70 dB line, matching the largest vibration amplitude.' } },
              { text: { vi: '10 giờ (62 dB) và biên độ nhỏ nhất', en: '10h (62 dB) with the smallest amplitude' }, feedback: { vi: '62 dB vẫn dưới 70 dB, và 8h (48 dB) mới nhỏ nhất.', en: '62 dB is below 70 dB, and 8h (48 dB) is the lowest.' } },
              { text: { vi: '8 giờ (48 dB) và tần số lớn nhất', en: '8h (48 dB) with the highest frequency' }, feedback: { vi: '48 dB là thấp nhất biểu đồ, và độ to phụ thuộc biên độ chứ không phải tần số.', en: '48 dB is lowest, and loudness depends on amplitude, not frequency.' } },
              { text: { vi: '14 giờ (51 dB) và biên độ bằng 0', en: '14h (51 dB) with zero amplitude' }, feedback: { vi: '51 dB vẫn có âm thanh (biên độ khác 0) và nằm dưới mốc 70 dB.', en: '51 dB still has nonzero amplitude and stays under 70 dB.' } }
            ],
            explain: { vi: 'Tại 12h nhà ăn đạt 79 dB (> 70 dB), nên âm to nhất và có biên độ dao động lớn nhất.', en: 'At 12h the canteen hits 79 dB (> 70 dB), giving the largest vibration amplitude.' } },

          { id: 'p7nm-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo biểu đồ Nhà ăn ở trên (8h: 48 dB; 10h: 62 dB; 12h: 79 dB; 14h: 51 dB), từ 10 giờ đến 12 giờ độ ồn tăng thêm bao nhiêu dB?', en: 'From the Canteen graph above (8h: 48, 10h: 62, 12h: 79, 14h: 51 dB), how many dB does noise increase from 10h to 12h?' },
            answer: 17, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 31, feedback: { vi: 'Số đó là so với mốc 8h; đề hỏi tăng từ 10h (62 dB) lên 12h (79 dB).', en: 'That compares with 8h; find the rise from 10h (62) to 12h (79).' } },
              { value: 28, feedback: { vi: '79 − 51 = 28 là mức giảm từ 12h xuống 14h.', en: '79 − 51 = 28 is the drop from 12h to 14h.' } }
            ],
            wrongFeedback: { vi: 'Lấy mức ồn lúc 12h (79 dB) trừ lúc 10h (62 dB).', en: 'Subtract 10h (62 dB) from 12h (79 dB).' },
            explain: { vi: '79 − 62 = 17 (dB).', en: '79 − 62 = 17 dB.' } },

          { id: 'p7nm-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình đo Sân trường lúc 9 giờ (54 dB) rồi đo Thư viện lúc 10 giờ (46 dB), kết luận: "Sân trường suốt buổi chỉ ồn hơn thư viện 8 dB thôi!" Bình sai ở đâu?', en: 'Binh measures the Yard at 9h (54 dB) and the Library at 10h (46 dB), concluding: "The yard is only 8 dB louder all morning!" What is Binh’s mistake?' },
            options: [
              { text: { vi: 'Đo lệch khung giờ, bỏ sót đỉnh 84 dB', en: 'Mismatched hours miss the 84 dB peak' }, correct: true, feedback: { vi: 'Đúng! So hai nơi phải đo cùng khung giờ; lúc 10 giờ sân trường lên tới 84 dB chứ không phải 54 dB.', en: 'Right! Compare places at the same hour; at 10h the yard reaches 84 dB, not 54 dB.' } },
              { text: { vi: 'Tính nhầm phép trừ 54 − 46', en: 'Miscalculated 54 − 46' }, feedback: { vi: '54 − 46 đúng bằng 8; lỗi của Bình là ghép hai mốc giờ khác nhau.', en: '54 − 46 is 8; Binh’s mistake is pairing readings from different hours.' } },
              { text: { vi: 'Không được đo độ ồn bằng ứng dụng điện thoại', en: 'Phone apps cannot measure school noise' }, feedback: { vi: 'Vẫn đo tham khảo bằng ứng dụng được, nhưng cần đo cùng mốc giờ để so sánh công bằng.', en: 'Phone apps work for reference, as long as hours match fairly.' } },
              { text: { vi: 'Thư viện lúc 9 giờ ồn hơn sân trường rất nhiều', en: 'The library is much louder than the yard at 9h' }, feedback: { vi: 'Lúc 9 giờ thư viện chỉ 38 dB, yên hơn sân trường (54 dB) tới 16 dB.', en: 'At 9h the library is 38 dB, 16 dB quieter than the yard (54 dB).' } }
            ],
            explain: { vi: 'Muốn so sánh độ ồn hai địa điểm phải đối chiếu ở cùng các mốc giờ để không bỏ sót giờ cao điểm.', en: 'Compare two locations at the same hours so peak noise is not missed.' } },

          { id: 'p7nm-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Vẫn theo biểu đồ Nhà ăn (8h: 48 dB; 10h: 62 dB; 12h: 79 dB; 14h: 51 dB), hiệu giữa mức ồn cao nhất và thấp nhất trong 4 lần đo là bao nhiêu dB?', en: 'From the same Canteen graph (48, 62, 79, 51 dB), what is the difference between the highest and lowest readings in dB?' },
            answer: 31, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 28, feedback: { vi: '79 − 51 = 28 chưa dùng mức thấp nhất (48 dB lúc 8h).', en: '79 − 51 = 28 missed the lowest reading (48 dB at 8h).' } },
              { value: 17, feedback: { vi: '79 − 62 = 17 chưa dùng mức thấp nhất (48 dB).', en: '79 − 62 = 17 missed the lowest reading (48 dB).' } }
            ],
            wrongFeedback: { vi: 'Lấy cao nhất (79 dB) trừ thấp nhất (48 dB).', en: 'Subtract the lowest (48 dB) from the highest (79 dB).' },
            explain: { vi: '79 − 48 = 31 (dB).', en: '79 − 48 = 31 dB.' } },

          { id: 'p7nm-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Phòng A đo được 80 dB, phòng B đo được 40 dB (giả sử). Lan nói: "Vì 80 : 40 = 2 nên phòng A ồn gấp đúng 2 lần phòng B." Nhận xét nào đúng?', en: 'Room A reads 80 dB and Room B reads 40 dB (assumed). Lan says: "Since 80 / 40 = 2, Room A is exactly twice as loud." Which response is right?' },
            options: [
              { text: { vi: 'Sai, thang dB không nhân đôi tuyến tính', en: 'No, dB does not scale linearly' }, correct: true, feedback: { vi: 'Chính xác! Thang dB không tỉ lệ thuận kiểu 80 dB = 2 lần 40 dB; 80 dB thực tế ồn hơn rất nhiều.', en: 'Exact! Decibels are not linear; 80 dB is vastly louder than twice 40 dB.' } },
              { text: { vi: 'Đúng hoàn toàn vì 80 chia cho 40 đúng bằng 2 lần', en: 'Yes, because 80 divided by 40 equals exactly 2' }, feedback: { vi: 'Phép chia số học đúng nhưng thang đo dB không tăng tuyến tính theo kiểu nhân đôi.', en: 'The arithmetic is right, yet the dB scale does not scale linearly.' } },
              { text: { vi: 'Phòng B mới ồn hơn vì có số đo dB nhỏ hơn nhiều', en: 'Room B is actually louder since its dB is smaller' }, feedback: { vi: 'Số dB càng lớn âm càng to, chỉ là không tính tỉ lệ bằng cách chia đôi.', en: 'Higher dB always means louder, just not by simple division.' } },
              { text: { vi: 'Hai phòng ồn bằng nhau vì cùng đo bằng đơn vị dB', en: 'Both rooms are equally loud in dB units' }, feedback: { vi: '80 dB ồn hơn 40 dB rất rõ (cao hơn cả mốc so sánh 70 dB trong bài).', en: '80 dB is much louder than 40 dB (it is even above the lesson’s 70 dB comparison mark).' } }
            ],
            explain: { vi: 'Số dB càng lớn âm càng to, nhưng thang dB không tăng tỉ lệ thuận nên 80 dB không phải chỉ to gấp đôi 40 dB.', en: 'Higher dB is louder, yet the dB scale is non-linear so 80 dB is far more than twice as loud as 40 dB.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng số liệu giả sử so sánh 2 vị trí dự kiến đặt góc đọc sách trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed comparison of two candidate reading-corner spots above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Hành lang dãy B: 8h 55, 10h 76, 12h 68, 14h 52 dB; Phòng CLB: 8h 44, 10h 49, 12h 45, 14h 41 dB (giả sử).', en: 'Corridor B: 55, 76, 68, 52 dB; Club room: 44, 49, 45, 41 dB (assumed).' }
        },
        questions: [
          { id: 'p7nm-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng so sánh trên, vào lúc 10 giờ, mức ồn ở Hành lang dãy B (76 dB) cao hơn Phòng câu lạc bộ (49 dB) bao nhiêu dB?', en: 'From the table above, at 10h how many dB louder is Corridor B (76 dB) than the Club room (49 dB)?' },
            answer: 27, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 125, feedback: { vi: 'So cao hơn bao nhiêu thì trừ: 76 − 49 = 27 dB.', en: 'Subtract 76 − 49 = 27 dB, do not add.' } },
              { value: 37, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 16 − 9 = 7, nhớ 1 nên 7 − 5 = 2.', en: 'Check the borrow: 16 − 9 = 7, borrow 1 so 7 − 5 = 2.' } }
            ],
            wrongFeedback: { vi: 'Lấy 76 trừ 49.', en: 'Subtract 49 from 76.' },
            explain: { vi: '76 − 49 = 27 (dB).', en: '76 − 49 = 27 dB.' } },

          { id: 'p7nm-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Trong 4 mốc đo của Phòng câu lạc bộ (44; 49; 45; 41 dB), hiệu giữa mức ồn cao nhất và thấp nhất là bao nhiêu dB?', en: 'Across the 4 Club room readings (44, 49, 45, 41 dB), what is the difference between highest and lowest dB?' },
            answer: 8, tolerance: 0, unit: { vi: 'dB', en: 'dB' },
            commonErrors: [
              { value: 5, feedback: { vi: '49 − 44 = 5 chưa dùng mức thấp nhất (41 dB lúc 14h).', en: '49 − 44 = 5 missed the lowest reading (41 dB at 14h).' } },
              { value: 4, feedback: { vi: '49 − 45 = 4 chưa dùng mức thấp nhất (41 dB).', en: '49 − 45 = 4 missed the lowest reading (41 dB).' } }
            ],
            wrongFeedback: { vi: 'Lấy cao nhất (49 dB) trừ thấp nhất (41 dB).', en: 'Subtract lowest (41 dB) from highest (49 dB).' },
            explain: { vi: '49 − 41 = 8 (dB).', en: '49 − 41 = 8 dB.' } },

          { id: 'p7nm-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chỉ dựa vào 4 mốc giờ đã đo ở bảng trên, vị trí nào yên tĩnh hơn để đặt góc đọc sách?', en: 'Using only the 4 measured hours above, which spot is quieter for a reading corner?' },
            options: [
              { text: { vi: 'Phòng câu lạc bộ, cả 4 mốc đều dưới 50 dB', en: 'Club room, all 4 readings stay under 50 dB' }, correct: true, feedback: { vi: 'Chuẩn! Ở cả 4 mốc đã đo, phòng câu lạc bộ chỉ 41–49 dB, yên hơn Hành lang dãy B. 4 lần đo chưa cho biết cả ngày.', en: 'Spot on! At all 4 measured hours the Club room reads 41–49 dB, quieter than Corridor B. Four readings do not cover the whole day.' } },
              { text: { vi: 'Hành lang dãy B, vì lúc 14 giờ chỉ còn 52 dB', en: 'Corridor B, since it drops to 52 dB at 14h' }, feedback: { vi: 'Lúc 10 giờ Hành lang dãy B vọt lên 76 dB, ồn hơn hẳn phòng câu lạc bộ (49 dB) cùng giờ.', en: 'At 10h Corridor B spikes to 76 dB, far louder than the Club room (49 dB) at the same hour.' } },
              { text: { vi: 'Hai vị trí như nhau vì đều có mốc dưới 60 dB', en: 'Both spots are equal since both drop below 60 dB' }, feedback: { vi: 'Phải xét đủ các mốc giờ, nhất là đỉnh 76 dB của Hành lang dãy B lúc 10 giờ.', en: 'Check every hour, especially Corridor B’s 76 dB peak at 10h.' } },
              { text: { vi: 'Hành lang dãy B, vì có mức chênh lớn hơn', en: 'Corridor B, because its noise swings wider' }, feedback: { vi: 'Góc đọc sách cần mức ồn thấp và ổn định chứ không cần biến động mạnh.', en: 'A reading corner needs low, steady noise, not wide spikes.' } }
            ],
            explain: { vi: 'Ở cả 4 mốc đã đo, Phòng câu lạc bộ (41–49 dB) đều yên hơn Hành lang dãy B (cao nhất 76 dB lúc 10 giờ). Kết luận chỉ đúng tại 4 mốc này; muốn biết các giờ khác cần đo thêm.', en: 'At all 4 measured hours the Club room (41–49 dB) is quieter than Corridor B (peak 76 dB at 10h). This holds only for these 4 readings; other hours would need more measuring.' } }
        ],
        mission: {
          vi: 'Con hãy thử dùng ứng dụng đo dB trên điện thoại (cùng phụ huynh hoặc thầy cô) đo 3 vị trí ở nhà hoặc trường vào 3 khung giờ, vẽ biểu đồ đoạn thẳng rồi chọn góc học tập yên tĩnh nhất nhé.',
          en: 'With a parent or teacher, log dB readings at 3 spots across 3 hours, sketch a line graph, and pick the quietest study corner.'
        }
      },

      review: {
        cards: [
          { id: 'p7nm-r1', front: { vi: 'Tiếng ồn hại tai nhiều hay ít phụ thuộc vào những yếu tố nào? Mốc 70 dB trong bài dùng để làm gì?', en: 'What decides how much noise harms hearing? What is the 70 dB mark in this lesson for?' },
            back: { vi: 'Phụ thuộc cả mức âm (dB) và thời gian nghe: âm càng to, nghe càng lâu càng dễ hại tai (WHO). Mốc 70 dB chỉ để so sánh trong bài.', en: 'Both sound level (dB) and listening time: louder and longer means more risk (WHO). The 70 dB mark is only for comparison in this lesson.' } },
          { id: 'p7nm-r2', front: { vi: 'Độ to của âm (dB) liên hệ thế nào với biên độ dao động của nguồn âm?', en: 'How does sound loudness (dB) relate to the source’s vibration amplitude?' },
            back: { vi: 'Biên độ dao động càng lớn thì âm phát ra càng to và số đo dB càng cao.', en: 'Larger vibration amplitude produces louder sound and a higher dB reading.' } },
          { id: 'p7nm-r3', front: { vi: 'Vì sao đo một mốc giờ duy nhất không đủ để kết luận một vị trí luôn yên tĩnh?', en: 'Why is a single-hour reading not enough to call a location quiet all day?' },
            back: { vi: 'Vì tiếng ồn thay đổi mạnh theo khung giờ (ra chơi, giờ trưa, tan học); cần đo nhiều mốc và so các vị trí ở cùng giờ.', en: 'Noise shifts sharply by hour (recess, lunch, dismissal); measure multiple hours and compare places at matching times.' } },
          { id: 'p7nm-r4', front: { vi: 'Trên biểu đồ đoạn thẳng độ ồn theo giờ (các mốc cách đều), làm sao nhận ra khung giờ tiếng ồn tăng nhanh nhất?', en: 'On an evenly spaced hourly noise line graph, how do you spot the fastest noise increase?' },
            back: { vi: 'Tìm đoạn thẳng đi lên có độ dốc lớn nhất, tức hiệu số dB giữa hai mốc liên tiếp lớn nhất.', en: 'Find the steepest upward segment, where the dB jump between two consecutive hours is largest.' } },
          { id: 'p7nm-r5', front: { vi: 'Dựa vào biểu đồ đoạn thẳng nhiều mốc giờ, tiêu chí nào giúp chọn đúng vị trí đặt góc đọc sách?', en: 'Using a multi-hour line graph, what criterion picks the best reading-corner spot?' },
            back: { vi: 'So các nơi ở cùng mốc giờ; chọn nơi có đường dB thấp nhất ở mọi mốc đã đo, không có đỉnh ồn. Kết luận chỉ đúng cho các mốc đã đo.', en: 'Compare places at the same hours; pick the one whose dB line is lowest at every measured hour with no spikes. The conclusion holds only for the measured hours.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
