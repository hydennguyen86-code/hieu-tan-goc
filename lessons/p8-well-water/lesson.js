/* Lesson: p8-well-water — Nước giếng: trưa nóng thì mát rượi, sáng lạnh sao lại thấy ấm? /
 * Well water: why cool at hot noon yet warm on a cold morning?
 * Mở rộng KHTN 8 — Vật lí: Nhiệt và sự truyền nhiệt.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Đại học Minnesota 2008 (conservancy.umn.edu/bitstreams/f30f8763-8b44-4704-af95-3a77895a9f27/download) [trích]:
 *   nóng lạnh theo mùa truyền xuống đất khoảng 10 tới 15 m; theo ngày đêm chỉ trong 1 m trên cùng;
 *   nhiệt độ nước ngầm gần bằng nhiệt độ trung bình năm của không khí, cao hơn 1 tới 3 °C.
 * - Hội Nước ngầm Nhật Bản (jagh.jp/activities/faq/archive/39/) [trích]:
 *   nước giếng quanh năm gần như một nhiệt độ nên hè thấy mát, đông thấy ấm;
 *   xuống rất sâu thì cứ 100 m nóng thêm khoảng 3 °C.
 * - AN TOÀN: Bộ Y tế, Quyết định 306/QĐ-BYT năm 2026
 *   (thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-306-QD-BYT-2026-Huong-dan-chuyen-mon-Ky-nang-an-toan-trong-moi-truong-nuoc-693719.aspx) [trích]:
 *   giếng luôn đậy nắp chắc; không để trẻ em chơi gần giếng.
 * - AN TOÀN: Công an tỉnh Đắk Lắk (congan.daklak.gov.vn/tin-tuc-su-kien/canh-bao-tai-nan-ngat-khi-9667.html) [trích]:
 *   dưới giếng sâu có thể thiếu oxygen và có khí độc; người xuống cứu dễ gặp nạn theo.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Ngáo ded, https://www.youtube.com/watch?v=CMWJwEs62gc [đọc trọn lời thoại, tiếng Việt]
 *   + U.S. Department of Energy, https://www.youtube.com/watch?v=y_ZGBhy48YI [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-well-water/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot;
  var soilBands = D.soilBands, wellShaft = D.wellShaft, sunIcon = D.sunIcon, therm = D.therm, heatArrow = D.heatArrow;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#60a5fa', WATERBD = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', GROUND = '#78350f',
    SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m|cm|giờ|ngày|tháng|năm|lần|câu|giếng|chai|buổi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|m|cm|h|hours?|days?|months?|years?|times?|cases?|wells?|bottles?|sessions?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 14, 218, 160, '#eff6ff', BLUE, 2, 10) +
    soilBands(22, 68, 202, 98) + wellShaft(122, 68, 86, 26) +
    sunIcon(58, 38, 11) +
    path('M174,38 H202 M188,24 V52 M178,28 L198,48 M198,28 L178,48', BLUE, 2) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'trưa mát, sáng lạnh lại ấm?', 'cool at noon, warm at dawn?', BLUE),
    246
  );

  var figSoil = card(
    rect(14, 14, 372, 142, '#fffbeb', AMBER, 2, 10) +
    soilBands(26, 54, 348, 92) +
    sunIcon(96, 32, 10) + heatArrow(96, 46, 96, 80) +
    heatArrow(200, 56, 200, 106) +
    wellShaft(304, 54, 84, 24) +
    lab(200, 192, 'đất dẫn nhiệt rất kém', 'soil conducts heat poorly', GROUND),
    226
  );

  var figDepth = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    soilBands(26, 48, 348, 98) +
    wellShaft(108, 48, 88, 26) +
    therm(220, 54, 26) + therm(312, 92, 34) +
    path('M240,68 H266', RED, 2.5) + path('M332,110 H358', GREEN, 2.5) +
    lab(200, 192, 'dưới sâu nhiệt ổn định', 'steady deep down', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật (Minnesota)', 'Two real numbers (UMN)', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'Nóng lạnh mùa: 10 tới 15 m', 'Seasonal swing: 10 to 15 m', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Ngày đêm: khoảng 1 m', 'Day–night: about 1 m', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    soilBands(24, 52, 152, 66) + wellShaft(100, 52, 58, 18) +
    rect(216, 18, 168, 108, '#fffbeb', AMBER, 2, 10) +
    soilBands(224, 52, 152, 66) + sunIcon(262, 34, 8) + heatArrow(262, 46, 262, 74) + therm(334, 72, 28) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'đất dẫn kém', 'soil slows heat', GROUND) +
    lab(298, 168, 'mùa: 10–15 m', 'season: 10–15 m', GREEN) +
    lab(102, 228, 'ngày đêm: 1 m', 'day–night: 1 m', BLUE) +
    lab(298, 228, 'xa giếng hở', 'keep off wells', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(44, 96, 158, 52, '#bae6fd', BLUE, 2, 8) +
    rect(36, 36, 42, 42, '#dbeafe', BLUE, 1.8, 6) +
    rect(168, 36, 42, 42, '#fee2e2', RED, 1.8, 6) +
    same(123, 130, '25 °C', INK, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thau 25 °C sao cảm khác?', 'same 25 °C: why different?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(24, 52, 198, 104) +
    therm(58, 54, 18) + therm(102, 68, 24) + therm(146, 86, 28) + therm(190, 104, 34) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đo 4 độ sâu cách nào chắc?', 'which 4-depth test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 46, 36, 102, '#a47148', GROUND, 2, 4) +
    rect(70, 46, 142, 102, '#eff6ff', LINE, 1.8, 4) +
    sunIcon(180, 34, 9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng nhờ lớp dày?', 'which also uses a thick layer?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(24, 46, 198, 110) +
    wellShaft(122, 46, 102, 18) +
    path('M172,56 V148 M166,140 L172,148 L178,140', RED, 2.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phát nhầm ở đâu?', 'where is Phat wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(24, 72, 198, 84) +
    rect(68, 88, 110, 56, '#fef3c7', LINE, 2, 6) +
    path('M64,72 H182', SLATE, 4) +
    sunIcon(122, 42, 11) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bỏ đất, lợp tôn mỏng ra sao?', 'no soil, only thin tin: next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'mặt 24 °C', 'top 24 °C', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'mỗi 2 m: 1/2', 'each 2 m: 1/2', AMBER) +
    rect(8, 88, 186, 64, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'độ sâu 6 m', 'depth 6 m', RED) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'ở sâu 6 m chênh mấy °C?', 'how many °C swing at 6 m?', RED),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '5', '6,0'],
      ['B', '45', '0,2'],
      ['C', '14', '0,8'],
      ['D', '28', '1,5']
    ];
    var s = lab(54, 28, 'Giếng', 'Well', INK) +
      lab(170, 28, 'Sâu (m)', 'Depth (m)', BLUE) +
      lab(314, 28, 'Chênh (°C)', 'Swing (°C)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-well="' + r[0] + '" data-depth="' + r[1] + '" data-swing="' + r[2] + '"') +
        same(54, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        lab(314, y0 + 25, r[2], r[2].replace(',', '.'), INK);
    });
    return card(s + lab(200, 340, 'trại ươm chọn giếng nào?', 'which well fits the nursery?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(22, 64, 90, 94) + wellShaft(67, 64, 80, 22) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(134, 64, 90, 94) + wellShaft(156, 64, 80, 22) +
    path('M174,56 H220', SLATE, 4.5) + sunIcon(198, 36, 10) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    soilBands(24, 54, 198, 104) +
    wellShaft(74, 54, 46, 18) +
    wellShaft(164, 54, 94, 24) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so nông và sâu sao đều?', 'compare shallow vs deep?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Giếng thành cao vẽ nét xám trung tính, không vẽ người trên thành giếng */
    soilBands(28, 76, 194, 78) +
    rect(96, 62, 58, 92, '#e2e8f0', LINE, 2, 4) +
    rect(92, 52, 66, 12, '#cbd5e1', LINE, 1.8, 2) +
    rect(98, 126, 54, 26, WATER, WATERBD, 1.2, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altSoil = q('Mặt trời chiếu xuống các lớp đất nâu đậm dần kèm mũi tên nhiệt đỏ yếu dần và giếng có nắp đậy bên phải.',
    'Sun shines onto darkening brown soil layers with fading red heat arrows and a covered well on the right.');
  var altDepth = q('Giếng có nắp đậy cùng hai nhiệt kế: nhiệt kế trên nông chỉ biến động mạnh, nhiệt kế dưới sâu chỉ ổn định.',
    'Covered well with two thermometers: shallow one shows wide change, deep one shows steady temperature.');
  var altReal = q('Hai khung số thật từ Đại học Minnesota: nóng lạnh mùa xuống 10 tới 15 m; nóng lạnh ngày đêm khoảng 1 m.',
    'Two real University of Minnesota boxes: seasonal swing 10 to 15 m; day–night swing about 1 m.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p8-well-water',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhiệt và sự truyền nhiệt: sao cùng một cái giếng mà trưa nóng thấy mát, sáng lạnh thấy ấm?',
      'A Heat transfer extension: why does the same well feel cool at hot noon yet warm on a cold morning?'),
    terms: [
      q('nhiệt độ', 'temperature'),
      q('nhiệt năng', 'thermal energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('dẫn nhiệt', 'conduction'),
      q('dẫn nhiệt kém', 'poor conductor')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ngáo ded', verified: '2027-01-01',
        title: q('Vì sao nước giếng hè mát, đông ấm?', 'Why well water is cool in summer and warm in winter (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=CMWJwEs62gc' },
      { kind: 'video', lang: 'en', source: 'U.S. Department of Energy', verified: '2027-01-01',
        title: q('Mượn nhiệt của đất để sưởi và làm mát nhà (tiếng Anh)', 'Energy 101: geothermal heat pumps'),
        url: 'https://www.youtube.com/watch?v=y_ZGBhy48YI' }
    ],
    steps: {
      hook: {
        scenario: q('Hè về quê ngoại, trưa trời 37 °C, người lớn kéo gàu nước giếng lên cho con rửa mặt, mát rượi. Tết năm đó trời lạnh, sáng sớm cũng cái giếng đó, nước rửa tay lại thấy ấm. Ngoại cười bảo giếng biết chiều người ta.',
          'In summer at 37 °C noon, an adult draws well water for you to wash your face and it feels crisp and cool. On a chilly Tet morning, water from the same well feels warm. Grandma laughs that the well knows what you want.'),
        prompt: q('Cùng một cái giếng đó, sao trưa nóng thì nước thấy mát rượi mà sáng lạnh lại thấy ấm?',
          'From the very same well, why does the water feel cool at hot noon yet warm on a cold morning?'),
        figure: { svg: figHook, alt: q('Giếng có nắp đậy trong lớp đất nâu dưới mặt trời vàng và bông tuyết xanh cạnh khung dấu hỏi.', 'Covered well in brown soil under a yellow sun and blue snowflake beside a question mark.') },
        options: [
          { text: q('Mạch nước dưới giếng tự hạ nhiệt độ xuống thật lạnh vào mùa hè và tự hâm nóng lên vào mùa đông', 'Underground water cools itself down in summer and actively heats itself up in winter') },
          { text: q('Nước giếng gần như giữ nguyên nhiệt độ; không khí bên trên mới đổi nóng lạnh', 'Well water stays near one temperature while the air above swings hot and cold') },
          { text: q('Do giếng chỉ che bóng râm trên miệng nên trưa che nắng được còn sáng sớm giữ khí nóng trong giếng', 'Because shade over the rim blocks noon sun while trapping warm air inside at dawn') }
        ],
        answer: 1,
        reveal: q('Nước giếng gần như không đổi nhiệt độ quanh năm vì lớp đất dày bên trên dẫn nhiệt rất kém. Trời ngoài nóng lạnh đổi mạnh nên cùng nước đó mà hè thấy mát, đông thấy ấm.',
          'Well water stays nearly the same temperature all year because thick soil above conducts heat poorly. Outside air swings widely, making the same water feel cool in summer and warm in winter.')
      },
      explore: {
        intro: q('Giếng mẫu sâu 5 m, trong năm nước chênh 4 °C ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The model well 5 m deep swinging 4 °C a year in game 1 is supposed. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-well-water/lab',
        tasks: [
          { id: 'p8gg-t1', auto: true, text: q('Mở Nước giếng chênh nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does well water swing more or less? Get 4 cases right on the first guess.') },
          { id: 'p8gg-t2', auto: true, text: q('Mở Chuyện này ở độ sâu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open At which depth does this happen? Get 4 cases right on the first guess.') },
          { id: 'p8gg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm nước giếng chênh ít hơn, nhiều hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the swing smaller, larger, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đất giữ nước giếng ít đổi nhiệt độ', 'Why soil keeps well water nearly steady'),
            items: [
              { svg: figSoil, alt: altSoil,
                text: q('Nắng làm mặt đất tăng **nhiệt năng**, rồi **truyền nhiệt** xuống đất dưới bằng **dẫn nhiệt**.', 'Sunlight adds **thermal energy** at the surface, then **heat transfer** moves downward by **conduction**.') },
              { svg: figSoil, alt: altSoil,
                text: q('Đất **dẫn nhiệt kém**, nên càng xuống sâu phần nóng lạnh từ trên truyền tới càng yếu.', 'Soil is a **poor conductor**, so deeper layers receive much less heat or cold from above.') },
              { svg: figDepth, alt: altDepth,
                text: q('Tới độ sâu cỡ chục mét, đất và nước ngầm quanh năm gần như một **nhiệt độ**.', 'Around ten metres down, soil and groundwater stay at nearly one **temperature** all year.') },
              { svg: figDepth, alt: altDepth,
                text: q('Mức nhiệt đó gần bằng nhiệt độ trung bình cả năm của vùng, trong khi trời trên đổi mạnh.', 'That steady level sits near the yearly air average while surface air swings widely.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Giếng tự lạnh đi mùa hè, tự nóng lên mùa đông? Không: nước gần như giữ nguyên, trời mới đổi.', 'Does a well cool itself in summer and heat itself in winter? No: water stays steady; air changes.') },
          {
            type: 'check',
            question: mc('p8gg-c1', 'explain',
              q('Giả sử Lan vừa cầm ly nước đá, Tú vừa cầm ly nước ấm; hai bạn cùng nhúng tay vô một thau nước giếng 25 °C, Lan kêu ấm, Tú kêu mát. Vì sao?',
                'Suppose Lan just held iced water and Tu held warm water; both dip a hand into a 25 °C well-water tub, and Lan calls it warm while Tu calls it cool. Why?'),
              [
                [q('Phía thau chỗ Lan nhúng tay tình cờ có nước nóng hơn phía chỗ Tú nhúng tay vô', 'The side of the tub where Lan dipped her hand happens to be warmer than Tu’s side'),
                  q('Cùng một thau nước giếng 25 °C để chung một chỗ thì hai bên thau có chênh nhau nhiều không?', 'In one small tub of 25 °C water, would one side really be much warmer than the other?')],
                [q('Bàn tay chỉ cảm thấy nhiệt đang truyền vô hay ra, nên tay lạnh thấy ấm, tay ấm thấy mát', 'Hands sense heat flowing in or out: the cold hand feels warmth, warm feels cool'),
                  q('Thau nước chỉ có một mức 25 °C: nhiệt truyền vô tay lạnh của Lan nên thấy ấm, truyền khỏi tay ấm của Tú nên thấy mát.', 'The tub has one temperature (25 °C): heat flows into Lan’s cold hand and out of Tu’s warm hand.'), true],
                [q('Bàn tay của Lan vừa chạm vô đã lập tức làm cả phần nước quanh tay nóng vọt lên', 'Lan’s hand warms up the water around it the instant she touches the surface'),
                  q('Tay Lan vừa cầm ly nước đá đang lạnh hơn 25 °C; tay lạnh có làm nước nóng lên được không?', 'Lan’s hand just held ice and is colder than 25 °C—can a cold hand heat up warmer water?')],
                [q('Da tay của Tú dày hơn da tay Lan nên lúc nào Tú cũng thấy mọi thứ mát hơn', 'Tu has thicker skin on his hands than Lan, so everything always feels cooler to him'),
                  q('Nếu Tú cầm ly nước đá một lúc rồi nhúng lại vô thau thì Tú có còn thấy mát không?', 'If Tu held the iced glass for a while and dipped again, would the water still feel cool?')]
              ],
              q('Thau nước giếng chỉ có một nhiệt độ là 25 °C. Bàn tay cảm nhận chiều truyền nhiệt: nhiệt truyền vô tay lạnh của Lan nên thấy ấm, truyền ra khỏi tay ấm của Tú nên thấy mát.',
                'The tub holds a single temperature of 25 °C. Hands sense heat-flow direction: heat enters Lan’s cold hand so it feels warm, and leaves Tu’s warm hand so it feels cool.'),
              { svg: figC1, alt: q('Hai ly xanh lạnh và đỏ ấm phía trên một thau nước 25 °C cạnh khung dấu hỏi.', 'Blue cold glass and red warm glass above one 25 °C tub beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật dưới lòng đất', 'Two real numbers underground'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Theo Đại học Minnesota, nóng lạnh theo mùa chỉ truyền xuống đất khoảng 10 tới 15 m.', 'According to the University of Minnesota, seasonal heat and cold reach about 10 to 15 m down.') },
              { svg: figRealNum, alt: altReal,
                text: q('Còn nóng lạnh giữa ngày và đêm chỉ truyền xuống khoảng 1 m đất trên cùng.', 'Day-and-night swings reach only about the top 1 m of soil.') },
              { svg: figDepth, alt: altDepth,
                text: q('Qua lớp đất dày đó, nước ngầm giữ nhiệt gần bằng mức trung bình cả năm của vùng.', 'Beneath that thick soil, groundwater stays close to the region’s yearly average temperature.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước giếng mát chỉ vì trong giếng tối? Không đủ: cái lu đậy nắp giữa sân cũng tối mà trưa vẫn nóng.', 'Cool only because wells are dark? Not enough: a covered jar in a sunny yard is dark yet gets hot.') },
          {
            type: 'check',
            question: mc('p8gg-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết càng xuống sâu nhiệt độ đất có càng ít đổi không. Cách đo nào chắc nhất?',
                'Suppose scientists want to check whether soil temperature changes less with depth. Which test is clearest?'),
              [
                [q('Đo nhiệt độ mặt đất vào buổi trưa nắng rồi đo lớp đất sâu vào buổi khuya để so hai con số', 'Measure the surface at hot noon and measure deep soil late at night to compare the two numbers'),
                  q('Đo hai độ sâu ở hai giờ khác hẳn nhau thì sao tách được tác động của độ sâu và giờ đo?', 'Measuring at two different hours mixes depth with time of day—can that isolate depth?')],
                [q('Cắm nhiệt kế đo mỗi độ sâu đúng một lần duy nhất trong buổi sáng rồi kết luận ngay', 'Insert thermometers and measure each depth only once in the morning before concluding'),
                  q('Đo đúng một lần thì có thấy nhiệt độ mỗi độ sâu thay đổi nhiều hay ít theo thời gian không?', 'Can a single reading show how much each depth changes over time?')],
                [q('Đo lớp nông ngoài ruộng ẩm còn lớp sâu đo dưới sân xi măng phơi nắng để so với nhau', 'Measure the shallow layer in a wet field and the deep layer under a sunny concrete yard'),
                  q('Khác cả vị trí lẫn mặt phủ thì sao biết sự khác biệt là do độ sâu gây ra?', 'Different ground covers and locations mix factors—what must stay the same?')],
                [q('Tại cùng một chỗ, cắm nhiệt kế ở 4 độ sâu rồi đọc số mỗi 3 giờ liên tục suốt 5 ngày', 'At one spot, place thermometers at 4 depths and read them every 3 hours for 5 full days'),
                  q('Đặt ở cùng một chỗ với 4 độ sâu và đọc đều mỗi 3 giờ suốt 5 ngày cho thấy rõ độ biến động từng lớp.', 'Keeping one spot across 4 depths and logging every 3 hours for 5 days cleanly tracks each layer’s swing.'), true]
              ],
              q('Đặt nhiệt kế ở 4 độ sâu tại cùng một chỗ rồi đọc đều mỗi 3 giờ suốt 5 ngày giữ nguyên mọi yếu tố khác và ghi lại trọn vẹn mức dao động của từng lớp đất.',
                'Placing thermometers at 4 depths in one spot and reading every 3 hours for 5 days holds other factors equal and captures each layer’s full swing.'),
              { svg: figC2, alt: q('Bốn nhiệt kế cắm ở bốn độ sâu tăng dần trong cùng một mảnh đất cạnh khung dấu hỏi.', 'Four thermometers placed at four increasing depths in one patch of soil beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo thành giếng, không tự múc nước, không xuống giếng. Giếng hở nắp: tránh xa, báo người lớn. Có người rớt: gọi 114 hoặc 113.', 'Never climb the rim, draw water alone or go down a well. Open well: keep away and tell an adult. If someone falls in: call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: đất dẫn nhiệt kém, mùa 10 tới 15 m, ngày đêm 1 m, tránh giếng hở.', 'Summary: soil slows heat, seasonal 10 to 15 m, day–night 1 m, stay off wells.') },
        keyPoints: [
          { svg: figSoil, alt: altSoil, text: q('Đất dẫn nhiệt kém nên nóng lạnh truyền xuống rất chậm.', 'Soil conducts heat poorly, slowing heat transfer downward.') },
          { svg: figDepth, alt: altDepth, text: q('Nước giếng gần như giữ một nhiệt độ; trời ngoài mới đổi.', 'Well water stays nearly steady; outside air changes.') },
          { svg: figRealNum, alt: altReal, text: q('Nóng lạnh mùa xuống 10 tới 15 m; ngày đêm khoảng 1 m.', 'Seasonal swing reaches 10 to 15 m; day–night about 1 m.') },
          { svg: figHook, alt: q('Cùng một nước giếng mà hè thấy mát, sáng lạnh thấy ấm.', 'The same well water feels cool in summer and warm on cold mornings.'), text: q('Trời nóng thấy nước mát, trời lạnh lại thấy nước ấm.', 'The same water feels cool on hot days and warm on cold ones.') },
          { svg: figA3, alt: q('Giếng thành cao, không trèo thành và báo người lớn đậy nắp.', 'High-walled well: never climb rims and tell an adult to cover open wells.'), text: q('Không trèo thành hay xuống giếng; thấy giếng hở báo người lớn.', 'Never climb or enter wells; tell an adult about open wells.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối với bài Truyền nhiệt: dẫn nhiệt chậm qua lớp đất dày.', 'Links to Heat transfer: slow conduction through thick soil.') },
          { lesson: 'p8-thermal-energy', note: q('Nối với bài Nhiệt năng: nhiệt truyền từ nơi nóng sang lạnh.', 'Links to Thermal energy: heat moves from warm to cool.') }
        ]
      },
      practice: {
        questions: [
          mc('p8gg-p1', 'connect',
            q('Nối với bài Truyền nhiệt: chuyện nào dưới đây cũng nhờ một lớp dày dẫn nhiệt kém làm bên trong ít đổi nhiệt độ?',
              'Link to Heat transfer: which everyday case also uses a thick, poorly conducting layer to keep the inside steady?'),
            [
              [q('Nhà tường đất dày, buổi trưa nắng gắt bước vô trong nhà vẫn thấy mát mẻ dễ chịu', 'A house with thick earthen walls that still feels cool inside at hot midday'),
                q('Tường đất dày dẫn nhiệt kém nên ngăn bớt nhiệt từ nắng ngoài trời truyền vô trong nhà, giống lớp đất quanh giếng.', 'Thick earthen walls conduct heat poorly, keeping midday heat out just like soil around a well.'), true],
              [q('Bật quạt gió thổi mạnh thẳng vô sào phơi đồ giúp quần áo ướt mau khô ráo hơn', 'Turning a fan directly onto a clothesline so wet clothes dry much faster'),
                q('Quạt thổi giúp nước bay hơi nhanh hơn; chuyện đó có nhờ lớp vật liệu dày dẫn nhiệt kém không?', 'A fan speeds up evaporation—does that rely on a thick insulating layer?')],
              [q('Cán muỗng inox cắm trong tô canh nóng một lúc lâu thì nóng dần lên tới tận tay cầm', 'A stainless-steel spoon handle sitting in hot soup growing warm up to the grip'),
                q('Inox là kim loại dẫn nhiệt tốt hay dẫn nhiệt kém mà nhiệt lên tận tay cầm?', 'Does stainless steel conduct heat well or poorly if heat travels right up the handle?')],
              [q('Ánh nắng buổi sáng chiếu thẳng xuyên qua tấm cửa kính trong suốt làm ấm lưng người ngồi', 'Morning sunlight shining straight through a clear glass window to warm someone’s back'),
                q('Nắng chiếu thẳng qua kính truyền nhiệt qua bức xạ; có phải nhờ lớp dày ngăn nhiệt không?', 'Sunlight shining through clear glass transfers heat by radiation—does that block heat with a thick wall?')]
            ],
            q('Tường đất dày có tính dẫn nhiệt kém như lớp đất bao quanh giếng nên nhiệt buổi trưa truyền vô rất chậm, giữ bên trong nhà ít đổi nhiệt độ.',
              'Thick earthen walls conduct heat poorly just like soil around a well, slowing midday heat entry so indoor temperature stays steady.'),
            { svg: figP1, alt: q('Bức tường đất nâu dày ngăn bên ngoài có mặt trời với bên trong nhà cạnh khung dấu hỏi.', 'Thick brown earthen wall separating a sunny outside from a cool room beside a question mark.') }),
          mc('p8gg-p2', 'find-error',
            q('Bạn Phát nói: “Càng đào sâu nước càng lạnh, khoan tới 1 000 m chắc gặp nước đá.” Bạn Phát nhầm ở đâu?',
              'Phat says: “The deeper you dig, the colder water gets—drilling to 1,000 m must hit ice.” Where is Phat wrong?'),
            [
              [q('Nhầm vì tới độ sâu 1 000 m không bao giờ còn khe đá hay mạch nước ngầm nào tồn tại nữa', 'Wrong because no rock cracks or underground water can ever exist at 1,000 m depth'),
                q('Ở đó có mạch nước hay không thì đã trả lời được ý “càng sâu càng lạnh” chưa?', 'Does whether water exists there settle the claim that deeper means colder?')],
              [q('Nhầm vì xuống 15 m là lạnh tới mức thấp nhất rồi, đào thêm nữa nhiệt độ đứng yên mãi', 'Wrong because 15 m is as cold as it gets, and deeper down the temperature never changes'),
                q('Núi lửa phun dung nham từ đâu lên? Chuyện đó cho con biết gì về nơi rất sâu?', 'Where does lava from a volcano come from? What does that tell you about the very deep ground?')],
              [q('Nhầm vì qua khỏi chục mét đầu, càng xuống sâu đất càng nóng dần lên do lòng Trái Đất rất nóng', 'Wrong: past the top layer, deeper rock grows hotter since Earth’s interior is hot'),
                q('Qua lớp vài chục mét đầu, càng xuống rất sâu đất càng nóng lên vì bên trong Trái Đất rất nóng.', 'Past the first tens of metres, going much deeper gets hotter because Earth’s interior is very hot.'), true],
              [q('Nhầm vì ở độ sâu 1 000 m nhiệt độ đất vẫn hoàn toàn thay đổi y hệt nắng mưa ngoài sân', 'Wrong because at 1,000 m underground soil temperature still swings just like yard weather'),
                q('Trong bài, nóng lạnh theo mùa chỉ truyền xuống tới chừng mấy mét?', 'In the lesson, about how many metres down does seasonal heat and cold reach?')]
            ],
            q('Nước giếng thấy mát vào mùa hè chỉ vì lớp đất che bớt nắng nóng, không phải càng sâu càng lạnh. Qua khỏi vài chục mét đầu, càng xuống sâu đất càng nóng dần lên vì bên trong Trái Đất rất nóng.',
              'Well water feels cool in summer only because soil shields it from hot air, not because depth always means colder. Deeper down, rock warms up due to Earth’s hot interior.'),
            { svg: figP2, alt: q('Giếng khoan sâu trong các lớp đất nâu kèm mũi tên đỏ chỉ xuống sâu cạnh khung dấu hỏi.', 'Deep shaft through brown soil layers with a red downward arrow beside a question mark.') }),
          mc('p8gg-p3', 'what-if',
            q('Giả sử một hầm chứa khoai nằm dưới lớp đất dày 4 m; người ta xúc hết lớp đất đó, chỉ đậy lại bằng tấm tôn mỏng. Trong hầm dễ ra sao?',
              'Suppose a potato cellar lies under 4 m of soil, and someone removes all the soil, leaving only a thin sheet of tin. What happens inside?'),
            [
              [q('Trong hầm vẫn giữ nguyên nhiệt độ ổn định suốt cả ngày đêm y như lúc còn lớp đất 4 m', 'Inside stays at the exact same steady temperature day and night as under 4 m of soil'),
                q('Tấm tôn mỏng dẫn nhiệt nhanh hay chậm so với lớp đất dày 4 m?', 'Does a thin metal sheet conduct heat quickly or slowly compared with 4 m of soil?')],
              [q('Buổi trưa nóng hầm hập, khuya nguội mau, nhiệt độ trong hầm đổi mạnh theo trời bên ngoài', 'Noon turns hot and night cools fast as cellar temperature follows outdoor air'),
                q('Bỏ lớp đất dày 4 m và thay bằng tấm tôn mỏng dẫn nhiệt tốt làm nhiệt truyền vô ra rất nhanh theo trời.', 'Removing 4 m of soil for thin, well-conducting tin lets heat pass in and out quickly with the weather.'), true],
              [q('Trong hầm lạnh hẳn đi suốt cả trưa nắng vì tấm tôn mỏng ngăn được toàn bộ nhiệt Mặt Trời', 'Inside turns much colder even at hot noon because thin tin blocks all heat from the Sun'),
                q('Con từng đứng dưới mái tôn giữa trưa chưa? Lúc đó thấy mát hay nóng?', 'Have you ever stood under a tin roof at noon? Did it feel cool or hot?')],
              [q('Trong hầm chỉ nóng lên đúng một lần vào buổi sáng rồi giữ nguyên mức nóng đó suốt cả tuần', 'Inside warms up just once in the morning and stays locked at that warm temperature all week'),
                q('Khi đêm xuống trời lạnh đi, nhiệt qua tấm tôn mỏng có thoát ra ngoài nhanh không?', 'When night turns cold, does heat escape rapidly through a thin metal sheet?')]
            ],
            q('Lớp đất dày 4 m dẫn nhiệt kém giúp hầm khoai ổn định nhiệt độ. Khi bỏ lớp đất đó và chỉ đậy tấm tôn mỏng dẫn nhiệt nhanh, hầm sẽ trưa nóng hầm hập và khuya nguội mau theo thời tiết.',
              'Four metres of poorly conducting soil kept the cellar steady. Replacing it with thin, well-conducting tin makes the cellar heat up rapidly at noon and cool fast at night.'),
            { svg: figP3, alt: q('Hầm khoai bên dưới tấm tôn xám mỏng dưới mặt trời vàng cạnh khung dấu hỏi.', 'Potato cellar covered only by a thin grey tin sheet under a yellow sun beside a question mark.') }),
          {
            id: 'p8gg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mặt đất lúc nóng nhất và lạnh nhất trong năm chênh nhau 24 °C; cứ xuống sâu thêm 2 m thì độ chênh còn một nửa. Ở sâu 6 m, độ chênh là bao nhiêu °C?',
              'Suppose surface temperature swings 24 °C over a year, and every extra 2 m of depth halves the swing. What is the swing in °C at 6 m deep?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: mặt đất 24 °C, thêm 2 m còn 1/2, độ sâu 6 m và ô dấu hỏi độ chênh.', 'Three tiles: surface 24 °C, each 2 m half, depth 6 m, plus a question mark for swing.') },
            answer: 3, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 12, feedback: q('Con mới xuống tới độ sâu 2 m thôi. Còn phải xuống thêm mấy bậc nữa mới tới 6 m?', 'You have only gone down to 2 m. How many more steps until you reach 6 m?') },
              { value: 4, feedback: q('Con vừa chia cho số mét. Đề nói mỗi bậc 2 m thì độ chênh đổi ra sao?', 'You divided by the number of metres. What does the question say happens at each 2 m step?') },
              { value: 18, feedback: q('Con vừa trừ số mét vô số độ. Chữ “còn một nửa” trong đề là phép tính gì?', 'You subtracted metres from degrees. What operation does “drops to half” mean?') }
            ],
            wrongFeedback: q('Chưa đúng. Con thử vẽ một cột đất, đánh dấu từng bậc 2 m và ghi độ chênh ở mỗi vạch xem?', 'Not yet. Try drawing a column of soil, mark each 2 m step and write the swing beside each mark?'),
            hint: q('Ở vạch 2 m độ chênh còn bao nhiêu? Con cứ làm vậy tiếp cho các vạch sau được không?', 'What is the swing at the 2 m mark? Can you carry on the same way for the next marks?'),
            explain: q('Từ mặt đất xuống 6 m có 6 : 2 = 3 lần giảm một nửa. Độ chênh giảm lần lượt: 24 °C → 12 °C → 6 °C → 3 °C.',
              'Going 6 m deep takes 6 / 2 = 3 halvings. The swing drops step by step: 24 °C → 12 °C → 6 °C → 3 °C.')
          },
          {
            id: 'p8gg-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng nhiệt đi từ ánh nắng xuống tới nước ngầm theo đúng thứ tự.',
              'Put these 5 stages of heat moving from sunlight down to groundwater in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nắng chiếu xuống mặt đất', 'Sunlight shines onto the ground') },
              { text: q('Mặt đất nóng lên rõ rệt', 'The ground surface warms up clearly') },
              { text: q('Lớp đất ngay bên dưới nóng theo', 'The soil layer just below warms too') },
              { text: q('Các lớp sâu hơn chỉ ấm lên rất ít', 'Deeper layers warm up only slightly') },
              { text: q('Tới chỗ nước ngầm thì gần như không đổi', 'At groundwater depth it stays nearly unchanged') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nắng chiếu làm mặt đất nóng lên trước, rồi nhiệt truyền dần xuống lớp đất sát bên dưới, yếu đi ở các lớp sâu hơn và tới chỗ nước ngầm thì gần như không đổi.',
              'Sunlight warms the surface first, heat conducts to the layer just below, weakens in deeper layers, and leaves groundwater nearly unchanged.')
          },
          mc('p8gg-p6', 'real-world',
            q('Bảng bốn giếng giả sử ở bốn vùng: sâu 5 tới 45 m, chênh 0,2 tới 6,0 °C. Trại ươm cây cần chênh không quá 1 °C và sâu không quá 20 m. Chọn giếng nào?',
              'Four supposed wells across regions: depth 5 to 45 m, swing 0.2 to 6.0 °C. A nursery needs swing at most 1 °C and depth at most 20 m. Which well?'),
            [
              [q('Giếng A, vì chỉ sâu 5 m là nông nhất bảng nên tiết kiệm chi phí khoan nhiều nhất', 'Well A, because 5 m is the shallowest depth in the table and saves the most drilling cost'),
                q('Giếng A sâu 5 m (không quá 20 m), nhưng độ chênh 6,0 °C có đạt mức không quá 1 °C không?', 'Well A is 5 m deep (within 20 m), yet is a 6.0 °C swing at most 1 °C?')],
              [q('Giếng B, vì độ chênh chỉ 0,2 °C là ổn định nhiệt độ nhất trong cả bốn giếng', 'Well B, because a 0.2 °C swing is the steadiest water temperature of all four wells'),
                q('Giếng B chênh 0,2 °C (đạt dưới 1 °C), nhưng độ sâu 45 m có vượt quá mức 20 m không?', 'Well B swings 0.2 °C (within 1 °C), yet does 45 m exceed the 20 m depth limit?')],
              [q('Giếng C, vì sâu 14 m và chênh 0,8 °C đều đạt cả hai yêu cầu trại ươm đặt ra', 'Well C, because 14 m depth and 0.8 °C swing meet both of the nursery’s limits'),
                q('Giếng C đạt cả hai mức: sâu 14 m là chưa tới 20 m, và chênh 0,8 °C là chưa tới 1 °C.', 'Well C meets both limits: 14 m is under 20 m, and a 0.8 °C swing is under 1 °C.'), true],
              [q('Giếng D, vì sâu 28 m và chênh 1,5 °C nằm ở mức trung bình giữa các giếng còn lại', 'Well D, because 28 m depth and 1.5 °C swing sit neatly in the middle of the table'),
                q('So 28 m với 20 m và 1,5 °C với 1 °C: giếng D có đạt yêu cầu cột nào không?', 'Compare 28 m to 20 m and 1.5 °C to 1 °C: does Well D meet either limit?')]
            ],
            q('Giếng A chênh quá lớn (6,0 °C), giếng B khoan quá sâu (45 m), giếng D trượt cả hai cột (28 m; 1,5 °C). Chỉ giếng C (sâu 14 m; chênh 0,8 °C) đạt cả hai yêu cầu.',
              'Well A swings too much (6.0 °C), Well B is too deep (45 m), and Well D misses both (28 m; 1.5 °C). Only Well C (14 m; 0.8 °C) passes both.'),
            { svg: figP6, alt: q('Bảng bốn giếng giả sử A, B, C, D với hai cột độ sâu (m) và độ chênh nhiệt độ (°C).', 'Table of four supposed wells A, B, C, D with depth (m) and temperature swing (°C) columns.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng nhiệt độ nước giếng, cùng một tình huống an toàn thực tế bên miệng giếng.',
          'Two supposed well-water investigation scenarios, plus one real-life safety moment beside a well.'),
        questions: [
          mc('p8gg-a1', 'real-world',
            q('Giả sử hai giếng khoan cạnh nhau, cùng độ sâu, cùng máy bơm; trưa vòi giếng phải luôn nóng hơn vòi giếng trái; ống giếng phải chạy nổi trên sân nắng. Nghi gì và kiểm sao?',
              'Suppose two equal side-by-side wells share depth and pump; at noon the right tap runs warmer than the left, and its pipe crosses a sunny yard. Suspect what and test how?'),
            [
              [q('Nghi ống phơi nắng làm nước nóng lên; người lớn che ống 3 ngày, bỏ che 3 ngày, đo hai vòi cùng giờ trưa', 'Suspect the sunlit pipe warms the water; adults shade it 3 days then uncover 3 days, measuring both taps at noon'),
                q('Người lớn che mát đoạn ống 3 ngày rồi bỏ che 3 ngày và đo hai vòi cùng giờ trưa giúp kiểm chứng rõ.', 'Having adults shade the pipe 3 days then uncover it 3 days while measuring both taps at noon isolates sunlight cleanly.'), true],
              [q('Nghi mạch nước dưới giếng phải tự nóng hơn; chỉ sờ tay vào vòi giếng phải đúng 1 buổi trưa rồi kết luận', 'Suspect groundwater under the right well is hotter; touch the right tap 1 noon and conclude'),
                q('Hai giếng sát nhau, cùng độ sâu. Vậy trên đường nước đi tới hai vòi còn gì khác nhau?', 'The wells are side by side and equally deep. So what differs along the way to each tap?')],
              [q('Nghi máy bơm giếng phải hỏng; đổi sang đo vòi giếng phải lúc sáng sớm rồi so với vòi giếng trái lúc trưa', 'Suspect a broken right pump; measure the right tap at dawn and compare it with the left tap at noon'),
                q('Đo hai vòi ở hai giờ khác hẳn nhau thì có so công bằng được không?', 'Can measuring the two taps at different times of day give a fair comparison?')],
              [q('Nghi nước giếng trái chảy mạnh hơn; chỉ nhìn lượng nước chảy ra ở hai vòi trong 1 phút mà không đo nhiệt kế', 'Suspect stronger flow on the left; watch water flow from both taps for 1 minute without any thermometer'),
                q('Nước chảy mạnh hay yếu có cho con biết vì sao vòi phải nóng hơn không?', 'Does strong or weak flow tell you why the right tap is hotter?')]
            ],
            q('Hai giếng cùng độ sâu và cùng máy bơm, chỉ khác đoạn ống giếng phải chạy nổi dưới nắng. Người lớn che mát ống 3 ngày rồi bỏ che 3 ngày, đo cả hai vòi cùng giờ trưa sẽ kiểm chứng rõ.',
              'Both wells share depth and pump, differing only in the exposed sunlit pipe. Having adults shade the pipe 3 days then uncover it 3 days while testing both taps at noon checks this clearly.'),
            { svg: figA1, alt: q('Giếng trái không có ống phơi nắng, giếng phải có ống nổi dưới mặt trời vàng cạnh khung dấu hỏi.', 'Left well without an exposed pipe; right well with a surface pipe under a yellow sun beside a question mark.') }),
          mc('p8gg-a2', 'real-world',
            q('Giả sử lớp con muốn biết nước giếng đào nông hay giếng khoan sâu ít đổi nhiệt độ hơn trong năm. So sao cho công bằng?',
              'Suppose your class wants to know whether shallow dug wells or deep drilled wells stay steadier in temperature over a year. How compare fairly?'),
            [
              [q('Đo 1 giếng đào vào mùa hè nóng và đo 1 giếng khoan vào mùa đông lạnh rồi so hai con số đó', 'Measure 1 dug well in hot summer and 1 drilled well in cold winter, then compare those two numbers'),
                q('Đo hai loại giếng ở hai mùa khác nhau và chỉ 1 lần mỗi loại thì sao thấy độ chênh cả năm?', 'Measuring each well type once in a different season cannot show its full-year swing—what is needed?')],
              [q('Chỉ đo 1 giếng đào và 1 giếng khoan ở hai tỉnh khác khí hậu nhau trong đúng một buổi sáng', 'Measure 1 dug well and 1 drilled well in two provinces with different climates on a single morning'),
                q('Khác khí hậu lại chỉ đo đúng 1 buổi sáng thì sao so được mức biến động trong suốt cả năm?', 'Different climates and just one morning cannot measure yearly variation—what must stay matched?')],
              [q('Hỏi cảm giác của vài người dân trong xóm xem nước giếng nào mát hơn mà không cần dùng nhiệt kế', 'Ask a few neighbours which well feels cooler by hand without using any thermometer'),
                q('Cảm giác bằng tay thay đổi theo thời tiết; nó có thay được số đo nhiệt kế suốt 12 tháng không?', 'Hand sensation shifts with weather—can it replace thermometer logs over 12 months?')],
              [q('Cùng xóm, 3 giếng mỗi loại, đo hàng tháng suốt 12 tháng, cùng giờ, cùng nhiệt kế, người lớn xả nước đọng trước', 'Same hamlet, 3 wells each, monthly for 12 months, same hour and thermometer, adults flushing pipe water'),
                q('Cùng xóm, đủ 3 giếng mỗi loại, đo suốt 12 tháng cùng giờ, cùng nhiệt kế và xả bỏ nước đọng giúp so sánh công bằng.', 'Same hamlet, 3 wells per type, monthly logs for 12 months at one hour with one thermometer after flushing stagnant water isolates depth fairly.'), true]
            ],
            q('Chọn cùng một xóm, 3 giếng mỗi loại, đo đều mỗi tháng suốt 12 tháng, cùng giờ, cùng loại nhiệt kế và nhờ người lớn bơm xả phần nước đọng trong ống trước khi đo giúp so sánh công bằng.',
              'Picking 3 wells of each type in one hamlet, logging monthly for 12 months at the same hour with the same thermometer after adults flush stagnant pipe water isolates depth fairly.'),
            { svg: figA2, alt: q('Giếng đào nông bên trái và giếng khoan sâu bên phải trong cùng nền đất nâu cạnh khung dấu hỏi.', 'Shallow dug well on the left and deep drilled well on the right in the same brown soil beside a question mark.') }),
          {
            id: 'p8gg-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe nói nước giếng mát, leo lên thành giếng chồm đầu xuống coi. Con nói gì và làm gì?',
              'Your younger sibling hears well water is cool and climbs onto the well rim to lean over and peek down. What do you say and do?'),
            figure: { svg: figA3, alt: q('Giếng thành cao vẽ bằng nét xám trung tính, không vẽ người, cạnh khung dấu hỏi.', 'High-walled well drawn in neutral grey with no person, beside a question mark.') },
            points: [
              q('Giữ em lại ngay, đỡ em xuống đất và dắt ra thật xa miệng giếng.', 'Hold your sibling at once, bring them down to the ground, and step well away.'),
              q('Giải thích giếng rất sâu, thành trơn, trượt tay là rớt xuống nguy hiểm.', 'Explain the well is deep and slippery, so one slip can cause a dangerous fall.'),
              q('Nhờ người lớn ra đậy nắp giếng chắc lại và múc nước giúp nếu cần.', 'Ask an adult to cover the well tightly and draw water if needed.')
            ],
            model: q('Em xuống ngay, nguy hiểm lắm! Để mình đỡ em xuống đất rồi dắt ra xa. Thành giếng trơn và giếng rất sâu, chồm xuống dễ trượt tay rớt xuống lắm. Tụi mình đứng ngoài này gọi người lớn ra đậy nắp giếng lại nha.', 'Come down now, it is very dangerous! Let me help you to the ground and lead you away. The rim is slippery and the well is very deep, so leaning over could make you fall in. Let us stand back here and call an adult to close the lid.'),
            explain: q('Câu trả lời tốt giữ em lại, đưa em xuống đất và ra xa miệng giếng, giải thích giếng sâu dễ trượt rớt, rồi nhờ người lớn đậy nắp giếng và múc nước giúp.',
              'A strong answer holds the sibling, brings them safely away from the rim, explains the deep fall hazard, and calls an adult to cover the well and draw water.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không ra giếng): lấy 2 chai nước nhỏ cùng nước máy, đậy nắp; chai 1 vùi giữa thùng đất khô hay cát phủ dày ít nhất 10 cm quanh chai; chai 2 đặt cạnh thùng; để cả hai ngoài nắng nhẹ 1 giờ; nhờ người lớn đo nhiệt độ nước hai chai trước và sau; làm 3 buổi, kẻ bảng; viết 2 câu: chai nào đổi ít hơn, và lớp đất giống phần nào quanh cái giếng.',
          'At-home task (stay away from wells): fill 2 small capped bottles with tap water; bury bottle 1 in a tub of dry soil or sand with at least 10 cm all around; place bottle 2 beside the tub; leave both in mild sun for 1 hour; ask an adult to measure water temperature before and after; repeat for 3 sessions in a table; write 2 sentences on which bottle changed less and what part around a well the soil matches.')
      },
      review: {
        cards: [
          { id: 'p8gg-r1', front: q('Vì sao cùng nước giếng mà trưa nóng thấy mát, sáng lạnh lại thấy ấm?', 'Why does the same well water feel cool at hot noon yet warm on a cold morning?'),
            back: q('Nước giếng gần như giữ một nhiệt độ quanh năm; không khí bên trên đổi nóng lạnh mạnh nên cảm giác khác nhau.', 'Well water stays near one temperature all year; outside air swings hot and cold, changing how it feels.') },
          { id: 'p8gg-r2', front: q('Lớp đất dày bên trên có vai trò gì đối với nhiệt độ nước giếng?', 'What role does the thick soil layer above play in well-water temperature?'),
            back: q('Đất dẫn nhiệt kém nên ngăn bớt phần nóng của mùa hè và phần lạnh của mùa đông truyền xuống sâu.', 'Soil conducts heat poorly, damping summer heat and winter cold before they reach deep water.') },
          { id: 'p8gg-r3', front: q('Theo Đại học Minnesota, nóng lạnh theo mùa và theo ngày đêm xuống đất sâu cỡ nào?', 'According to the University of Minnesota, how deep do seasonal and daily swings reach?'),
            back: q('Nóng lạnh theo mùa xuống khoảng 10 tới 15 m; còn nóng lạnh giữa ngày và đêm chỉ khoảng 1 m trên cùng.', 'Seasonal swings reach about 10 to 15 m; day-and-night swings reach only about the top 1 m.') },
          { id: 'p8gg-r4', front: q('Có phải nước giếng mát chỉ vì trong lòng giếng tối, không có nắng?', 'Is well water cool just because the inside of the well is dark?'),
            back: q('Không đủ: cái lu đậy nắp giữa sân cũng tối mà trưa vẫn nóng; chính lớp đất dày dẫn nhiệt kém mới giữ nhiệt ổn định.', 'Not enough: a covered jar in the yard is dark yet gets hot; thick poorly conducting soil keeps well water steady.') },
          { id: 'p8gg-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi ở gần giếng nước?', 'What safety rule must you follow around a water well?'),
            back: q('Không trèo thành giếng, không tự múc nước, không xuống giếng. Giếng hở nắp: tránh xa, báo người lớn. Có người rớt giếng: gọi người lớn và gọi 114 hoặc 113.', 'Never climb the rim, draw water alone or go down a well. Open well: keep away, tell an adult. If someone falls in: call an adult and call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
