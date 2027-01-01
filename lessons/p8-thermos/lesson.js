/*
 * p8-thermos — Cái phích nước: không cắm điện sao nước nóng tới sáng?
 * Mở rộng cho Dẫn nhiệt, Đối lưu và Bức xạ nhiệt (KHTN 8).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Royal Institution, https://www.rigb.org/explore-science/explore/collection/james-dewars-vacuum-flask [trích]:
 *   bình chân không đầu tiên, James Dewar, 1892, làm để giữ chất rất lạnh;
 *   về sau thêm lớp tráng bạc và thu hẹp cổ để bớt truyền nhiệt.
 * - Morris và cộng sự, Đại học Leicester, Journal of Physics Special Topics 2021,
 *   https://journals.le.ac.uk/index.php/pst/article/download/3918/3381/12020 [trích]:
 *   bài TÍNH (không phải đo) cho bình 590 ml: 90 °C xuống 50 °C mất khoảng 12 giờ (12,17 giờ), bỏ qua phần mất qua nắp.
 * - University of Colorado Boulder, Thermos Set,
 *   https://physicslabs.colorado.edu/demos/thermodynamics/heat-and-the-first-law/heat-transfer-applications/thermos-set/ [trích]:
 *   bốn ruột phích có hoặc không tráng bạc, có hoặc không hút khí; cái vừa tráng bạc vừa hút khí giữ nóng tốt nhất.
 * - Video VI (verified 2027-01-01): Nhà Phát Minh, https://www.youtube.com/watch?v=v1jFvIdGEBc [đọc trọn lời thoại, tiếng Việt].
 * - Video EN (verified 2027-01-01): History of Simple Things, https://www.youtube.com/watch?v=2rV61yjF8PU [đọc trọn lời thoại, tiếng Anh].
 *
 * Các con số mô hình trong Trò 1 và bài tập có ghi rõ "giả sử".
 * Toàn bộ hình vẽ SVG và câu hỏi được soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['p8-thermos/lab'].model.draw;

  var INK = '#0f172a', SLATE = '#64748b',
    GLASS = '#38bdf8', SILVER = '#cbd5e1',
    WATER = '#fed7aa', WATER_STROKE = '#fb923c',
    CORK = '#92400e', CORK_FILL = '#b45309',
    SHELL = '#b91c1c', RAY = '#ef4444',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|kJ|ml|lít|giờ|phút|lần|câu|li|món)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|kJ|ml|L|hours?|min|times?|cases?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function box(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg" role="img">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + body + '</svg>';
  }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }
  function fig(svg, alt) { return { svg: svg, alt: alt }; }

  /* ===== Teaching & Hook SVGs ===== */
  var figHook = fig(box(400, 236,
    D.thermos(96, 108, 1.2) +
    D.rect(238, 96, 52, 60, '#e2e8f0', SLATE, 2, 6) +
    D.rect(244, 114, 40, 38, '#bae6fd', BLUE, 1.4, 3) +
    same(344, 102, '?', RED, 44) +
    lab(96, 194, 'phích nóng', 'hot flask', SHELL) +
    lab(264, 194, 'ly nguội', 'cold glass', SLATE)
  ), q('Cái phích bông đỏ giữ nước nóng tới sáng bên cạnh ly nước để bàn đã nguội và dấu hỏi.', 'A red thermos keeping water hot till morning beside a cooled glass on the table with a question mark.'));

  var figThreeWays = box(400, 218,
    D.rect(144, 62, 112, 82, WATER, WATER_STROKE, 2, 10) +
    go(136, 102, 54, 102, AMBER, 4) +
    go(200, 56, 200, 18, BLUE, 4) +
    D.ray(264, 90, 344, 90) +
    D.ray(264, 116, 344, 116) +
    lab(74, 174, 'dẫn nhiệt', 'conduction', AMBER) +
    lab(200, 174, 'đối lưu', 'convection', BLUE) +
    lab(326, 174, 'bức xạ', 'radiation', RAY)
  );

  var figVacuumGap = box(400, 218,
    D.thermos(124, 96, 1.15, { noShell: true }) +
    go(174, 94, 224, 94, SLATE, 4) +
    D.rect(238, 36, 134, 108, '#ffffff', GLASS, 2.2, 8) +
    D.rect(256, 48, 22, 84, '#e0f2fe', GLASS, 1.6, 3) +
    D.rect(332, 48, 22, 84, '#e0f2fe', GLASS, 1.6, 3) +
    lab(124, 174, '2 lớp thuỷ tinh', 'double glass', GLASS) +
    lab(305, 174, 'chân không', 'vacuum gap', INK)
  );

  var figSilverWall = box(400, 218,
    D.rect(40, 40, 110, 104, WATER, WATER_STROKE, 2, 8) +
    D.rect(258, 34, 18, 116, SILVER, SLATE, 2.2, 4) +
    D.ray(156, 72, 248, 72) +
    D.ray(248, 112, 156, 112) +
    lab(106, 174, 'nước nóng', 'hot water', AMBER) +
    lab(290, 174, 'hắt tia nhiệt', 'reflects rays', SLATE)
  );

  var figCorkStopper = box(400, 218,
    D.thermos(200, 96, 1.15) +
    go(264, 52, 224, 52, CORK, 4) +
    lab(200, 174, 'nút bịt kín miệng', 'stopper seals mouth', CORK)
  );

  var figRealNum = box(400, 208,
    lab(200, 26, 'Hai mốc có nguồn thật', 'Two sourced facts', INK) +
    D.rect(20, 62, 360, 58, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 86, '1892: bình Dewar', '1892: Dewar flask', INK) +
    D.rect(20, 132, 360, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Tính: 90→50 °C, 12 giờ', 'Calc: 90→50 °C, 12 h', INK)
  );

  var figBoulder = box(400, 218,
    D.thermos(88, 96, 0.9, { noShell: true, noSilver: true }) +
    D.thermos(200, 96, 0.9, { noShell: true }) +
    D.thermos(312, 96, 0.9, { noShell: true }) +
    D.ray(346, 86, 376, 86) +
    lab(88, 174, 'trần', 'bare', SLATE) +
    lab(200, 174, 'hút khí', 'vacuum', BLUE) +
    lab(312, 174, 'thêm bạc', 'plus silver', GREEN)
  );

  var figSummary = fig(box(400, 224,
    D.thermos(200, 100, 1.2) +
    go(90, 86, 156, 86, GLASS, 4) +
    go(310, 104, 244, 104, SLATE, 4) +
    lab(94, 178, 'chân không', 'vacuum', BLUE) +
    lab(306, 178, 'bạc và nút', 'silver & plug', CORK)
  ), q('Sơ đồ tổng hợp cái phích nước: ruột hai lớp chân không, mặt tráng bạc và nút bịt kín.', 'Summary diagram of a thermos: double-walled vacuum liner, silvered face, and tight stopper.'));

  var altThree = q('Ba cách nhiệt truyền từ nước nóng ra ngoài: dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'Three ways heat leaves hot water: conduction, convection, and thermal radiation.');
  var altVac = q('Ruột phích gồm hai lớp thuỷ tinh lồng nhau có khoảng chân không ở giữa.', 'The liner has two nested glass walls with a vacuum gap between them.');
  var altSilv = q('Mặt tráng bạc sáng bóng hắt tia nhiệt quay trở vào phía nước nóng.', 'A bright silvered surface reflects thermal rays back toward the hot water.');
  var altCork = q('Cái nút phích màu nâu bịt kín miệng bình để hơi nóng không bay ra.', 'A brown stopper sealing the narrow mouth so hot vapour cannot escape.');
  var altReal = q('Hai mốc có nguồn: bình chân không James Dewar năm 1892 và bài tính 90 xuống 50 độ C mất khoảng 12 giờ.', 'Two sourced facts: James Dewar vacuum flask in 1892 and calculation of 90 to 50 °C taking about 12 hours.');
  var altBoulder = q('So sánh ruột phích trần, hút khí và vừa hút khí vừa tráng bạc.', 'Comparing bare, vacuum-only, and vacuum-plus-silvered liners.');

  /* ===== Question SVGs ===== */
  var figC1 = fig(box(400, 224,
    D.thermos(104, 106, 1.05, { fill: 0.45, cork: 'pop' }) +
    D.thermos(288, 106, 1.05, { fill: 0.9 }) +
    same(198, 98, '?', RED, 36) +
    lab(104, 180, 'nửa bình', 'half full', RED) +
    lab(288, 180, 'gần đầy?', 'nearly full?', INK)
  ), q('Phích rót nửa bình có nút bật lên so với phích rót gần đầy và dấu hỏi.', 'A half-full thermos with a popped stopper compared with a nearly full one and a question mark.'));

  var figC2 = fig(box(400, 224,
    D.thermos(104, 102, 1.05, { noShell: true }) +
    D.thermos(288, 102, 1.05, { noShell: true, noSilver: true }) +
    same(198, 98, '?', RED, 36) +
    lab(104, 180, 'có bạc', 'silvered', INK) +
    lab(288, 180, 'không bạc?', 'unsilvered?', SLATE)
  ), q('Hai ruột phích cùng cỡ đều hút chân không, một tráng bạc và một không tráng bạc cùng dấu hỏi.', 'Two equal vacuum liners, one silvered and one unsilvered, with a question mark.'));

  var figP1 = fig(box(400, 224,
    D.thermos(140, 100, 1.15, { noShell: true, noSilver: true }) +
    go(188, 100, 260, 100, SLATE, 4) +
    same(308, 108, '?', RED, 40) +
    lab(200, 180, 'hút khí, quên bạc?', 'vacuum, no silver?', INK)
  ), q('Ruột phích đã hút chân không nhưng chưa tráng bạc kèm mũi tên nhiệt đi qua và dấu hỏi.', 'A vacuum liner without silvering, an arrow crossing the gap, and a question mark.'));

  var figP2 = fig(box(400, 224,
    D.thermos(138, 100, 1.15, { water: '#bae6fd' }) +
    D.rect(128, 98, 12, 12, '#ffffff', BLUE, 1.4, 2) +
    D.rect(140, 110, 12, 12, '#ffffff', BLUE, 1.4, 2) +
    same(278, 106, '?', RED, 40) +
    lab(200, 180, 'đá trong phích?', 'ice in thermos?', BLUE)
  ), q('Phích nước chứa các viên nước đá bên trong kèm dấu hỏi về tốc độ tan.', 'A thermos holding ice cubes inside with a question mark about melting speed.'));

  var figP3 = fig(box(400, 224,
    D.thermos(140, 100, 1.15, { crack: true }) +
    go(192, 126, 256, 126, SLATE, 4) +
    same(308, 108, '?', RED, 40) +
    lab(200, 180, 'đáy ruột bị nứt?', 'cracked liner?', RED)
  ), q('Phích nước vỏ ngoài còn nguyên nhưng đáy ruột thuỷ tinh nứt một đường nhỏ kèm dấu hỏi.', 'A thermos with intact outer shell but a small crack at the inner liner base and a question mark.'));

  var figP4 = fig(box(400, 240,
    D.rect(18, 18, 172, 66, '#ffffff', SLATE, 1.6, 8) +
    D.rect(210, 18, 172, 66, '#ffffff', SLATE, 1.6, 8) +
    D.rect(18, 98, 172, 66, '#ffffff', SLATE, 1.6, 8) +
    D.rect(210, 98, 172, 66, '#ffffff', SLATE, 1.6, 8) +
    lab(104, 44, '2 kg nước', '2 kg water', INK) +
    same(296, 58, '95 → 75 °C', INK, 22) +
    lab(104, 124, '8 giờ', '8 hours', INK) +
    lab(296, 124, '4,2 kJ', '4.2 kJ', INK) +
    lab(200, 194, 'mỗi giờ mất ? kJ', 'each hour ? kJ', RED)
  ), q('Bốn ô dữ kiện: 2 kg nước, 95 xuống 75 độ C, 8 giờ, 4,2 kJ và dấu hỏi mỗi giờ mất bao nhiêu kJ.', 'Four data boxes: 2 kg water, 95 to 75 °C, 8 hours, 4.2 kJ, and a question mark for kJ lost per hour.'));

  var figP5 = fig(box(400, 168,
    D.rect(18, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(94, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(170, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(246, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(322, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    same(49, 126, '1', INK, 24) +
    same(125, 126, '2', INK, 24) +
    same(201, 126, '3', INK, 24) +
    same(277, 126, '4', INK, 24) +
    same(353, 126, '5', INK, 24)
  ), q('Năm ô trống đánh số từ 1 đến 5 để sắp thứ tự năm chặng làm ruột phích.', 'Five empty numbered boxes from 1 to 5 to order the five steps of making a vacuum liner.'));

  var figP6 = fig(box(400, 366,
    lab(56, 26, 'Phích', 'Flask', INK) +
    lab(180, 26, 'Sau 10 h', 'At 10 h', INK) +
    lab(314, 26, 'Nặng (kg)', 'Mass (kg)', INK) +
    D.rect(20, 64, 360, 56, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-flask="A" data-temp="82" data-kg="5"') +
    D.rect(20, 128, 360, 56, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-flask="B" data-temp="45" data-kg="1"') +
    D.rect(20, 192, 360, 56, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-flask="C" data-temp="76" data-kg="1.8"') +
    D.rect(20, 256, 360, 56, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-flask="D" data-temp="55" data-kg="3.5"') +
    same(56, 100, 'A', INK, 22) + same(180, 100, '82 °C', INK, 22) + same(314, 100, '5', INK, 22) +
    same(56, 164, 'B', INK, 22) + same(180, 164, '45 °C', INK, 22) + same(314, 164, '1', INK, 22) +
    same(56, 228, 'C', INK, 22) + same(180, 228, '76 °C', INK, 22) + lab(314, 214, '1,8', '1.8', INK) +
    same(56, 292, 'D', INK, 22) + same(180, 292, '55 °C', INK, 22) + lab(314, 278, '3,5', '3.5', INK) +
    lab(200, 332, 'Chọn phích nào?', 'Which flask fits?', RED)
  ), q('Bảng 4 cái phích A, B, C, D kèm nhiệt độ nước sau 10 giờ và cân nặng khi đầy.', 'Table of 4 flasks A, B, C, D with water temperature after 10 hours and full mass.'));

  var figA1 = fig(box(400, 224,
    D.thermos(104, 102, 1.05) +
    D.thermos(288, 102, 1.05, { cork: 'loose', water: '#bae6fd' }) +
    same(198, 98, '?', RED, 36) +
    lab(104, 180, 'phích trái', 'left flask', INK) +
    lab(288, 180, 'nút sứt?', 'chipped plug?', RED)
  ), q('Hai cái phích giống nhau: phích trái kín còn phích phải nút bị sứt đậy lỏng kèm dấu hỏi.', 'Two matching flasks: tight left flask versus right flask with a chipped loose stopper and a question mark.'));

  var figA2 = fig(box(400, 224,
    D.thermos(104, 102, 1.05, { fill: 0.92 }) +
    D.thermos(288, 102, 1.05, { fill: 0.46 }) +
    same(198, 98, '?', RED, 36) +
    lab(104, 180, 'phích đầy', 'full flask', INK) +
    lab(288, 180, 'nửa bình?', 'half full?', AMBER)
  ), q('So sánh phích đầy nước và phích nửa bình kèm dấu hỏi về cách thử công bằng.', 'Comparing a full thermos and a half-full thermos with a question mark about a fair test.'));

  var figA3 = fig(box(400, 224,
    D.rect(126, 78, 56, 74, '#f1f5f9', SLATE, 2.2, 8) +
    D.rect(144, 62, 20, 18, '#ffffff', SLATE, 2, 3) +
    D.path('M150,56 Q154,44 148,34 M160,56 Q164,44 158,34', SLATE, 2.2) +
    D.dot(266, 72, 20, '#f1f5f9', SLATE) +
    D.path('M246,112 Q266,94 286,112', SLATE, 2.2) +
    lab(200, 180, 'ghé mắt coi ruột?', 'peek inside now?', INK)
  ), q('Cái phích mở nắp đang bốc hơi cạnh đầu em nhỏ định ghé sát mắt nhìn vào và dấu hỏi.', 'An open steaming thermos next to a young child about to lean in close to look inside, with a question mark.'));

  /* ===== Lesson Object ===== */
  KL.registerLesson({
    version: 1,
    id: 'p8-thermos',
    minutes: 30,
    title: q('Cái phích nước: không cắm điện sao nước nóng tới sáng?', 'The thermos: no power, so why is the water still hot?'),
    summary: q(
      'Mở rộng Dẫn nhiệt, Đối lưu, Bức xạ nhiệt: không cắm điện, sao phích giữ nước nóng tới sáng?',
      'An extension of Heat Transfer: with no power, how does a thermos keep water hot till morning?'
    ),
    terms: [
      q('nhiệt năng', 'thermal energy'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('chân không', 'vacuum'),
      q('nở vì nhiệt', 'thermal expansion')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Nhà Phát Minh', verified: '2027-01-01',
        title: q('Phích nước giữ nóng thế nào?', 'How does a thermos keep water hot? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=v1jFvIdGEBc'
      },
      {
        kind: 'video', lang: 'en', source: 'History of Simple Things', verified: '2027-01-01',
        title: q('Khoa học trong cái phích (tiếng Anh)', 'The science behind thermos flasks'),
        url: 'https://www.youtube.com/watch?v=2rV61yjF8PU'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Tối nào bà cũng nấu ấm nước, rót vô cái phích bông đỏ rồi đậy nút. Sáng sớm bà rót ra pha trà, khói còn bốc nghi ngút, còn ly nước để bàn nguội ngắt từ hồi tối.',
          'Every evening Grandma pours boiling water into her red thermos and plugs it. By morning the tea still steams, while a glass left on the table went cold hours ago.'
        ),
        prompt: q(
          'Cái phích không cắm điện, không có lửa bên trong, theo con vì sao nước vẫn nóng tới sáng?',
          'The thermos has no power and no flame inside—why do you think the water stays hot till morning?'
        ),
        figure: figHook,
        options: [
          { text: q('Vỏ phích màu đỏ hút ánh sáng trong phòng để đun ấm nước suốt đêm', 'The red outer shell absorbs room light to keep warming water all night') },
          { text: q('Lớp thuỷ tinh dày giữ chặt nhiệt độ cố định nên nước không nguội được', 'Thick glass locks the temperature in place so water cannot cool down') },
          { text: q('Ruột hai lớp chân không, tráng bạc và nút kín làm nhiệt thoát cực chậm', 'Double vacuum walls, silvering, and a tight plug slow heat escape') },
          { text: q('Mặt tráng bạc bên trong tự phát ra nhiệt mỗi khi nước vừa hạ xuống', 'The shiny silver lining makes new heat whenever the water cools') }
        ],
        answer: 2,
        reveal: q(
          'Phích không tạo thêm nhiệt. Ruột hai lớp hút gần hết không khí, mặt tráng bạc hắt tia nhiệt trở lại và cái nút kín cùng chặn ba đường thoát nhiệt.',
          'A thermos makes no heat. Its evacuated double walls, silvered lining reflecting thermal rays, and tight stopper all slow the three paths of heat loss.'
        )
      },
      explore: {
        intro: q(
          'Thử hai trò đoán trước dưới đây. Trò 1 dùng một phích mẫu giả sử chứa 2 lít nước 95 °C; Trò 2 đọc các chi tiết có thật trên phích.',
          'Try both predict-first games below. Game 1 uses a supposed 2 L flask at 95 °C; Game 2 reads real details on a thermos.'
        ),
        widget: 'p8-thermos/lab',
        tasks: [
          {
            id: 'p8pd-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Nguội mau hơn hay chậm hơn?"',
              'Get 4 cases right on the first try in "Cool faster or slower?"')
          },
          {
            id: 'p8pd-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?"',
              'Get 4 cases right on the first try in "What does this clue tell?"')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Nước nóng trong ly nguội mau vì nhiệt năng truyền ra ngoài bằng cả ba cách: dẫn nhiệt, đối lưu và bức xạ nhiệt. Cái phích được thiết kế để chặn bớt từng đường một.',
              'Hot water in a glass cools fast as thermal energy escapes by conduction, convection, and thermal radiation. A thermos slows each path.'
            )
          },
          {
            type: 'chain',
            title: q('Ba lớp chắn trong một cái phích', 'Three barriers inside one thermos'),
            items: [
              {
                svg: figThreeWays, alt: altThree,
                text: q('Nhiệt năng rời nước nóng ra ngoài theo ba đường: dẫn nhiệt, đối lưu và bức xạ nhiệt.',
                  'Thermal energy leaves hot water by three paths: conduction, convection, and thermal radiation.')
              },
              {
                svg: figVacuumGap, alt: altVac,
                text: q('Ruột phích là hai bình thuỷ tinh lồng nhau đã hút gần hết khí nên khó dẫn nhiệt, không có dòng khí.',
                  'The liner is two nested glass flasks pumped nearly empty, cutting conduction and stopping air currents.')
              },
              {
                svg: figSilverWall, alt: altSilv,
                text: q('Mặt thuỷ tinh ở giữa được tráng bạc sáng bóng, hắt phần lớn tia nhiệt trở vô trong.',
                  'The glass walls facing the gap are silvered bright to reflect most thermal rays back inside.')
              },
              {
                svg: figCorkStopper, alt: altCork,
                text: q('Nút phích dẫn nhiệt kém, bịt kín miệng nhỏ để hơi nóng không bay thẳng ra ngoài.',
                  'The poorly conducting stopper seals the narrow mouth so hot vapour cannot escape straight out.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Phích không hề làm ra nhiệt cho nước; nó chỉ làm nhiệt năng truyền ra ngoài chậm lại rất nhiều.',
              'A thermos makes no heat for the water; it only slows down how fast thermal energy escapes.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p8pd-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử bà rót nước sôi mới nửa phích rồi đậy nút liền; lát sau nút tự bật lên nghe cái bụp, còn bữa rót gần đầy thì không. Vì sao?',
                'Suppose Grandma pours boiling water half-way up and plugs the flask right away; soon the stopper pops off, unlike when nearly full. Why?'
              ),
              figure: figC1,
              options: [
                {
                  text: q('Nước sôi ở nửa phích bị lắc mạnh hơn nên sóng nước vỗ thẳng lên làm bung nút',
                    'Boiling water in a half-full flask sloshes harder and splashes up to knock the plug out'),
                  feedback: q('Cái phích đặt yên trên bàn thì có sóng nước mạnh vỗ lên miệng không?',
                    'If the flask sits still on the table, would strong waves splash up to the mouth?')
                },
                {
                  text: q('Nửa phích còn lại chứa không khí; gặp nước sôi khí nóng lên, nở ra cùng hơi nước đẩy nút',
                    'The empty half holds air; heated by boiling water, that air expands with steam and pushes the plug'),
                  correct: true,
                  feedback: q('Khoảng không khí lớn trong nửa bình nóng lên nhanh, nở vì nhiệt cùng hơi nước làm áp suất tăng mạnh.',
                    'The large air pocket heats up, expands thermally with steam, and raises pressure enough to push the plug.')
                },
                {
                  text: q('Lớp tráng bạc ở phần trên không ngập nước nên tự đẩy mạnh nút bấc bật ra ngoài',
                    'The silvered wall above the water pushes the cork stopper upward when not covered by water'),
                  feedback: q('Lớp tráng bạc nằm cố định trong thành thuỷ tinh, nó có đẩy trực tiếp lên nút được không?',
                    'The silver coating stays fixed inside the glass wall—can it push directly on the stopper?')
                },
                {
                  text: q('Khi rót nửa bình, nước nóng hơn bữa rót đầy nên thuỷ tinh nở ra làm miệng phích hẹp lại',
                    'Half a flask holds hotter water so the glass expands and squeezes the narrow mouth tighter'),
                  feedback: q('Cùng một ấm nước sôi thì nhiệt độ nước lúc rót có khác nhau giữa nửa bình và gần đầy không?',
                    'From the same kettle of boiling water, does water temperature differ between half-full and nearly full?')
                }
              ],
              explain: q(
                'Rót nửa phích để lại một khoảng không khí lớn bên trên. Gặp nước sôi, không khí nóng lên nở vì nhiệt nhanh, cộng thêm hơi nước làm lực đẩy lên nút tăng mạnh.',
                'Filling half-way leaves a large air pocket above. Heated by boiling water, the air expands thermally along with steam, pushing the stopper up.'
              )
            }
          },
          {
            type: 'text',
            text: q(
              'Thiết kế bình chân không ra đời trong phòng thí nghiệm từ cuối thế kỉ 19 và đến nay vẫn giữ nguyên các bộ phận cốt lõi đó.',
              'The vacuum flask began in a late-19th-century lab and still relies on those exact same core parts today.'
            )
          },
          {
            type: 'chain',
            title: q('Con số có nguồn và thí nghiệm so sánh', 'Sourced facts and a lab comparison'),
            items: [
              {
                svg: figRealNum, alt: altReal,
                text: q('James Dewar làm bình chân không năm 1892 cho chất rất lạnh; bài tính 590 ml: 90→50 °C mất 12 giờ.',
                  'James Dewar built the vacuum flask in 1892 for cold liquids; a 590 ml calc: 90→50 °C takes 12 hours.')
              },
              {
                svg: figBoulder, alt: altBoulder,
                text: q('Thí nghiệm bốn ruột phích ở Colorado cho thấy ruột vừa hút khí vừa tráng bạc giữ nóng tốt nhất.',
                  'Colorado\'s four-liner lab demo shows a liner with both vacuum and silvering keeps water hot best.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Lớp tráng bạc sáng như gương không phải để soi cho đẹp; nó có nhiệm vụ hắt phần lớn tia nhiệt trở lại.',
              'The mirror-like silver layer is not for looks; its job is to reflect most thermal rays back inside.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Để người lớn rót nước sôi; không ghé mặt vô miệng phích; phích vỡ đừng nhặt mảnh thuỷ tinh; phỏng thì xả nước mát, gọi người lớn.', 'Let adults pour boiling water; keep your face away from the mouth; never pick up broken glass; cool a scald under running water and call an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'p8pd-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử nhóm con muốn biết lớp tráng bạc có thật sự giúp giữ nóng không. Cách thử nào cho kết quả đáng tin nhất?',
                'Suppose your group tests whether the silver layer truly helps keep water hot. Which test is most reliable?'
              ),
              figure: figC2,
              options: [
                {
                  text: q('Hai ruột cùng cỡ hút chân không, một tráng bạc một không; người lớn rót 1 lít 90 °C, cùng nút, đo mỗi giờ, 3 lần',
                    'Two equal vacuum liners, one silvered, one not; adult pours 1 L at 90 °C, same plug, hourly readings, 3 trials'),
                  correct: true,
                  feedback: q('Chỉ khác đúng lớp tráng bạc, giữ nguyên cỡ, chân không, lượng nước, nút và đo lặp 3 lần mới chắc chắn.',
                    'Changing only the silver layer while matching size, vacuum, water, plug, and 3 trials isolates its effect.')
                },
                {
                  text: q('Chỉ cần xem một cái phích tráng bạc sáng bóng thấy qua đêm nước còn nóng là đủ khẳng định do lớp bạc',
                    'Just check one shiny silvered thermos and see that water stays hot overnight to prove the silver does it'),
                  feedback: q('Không có phích không tráng bạc để so song song thì làm sao tách riêng tác dụng của lớp bạc với chân không?',
                    'Without an unsilvered flask side by side, how could you separate the silver layer from the vacuum?')
                },
                {
                  text: q('Rót 2 lít nước sôi vào phích có tráng bạc và nửa lít vào phích không tráng bạc rồi so nhiệt độ sau 3 giờ',
                    'Pour 2 L of boiling water into the silvered flask and half a liter into the unsilvered one, then compare after 3 hours'),
                  feedback: q('Hai bên rót lượng nước có bằng nhau không? Vậy so có công bằng không?', 'Did both flasks get the same amount of water? So is the comparison fair?')
                },
                {
                  text: q('Sờ tay vào vỏ ngoài hai cái phích có và không tráng bạc sau 10 phút coi cái nào ấm tay hơn rồi kết luận',
                    'Touch the outer shells of both flasks after 10 minutes to feel which seems warmer, then decide'),
                  feedback: q('Tay mình có đo chính xác được không? Muốn biết nước còn nóng bao nhiêu thì đo ở đâu?', 'Can a hand measure exactly? To know how hot the water is, where should you measure?')
                }
              ],
              explain: q(
                'Thử nghiệm công bằng phải giữ giống hệt cỡ ruột, chân không, lượng nước 1 lít ở 90 °C và cùng loại nút, chỉ khác có hay không lớp tráng bạc rồi đo lặp 3 lần.',
                'A fair test matches liner size, vacuum, 1 L of 90 °C water, and stopper, changing only the silver layer and repeating 3 trials.'
              )
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figThreeWays, alt: altThree, text: q('Nước nóng mất nhiệt qua dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'Hot water loses heat via conduction, convection, and thermal radiation.') },
          { svg: figVacuumGap, alt: altVac, text: q('Khoảng chân không giữa hai lớp thuỷ tinh chặn dẫn nhiệt và đối lưu.', 'The vacuum gap between glass walls blocks conduction and convection.') },
          { svg: figSilverWall, alt: altSilv, text: q('Mặt tráng bạc sáng bóng hắt phần lớn tia nhiệt trở lại.', 'The bright silvered surface reflects most thermal rays back inside.') },
          { svg: figCorkStopper, alt: altCork, text: q('Nút dẫn nhiệt kém bịt kín miệng phích giảm hơi nóng bay ra.', 'The insulating stopper seals the mouth to cut escaping hot vapour.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Ôn lại dẫn nhiệt, đối lưu và bức xạ nhiệt trong đời sống.', 'Review conduction, convection, and thermal radiation in daily life.') },
          { lesson: 'p8-thermal-energy', note: q('Ôn lại nhiệt năng và mối liên hệ với khối lượng, nhiệt độ.', 'Review thermal energy and how it depends on mass and temperature.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8pd-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Nối với bài Dẫn nhiệt, Đối lưu và Bức xạ nhiệt: giả sử một nhà máy hút hết không khí ở khe giữa ruột phích nhưng quên tráng bạc. Cách truyền nhiệt nào còn đi qua được khe ấy?',
              'Linking to Heat Transfer: suppose a factory pumps all air out of the liner gap but forgets the silver layer. Which heat-transfer path still crosses the gap?'
            ),
            figure: figP1,
            options: [
              {
                text: q('Dẫn nhiệt qua khoảng trống giữa hai lớp thuỷ tinh vì nhiệt năng luôn truyền thẳng từ trong ra ngoài',
                  'Conduction across the empty gap because thermal energy always travels straight outward'),
                feedback: q('Dẫn nhiệt cần các hạt vật chất va chạm truyền năng lượng; trong chân không có hạt để va chạm không?',
                  'Conduction needs particles colliding to pass energy; are there particles in a vacuum to collide?')
              },
              {
                text: q('Đối lưu của các dòng khí nóng lạnh luân chuyển liên tục trong khe chân không giữa hai thành',
                  'Convection currents of warm and cool air looping continuously inside the vacuum gap'),
                feedback: q('Đối lưu là dòng chất lỏng hoặc chất khí chuyển động; khi đã hút hết không khí thì còn dòng khí nào không?',
                  'Convection requires a moving liquid or gas; once the air is pumped out, can an air current form?')
              },
              {
                text: q('Bức xạ nhiệt vì các tia nhiệt truyền được qua cả chân không giống như nắng từ Mặt Trời tới Trái Đất',
                  'Thermal radiation because thermal rays cross a vacuum just like sunlight reaching Earth'),
                correct: true,
                feedback: q('Chân không chặn dẫn nhiệt và đối lưu, nhưng tia bức xạ nhiệt vẫn đi thẳng qua khoảng trống đó được.',
                  'A vacuum blocks conduction and convection, yet thermal radiation rays still travel straight across it.')
              },
              {
                text: q('Không còn cách truyền nhiệt nào đi qua khe nữa vì chân không đã chặn kín cả ba đường truyền nhiệt',
                  'No heat-transfer path can cross the gap anymore because a vacuum stops all three paths'),
                feedback: q('Nếu chân không chặn được cả ba đường thì ánh nắng Mặt Trời làm sao vượt qua khoảng không gian tới Trái Đất?',
                  'If a vacuum blocked all three paths, how would sunlight cross outer space to reach Earth?')
              }
            ],
            explain: q(
              'Dẫn nhiệt và đối lưu đều cần có chất, nên bị chân không chặn. Riêng bức xạ nhiệt truyền bằng tia nhiệt qua được chân không, nên quên tráng bạc sẽ mất nhiệt theo đường này.',
              'Conduction and convection need matter and are blocked by vacuum. Thermal radiation travels across a vacuum, so skipping silvering leaves that path open.'
            )
          },
          {
            id: 'p8pd-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Tí nói: "Cái phích có bộ phận làm nóng bên trong, nên nếu bỏ nước đá vô phích thì đá sẽ mau tan hơn để ngoài bàn." Bạn Tí sai ở đâu?',
              'Ti says: "A thermos has a heater inside, so putting ice cubes in it will make them melt faster than on the table." Where is Ti wrong?'
            ),
            figure: figP2,
            options: [
              {
                text: q('Phích chỉ giữ nóng được ban đêm, còn ban ngày thì nhiệt độ trong phích bằng ngoài bàn',
                  'A thermos only keeps heat at night; by day its inside matches the table temperature'),
                feedback: q('Cấu tạo chân không và tráng bạc của phích có thay đổi giữa ban ngày và ban đêm không?',
                  'Do the vacuum gap and silvered layer change between daytime and nighttime?')
              },
              {
                text: q('Nước đá chạm vào lớp tráng bạc sẽ đóng băng dày thêm chứ không thể tan trong phích',
                  'Ice touching the silver lining freezes even thicker instead of melting in a thermos'),
                feedback: q('Lớp bạc có làm ra lạnh được không? Nó làm việc gì trong phích?', 'Can the silver make cold? What is its job in the flask?')
              },
              {
                text: q('Phích chỉ cản nhiệt đi từ trong ra ngoài, còn nhiệt ngoài phòng vẫn đi thẳng vô làm đá tan nhanh',
                  'A thermos only blocks heat going out, while room heat still rushes in to melt ice fast'),
                feedback: q('Khe chân không có biết đâu là trong, đâu là ngoài không?', 'Does the vacuum gap know which side is inside and which is outside?')
              },
              {
                text: q('Phích không làm nóng mà chỉ làm nhiệt truyền chậm cả hai chiều, nên đá trong phích lâu tan hơn',
                  'A thermos makes no heat and slows heat transfer both ways, so ice melts more slowly inside'),
                correct: true,
                feedback: q('Không có bộ phận làm nóng nào; phích cản nhiệt từ phòng truyền vào nên nước đá giữ lạnh lâu hơn hẳn.',
                  'With no heater inside, the flask slows room heat from entering, so ice stays frozen much longer.')
              }
            ],
            explain: q(
              'Phích không có máy làm nóng mà chỉ làm chậm sự truyền nhiệt theo cả hai chiều. Với nước đá, phích cản nhiệt từ phòng truyền vào nên đá tan chậm hơn nhiều so với để ngoài bàn.',
              'A thermos has no heater; it slows heat transfer both ways. For ice, it blocks room heat from entering, so the ice melts much slower than on the table.'
            )
          },
          {
            id: 'p8pd-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử cái phích bị rớt, vỏ ngoài còn nguyên nhưng đáy ruột thuỷ tinh nứt một đường nhỏ làm không khí lọt vô khe giữa hai lớp. Đêm đó nước trong phích ra sao?',
              'Suppose a thermos drops: its outer shell looks intact, but a tiny crack at the liner base lets air into the gap. What happens to hot water that night?'
            ),
            figure: figP3,
            options: [
              {
                text: q('Nước vẫn nóng y như cũ vì vỏ ngoài bằng kim loại còn nguyên vẹn và lớp tráng bạc chưa bong',
                  'Water stays just as hot because the outer metal shell is intact and the silvering did not peel'),
                feedback: q('Khoảng giữa hai lớp thuỷ tinh trước đây là chân không; nay có không khí lọt vô thì chuyện gì thay đổi?',
                  'The gap between glass walls used to be a vacuum; once air leaks in, what changes?')
              },
              {
                text: q('Nước mau nguội hơn trước nhiều vì có không khí thì dẫn nhiệt và đối lưu qua khe giữa trở lại',
                  'Water cools much faster now because air lets conduction and convection cross the gap again'),
                correct: true,
                feedback: q('Mất chân không đồng nghĩa có hạt khí để dẫn nhiệt và tạo dòng đối lưu mang nhiệt ra vỏ ngoài.',
                  'Losing the vacuum brings air molecules back to conduct heat and form convection currents to the shell.')
              },
              {
                text: q('Nước nóng lâu hơn trước vì lớp không khí mới tràn vô tạo thêm một tầng đệm giữ nhiệt dày hơn',
                  'Water stays hot longer because the new air filling the gap adds an extra thick cushion'),
                feedback: q('So giữa không khí và chân không, bên nào cản dẫn nhiệt và đối lưu tốt hơn?',
                  'Between air and a vacuum, which one blocks conduction and convection better?')
              },
              {
                text: q('Nước giữ nguyên 100 °C tới sáng vì không khí trong khe bị nước nóng đẩy hết ngược ra ngoài',
                  'Water stays at 100 °C till morning because hot water pushes all leaked air back out'),
                feedback: q('Khi đáy ruột đã có khe nứt thông ra ngoài, không khí ngoài phòng có chui vào lấp đầy khe không?',
                  'Once a crack opens the evacuated gap to the outside, doesn\'t room air rush in to fill it?')
              }
            ],
            explain: q(
              'Khi không khí lọt vô khe giữa hai lớp thuỷ tinh, khoảng chân không không còn nữa. Nhiệt năng truyền qua khe trở lại bằng dẫn nhiệt và đối lưu nên nước nguội mau hơn hẳn. Phích đã nứt thì bỏ, đừng rót nước sôi vô vì ruột có thể vỡ.',
              'Once air enters the gap between glass walls, the vacuum is lost. Conduction and convection cross the gap again, so the water cools much faster. Throw a cracked flask away; never pour boiling water in, as the liner may shatter.'
            )
          },
          {
            id: 'p8pd-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử phích chứa 2 kg nước ở 95 °C, 8 giờ sau còn 75 °C. Mỗi kg nước nguội đi 1 °C thì toả ra 4,2 kJ. Trung bình mỗi giờ phích mất bao nhiêu kJ?',
              'Suppose a thermos holds 2 kg of water at 95 °C, cooling to 75 °C after 8 hours. Each kg cooling by 1 °C releases 4.2 kJ. On average, how many kJ are lost per hour?'
            ),
            figure: figP4,
            answer: 21,
            tolerance: 0,
            unit: q('kJ', 'kJ'),
            hint: q('Đề hỏi cho mỗi giờ. Vậy trước đó con cần biết phích mất tất cả bao nhiêu?', 'The question asks for each hour. So what total do you need to know first?'),
            wrongFeedback: q('Chưa khớp. Đề cho khối lượng nước, hai nhiệt độ và số giờ: con dùng đủ chưa?', 'Not yet. You have the mass of water, two temperatures and the hours: did you use them all?'),
            commonErrors: [
              {
                value: 168,
                feedback: q('Số này là của mấy giờ? Đề hỏi cho mấy giờ?', 'How many hours does this number cover? How many does the question ask about?')
              },
              {
                value: 10.5,
                feedback: q('Con đọc lại đề coi: trong phích có mấy kg nước?', 'Read the question again: how many kg of water are in the flask?')
              },
              {
                value: 99.75,
                feedback: q('Sau 8 giờ nước có nguội xuống tới 0 °C không? Vậy nó giảm mấy độ?', 'Did the water cool all the way to 0 °C? So how many degrees did it drop?')
              }
            ],
            explain: q(
              'Nước giảm 95 − 75 = 20 °C. Tổng nhiệt mất là 2 × 4,2 × 20 = 168 kJ. Chia cho 8 giờ, trung bình mỗi giờ phích mất 168 : 8 = 21 kJ.',
              'Water drops 95 − 75 = 20 °C. Total heat lost is 2 × 4.2 × 20 = 168 kJ. Divided by 8 hours, the flask loses 168 ÷ 8 = 21 kJ per hour.'
            )
          },
          {
            id: 'p8pd-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Xếp năm chặng làm một cái ruột phích thuỷ tinh theo đúng thứ tự từ lúc chưa ghép hai bình đến khi xong chân không.',
              'Put these five steps of making a glass thermos liner in order from separate flasks to a sealed vacuum.'
            ),
            figure: figP5,
            items: [
              { text: q('Lồng bình thuỷ tinh nhỏ vào trong bình thuỷ tinh lớn', 'Nest the smaller glass flask inside the larger glass flask') },
              { text: q('Hàn dính phần miệng của hai bình thuỷ tinh lại với nhau', 'Fuse the mouths of the two glass flasks together') },
              { text: q('Tráng lớp bạc sáng lên mặt thuỷ tinh bên trong khoảng giữa', 'Coat the glass surfaces inside the gap with a bright silver layer') },
              { text: q('Hút gần hết không khí trong khoảng giữa hai lớp thuỷ tinh ra ngoài', 'Pump nearly all the air out of the gap between the two glass walls') },
              { text: q('Hàn kín lỗ hút ở đáy ruột để giữ chặt khoảng chân không', 'Seal the exhaust port at the liner base to lock in the vacuum') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Thợ lồng hai bình rồi hàn miệng để tạo khoang giữa, tráng bạc bên trong khoang, hút không khí ra và cuối cùng hàn kín lỗ hút.',
              'Makers nest both flasks and fuse the rims to form the gap, silver the inside walls, pump out the air, and finally seal the port.'
            )
          },
          {
            id: 'p8pd-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử bảng ghi bốn phích sau 10 giờ và cân nặng. Bà cần còn ít nhất 70 °C và nặng không quá 2,5 kg. Chọn phích nào?',
              'Suppose the table lists four flasks at 10 hours and their full mass. Grandma needs at least 70 °C and at most 2.5 kg. Which fits?'
            ),
            figure: figP6,
            options: [
              {
                text: q('Phích A vì sau 10 giờ nước còn nóng nhất là 82 °C',
                  'Flask A because after 10 hours its water is hottest at 82 °C'),
                feedback: q('Phích A đủ nóng rồi. Còn lúc bà xách thì sao?', 'Flask A is hot enough. What about when Grandma lifts it?')
              },
              {
                text: q('Phích B vì khi đầy chỉ nặng 1 kg nên xách rất nhẹ tay',
                  'Flask B because when full it weighs only 1 kg and is very light'),
                feedback: q('Phích B nhẹ rồi. Còn nước sáng ra có đủ nóng không?', 'Flask B is light. But is its water still hot enough?')
              },
              {
                text: q('Phích C vì sau 10 giờ còn 76 °C và khi đầy chỉ nặng 1,8 kg',
                  'Flask C because it holds 76 °C at 10 hours and weighs 1.8 kg'),
                correct: true,
                feedback: q('Phích C đạt cả hai yêu cầu: 76 °C (từ 70 °C trở lên) và 1,8 kg (không quá 2,5 kg).',
                  'Flask C satisfies both rules: 76 °C (at least 70 °C) and 1.8 kg (within 2.5 kg).')
              },
              {
                text: q('Phích D vì nhiệt độ 55 °C và cân nặng 3,5 kg đều ở mức vừa phải',
                  'Flask D because 55 °C and 3.5 kg are both right in the middle'),
                feedback: q('Con so từng số của phích D với hai điều kiện: số nào đạt?', 'Compare each number of flask D with the two rules: which one passes?')
              }
            ],
            explain: q(
              'Kiểm từng hàng: chỉ phích C giữ được 76 °C (từ 70 °C trở lên) và nặng 1,8 kg (không quá 2,5 kg). Ba phích kia đều trượt ít nhất một điều kiện.',
              'Checking each row: only Flask C stays at 76 °C (at least 70 °C) and weighs 1.8 kg (at most 2.5 kg). The other three miss at least one rule.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng cấu tạo cái phích và cách thử công bằng cho ba tình huống giả sử dưới đây.',
          'Apply thermos design and fair testing to these three supposed scenarios.'
        ),
        questions: [
          {
            id: 'p8pd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử hai phích cùng hiệu rót cùng lượng nước sôi lúc tối; sáng ra phích phải nguội hẳn và nút bị sứt, đậy lỏng. Nghi điều gì và kiểm thế nào?',
              'Suppose two matching flasks get equal boiling water at night; by morning the right one is cold with a chipped loose plug. What do you suspect and test?'
            ),
            figure: figA1,
            options: [
              {
                text: q('Nghi hơi nóng thoát qua nút hở; người lớn đổi nút hai phích, giữ nguyên thứ khác, đo lại sáng hôm sau',
                  'Suspect heat escapes via the loose plug; adult swaps both plugs, keeps all else equal, re-checks next morning'),
                correct: true,
                feedback: q('Đổi đúng hai cái nút cho nhau mà giữ nguyên mọi thứ khác sẽ thấy ngay cái nguội có đi theo nút sứt không.',
                  'Swapping only the two stoppers shows clearly whether fast cooling follows the chipped plug.')
              },
              {
                text: q('Nghi phích phải bị sứt nút; rót thêm nước sôi gấp đôi vô phích phải rồi để cùng phích trái qua đêm',
                  'Suspect the chipped plug; pour twice as much boiling water into the right flask and leave both overnight'),
                feedback: q('Đổi luôn lượng nước giữa hai phích thì sáng hôm sau làm sao biết khác biệt do nút hay do lượng nước?',
                  'Changing the water volume too leaves you unsure whether the plug or the volume caused the result.')
              },
              {
                text: q('Nghi vỏ ngoài phích phải mỏng hơn; đem phích phải đặt vào tủ bếp kín còn phích trái để ngoài bàn',
                  'Suspect a thinner shell; place the right flask inside a closed cabinet and leave the left on the table'),
                feedback: q('Con vừa đổi thêm chỗ để. Nếu khác nhau thì biết do vỏ hay do chỗ?', 'You just changed the place too. If they differ, is it the shell or the place?')
              },
              {
                text: q('Nghi ruột phích phải hết chân không; bỏ luôn cả hai cái phích mà không cần thử đổi nút kiểm chứng',
                  'Suspect the right liner lost its vacuum; throw both flasks away without testing a stopper swap first'),
                feedback: q('Chưa kiểm chứng xem lỗi ở cái nút sứt hay ở ruột phích thì vội bỏ đi có chắc đúng nguyên nhân không?',
                  'Without testing whether the chipped stopper or the liner is at fault, how can you be sure of the cause?')
              }
            ],
            explain: q(
              'Nút sứt, đậy lỏng dễ làm hơi nóng thoát ra liên tục. Đổi nút hai phích cho nhau (giữ nguyên lượng nước, nhiệt độ, vị trí) sẽ biết ngay lỗi ở nút hay ở ruột phích.',
              'A chipped loose stopper lets hot vapour escape. Swapping only the stoppers while keeping water, temperature, and spot identical reveals whether the plug causes the loss.'
            )
          },
          {
            id: 'p8pd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử nhóm con muốn biết phích đầy có giữ nóng lâu hơn phích nửa bình không. Cách so sánh nào công bằng nhất?',
              'Suppose your group tests whether a full thermos stays hot longer than a half-full one. Which comparison is fairest?'
            ),
            figure: figA2,
            options: [
              {
                text: q('Dùng hai phích khác hãng, một cái rót đầy nước 90 °C, một cái rót nửa bình nước 70 °C rồi đo sau 6 giờ',
                  'Use two different brands, one full at 90 °C and one half-full at 70 °C, then measure after 6 hours'),
                feedback: q('Hai bên khác nhau mấy điều? Biết nhờ điều nào không?', 'In how many ways do the two sides differ? Can you tell which one matters?')
              },
              {
                text: q('Rót đầy nước sôi để trong phòng ấm, hôm sau rót nửa bình đem ra ban công gió rồi đo cùng sau 6 giờ',
                  'Leave the full flask in a warm room, next day put the half-full one on a breezy balcony, check at 6 hours'),
                feedback: q('Chỗ ấm và chỗ gió có làm nước nguội như nhau không?', 'Does water cool the same way in a warm room and in the wind?')
              },
              {
                text: q('Rót nửa bình đo sau 2 giờ rồi rót đầy bình đo sau 8 giờ để xem lúc nào nước vẫn còn bốc khói',
                  'Measure the half-full flask after 2 hours and the full flask after 8 hours to see which still steams'),
                feedback: q('Đo sau thời gian khác nhau (2 giờ với 8 giờ) và chỉ nhìn khói thì có công bằng không?',
                  'Measuring after different times (2 hours vs 8 hours) by eye alone is not a fair comparison.')
              },
              {
                text: q('Cùng một phích, cùng nhiệt độ rót, cùng nút và phòng, chỉ đổi đầy hay nửa bình, đo cùng giờ, 3 lần',
                  'Use the same flask, starting temperature, plug, and room, change only full vs half, same time, 3 trials'),
                correct: true,
                feedback: q('Giữ cố định phích, nhiệt độ đầu, nút, phòng và thời gian đo, chỉ đổi lượng nước qua 3 lần mới công bằng.',
                  'Holding flask, starting temperature, plug, room, and wait time constant across 3 trials isolates water amount.')
              }
            ],
            explain: q(
              'Muốn kiểm chứng ảnh hưởng của lượng nước, cần dùng cùng một phích, cùng nhiệt độ rót ban đầu, cùng nút, cùng phòng, đo sau cùng số giờ và lặp lại 3 lần.',
              'To test water amount fairly, use the same flask, starting temperature, stopper, room, and wait time, changing only full vs half across 3 trials.'
            )
          },
          {
            id: 'p8pd-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Em nhỏ định ghé mắt sát miệng phích coi cái ruột sáng loáng ngay lúc bà mới rót nước sôi. Con sẽ nói với em thế nào?',
              'Your younger sibling wants to lean close to the thermos mouth to peek at the shiny liner right after Grandma pours boiling water. What do you say?'
            ),
            figure: figA3,
            points: [
              q('Ngăn em lại ngay vì hơi nước sôi bốc lên làm phỏng mặt và mắt', 'Stop them at once because rising boiling steam can scald face and eyes'),
              q('Nhắc em đứng xa khỏi miệng phích và nước sôi', 'Tell them to step well back from the mouth and boiling water'),
              q('Hẹn khi nào phích trống, nguội hẳn thì nhờ bà cầm nghiêng cho xem', 'Promise to ask Grandma to show the empty, cooled flask later')
            ],
            model: q(
              'Đừng ghé mặt lại gần em ơi! Nước sôi mới rót có hơi nóng bốc thẳng lên, dễ làm phỏng mặt và mắt lắm. Em đứng lùi ra xa nhé, bữa nào phích trống và nguội hẳn rồi mình nhờ bà cầm nghiêng cho coi ruột sáng loáng.',
              'Don\'t lean close! Fresh boiling water sends hot steam straight up that can scald your face and eyes. Step back now, and when the thermos is empty and cool we\'ll ask Grandma to tilt it so you can look safely.'
            ),
            explain: q(
              'Câu trả lời cần nêu đủ ba ý: ngăn em vì hơi nước nóng gây phỏng mặt và mắt, nhắc đứng xa, và hẹn chờ phích trống, nguội rồi nhờ bà cầm cho xem. Lỡ bị phỏng thì xả nước mát 15–20 phút, không chườm đá, báo người lớn ngay.',
              'A complete answer covers three points: stop them due to steam scalds to face and eyes, ask them to step back, and wait until the flask is empty and cool with Grandma holding it. For a scald, run cool water over it for 15–20 minutes, use no ice, and tell an adult at once.'
            )
          }
        ],
        mission: q(
          'Nhờ người lớn pha nước ấm 40 °C rót đều vào 3 li giống nhau: li 1 để trần, li 2 quấn khăn, li 3 quấn khăn và đậy nắp; đo nhiệt độ hoặc sờ thành li sau 10, 20, 30 phút, kẻ bảng rồi viết 2 câu nói li nào nguội chậm nhất và mỗi món thêm vô chặn đường nào.',
          'Ask an adult to pour equal 40 °C warm water into 3 identical cups: cup 1 bare, cup 2 towel-wrapped, cup 3 wrapped and lidded; check temperature or feel walls at 10, 20, 30 min, make a table, and write 2 sentences on which cools slowest and what each addition blocks.'
        )
      },
      review: {
        cards: [
          {
            id: 'p8pd-r1',
            front: q('Nước nóng mất nhiệt ra ngoài bằng những cách nào?', 'By which ways does hot water lose heat?'),
            back: q('Bằng cả ba cách: dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'By all three ways: conduction, convection, and thermal radiation.')
          },
          {
            id: 'p8pd-r2',
            front: q('Khoảng chân không giữa hai lớp thuỷ tinh ruột phích có tác dụng gì?', 'What does the vacuum gap between the glass walls do?'),
            back: q('Gần như không có hạt khí nên cản dẫn nhiệt và ngăn dòng đối lưu qua thành phích.', 'With almost no air particles, it cuts conduction and stops convection across the wall.')
          },
          {
            id: 'p8pd-r3',
            front: q('Mặt thuỷ tinh ở giữa ruột phích được tráng bạc để làm gì?', 'Why are the glass walls inside the gap silvered?'),
            back: q('Để hắt phần lớn tia nhiệt trở vô trong, giảm mất nhiệt do bức xạ nhiệt.', 'To reflect most thermal rays back inside, reducing heat loss by thermal radiation.')
          },
          {
            id: 'p8pd-r4',
            front: q('Cái nút phích giúp giữ nóng bằng cách nào?', 'How does the thermos stopper help keep water hot?'),
            back: q('Nút làm bằng chất dẫn nhiệt kém và bịt kín miệng để hơi nóng không bay ra.', 'Made of a poor conductor, it seals the narrow mouth so hot vapour cannot escape.')
          },
          {
            id: 'p8pd-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi dùng phích nước nóng?', 'What safety rule should you follow around a hot thermos?'),
            back: q('Để người lớn rót nước sôi, không ghé mặt vô miệng phích, và phích vỡ thì đứng yên gọi người lớn.', 'Let adults pour boiling water, keep your face away from the mouth, and call an adult if it breaks.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
