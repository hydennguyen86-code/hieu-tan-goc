/*
 * Lesson: p8-water-alarm — Chuông báo bồn đầy: sao nước vừa chạm là kêu? /
 * The tank alarm: why does it buzz when water touches it?
 * Bài mở rộng phần Mạch điện đơn giản, Vật dẫn điện và Tác dụng của dòng điện (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-bn-why: p8bn-c1 p8bn-p1 p8bn-p2 p8bn-p3 p8bn-a1
 * - p8-bn-act: p8bn-c2 p8bn-p4 p8bn-p5 p8bn-p6 p8bn-a2 p8bn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - OMRON, máy dò nước rò 61F-WL,
 *   https://files.omron.eu/downloads/latest/datasheet/en/n232_61f-wl_water_leak_detector_datasheet_en.pdf [trích]:
 *   hai lõi dẫn điện bị nước nối thì có dòng điện yếu chạy qua, được khuếch đại để đóng mạch báo;
 *   hiệu điện thế giữa hai đầu dò 5 V; báo trong tối đa 0,08 giây (80 phần nghìn giây).
 * - USGS, Conductivity and Water,
 *   https://www.usgs.gov/water-science-school/science/conductivity-electrical-conductance-and-water [trích]:
 *   nước thật tinh khiết gần như không dẫn điện; nước máy có ion hoà tan nên dẫn điện;
 *   càng nhiều ion thì dẫn càng tốt.
 * - AtumX, https://www.youtube.com/watch?v=ZAgeJwQqTYs [đọc trọn lời thoại, tiếng Anh]:
 *   nước máy có khoáng nên cho dòng điện nhỏ đi qua; que trên cùng chạm nước thì còi kêu; chỉ thử với pin.
 * - BÌNH ĐIÊN NẶNG, https://www.youtube.com/watch?v=qPJcRheBLdY [đọc trọn lời thoại, tiếng Việt]:
 *   nhúng hai đầu dây vô nước thì còi hú, nhấc lên thì tắt; bài chỉ dùng cảnh nhúng dây, không dạy hàn mạch.
 *
 * Quy ước số liệu: mốc 20 phút ở trò 1 và các số liệu trong câu c1, c2, p1, p3, p4, p6, a1, a2 đều là
 * số liệu giả sử cho học sinh luyện tập (ghi rõ trên màn hình). Hình SVG, câu hỏi và trò chơi tự biên soạn
 * mới, không dùng lại hay chuyển thể tài nguyên bên thứ ba.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-water-alarm/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, battery = D.battery, buzzer = D.buzzer, tankScene = D.tankScene;

  var INK = '#0f172a', TANK = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_LINE = '#0284c7', BLUE = '#1d4ed8',
    PROBE = '#c2410c', WIRE = '#0f172a',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|g|ml|V|dB|phút|giây|câu|lần|vòi|li|hộp|đầu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|g|ml|V|dB|min|s|sec|seconds?|minutes?|cases?|times?|taps?|cups?|boxes?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(38, 66, 94, 86, { waterFrac: 0.78, probeFrac: 0.78, gap: 22 }) +
    battery(148, 34, 48, 22) +
    buzzer(172, 102, 18, true) +
    path('M74,56 V44 H148 M96,56 V102 H154 M196,44 H212 V102 H190', WIRE, 2) +
    go(236, 92, 260, 92, WATER_LINE, 5) +
    rect(266, 30, 116, 126, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(324, 108, '?', RED, 40) +
    lab(122, 202, 'nước chạm là kêu', 'water hits, buzz', BLUE) +
    lab(324, 202, 'vì sao?', 'why?', RED),
    238
  );

  /* ---------- learning chain 1: open circuit in air, closed via tap water, amplifier box ---------- */
  var figOpen = card(
    rect(16, 18, 368, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(44, 62, 120, 90, { waterFrac: 0.28, probeFrac: 0.78, gap: 28 }) +
    battery(212, 40, 56, 24) +
    buzzer(244, 114, 18, false) +
    path('M90,52 V52 H212 M118,52 V114 H226 M268,52 H324 V114 H262', WIRE, 2.2) +
    lab(200, 204, 'chưa đầy: không khí hở mạch', 'not full: air leaves gap', RED),
    244
  );

  var figClosed = card(
    rect(16, 18, 368, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(44, 62, 120, 90, { waterFrac: 0.8, probeFrac: 0.78, gap: 28 }) +
    battery(212, 40, 56, 24) +
    buzzer(244, 114, 18, true) +
    path('M90,52 V52 H212 M118,52 V114 H226 M268,52 H324 V114 H262', WIRE, 2.2) +
    go(180, 42, 144, 42, RED, 3.6) +
    go(296, 66, 296, 100, RED, 3.6) +
    lab(200, 204, 'nước nối liền: mạch kín', 'water bridges: closed', GREEN),
    244
  );

  var figAmp = card(
    rect(16, 20, 104, 134, '#e0f2fe', WATER_LINE, 1.8, 10) +
    tankScene(36, 56, 64, 78, { waterFrac: 0.76, probeFrac: 0.76, gap: 16 }) +
    go(124, 88, 144, 88, RED, 3) +
    rect(148, 36, 108, 102, '#fef3c7', AMBER, 2, 10) +
    battery(174, 58, 48, 22) +
    rect(172, 94, 60, 26, '#ffffff', TANK, 1.6, 4) +
    go(260, 88, 282, 88, RED, 5.5) +
    rect(286, 36, 98, 102, '#f8fafc', TANK, 1.8, 10) +
    buzzer(330, 88, 22, true) +
    lab(200, 204, 'mạch điện tử khuếch đại', 'box boosts small current', BLUE),
    244
  );

  /* ---------- learning chain 2: real manufacturer numbers (exact required geometry) ---------- */
  var figRealNum = card(
    lab(200, 34, 'Máy dò nước ngoài đời', 'Real leak detector', BLUE) +
    rect(18, 62, 364, 58, '#e0f2fe', WATER_LINE, 2, 10) +
    lab(200, 86, 'Hai đầu dò: 5 V', 'Across tips: 5 V', BLUE) +
    rect(18, 132, 364, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Báo chậm nhất: 0,08 giây', 'Max alert time: 0.08 s', AMBER),
    208
  );

  /* ---------- summary figure ---------- */
  var figSummary = card(
    rect(16, 18, 168, 106, '#f8fafc', SLATE, 1.6, 10) +
    tankScene(44, 40, 74, 72, { waterFrac: 0.8, probeFrac: 0.78, gap: 18 }) +
    buzzer(150, 76, 16, true) +
    go(118, 52, 146, 52, RED, 3.2) +
    rect(216, 18, 168, 106, '#f8fafc', SLATE, 1.6, 10) +
    battery(238, 46, 50, 22) +
    buzzer(338, 72, 16, true) +
    path('M200,140 V260', '#cbd5e1', 2) +
    lab(100, 170, 'nước nối mạch', 'water closes', BLUE) +
    lab(300, 170, 'hộp bật còi', 'box drives buzz', AMBER) +
    lab(100, 228, 'khí cản điện', 'air blocks', GREEN) +
    lab(300, 228, 'chỉ dùng pin', 'use cells only', RED),
    270
  );

  /* ---------- question figures (neutral, single ?, zero answers) ---------- */
  var figC1 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(44, 58, 106, 92, { waterFrac: 0.85, probeFrac: 0.76, gap: 24 }) +
    rect(78, 66, 14, 22, '#ffffff', SLATE, 1.8, 3) +
    rect(102, 66, 14, 22, '#ffffff', SLATE, 1.8, 3) +
    buzzer(188, 92, 18, false) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'đóng cặn trắng: sao im?', 'white crust: why silent?', BLUE),
    244
  );

  var figC2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(28, 72, 52, 74, { waterFrac: 0.65, probeFrac: 0.55, gap: 14 }) +
    tankScene(96, 72, 52, 74, { waterFrac: 0.65, probeFrac: 0.55, gap: 14 }) +
    tankScene(164, 72, 52, 74, { waterFrac: 0.65, probeFrac: 0.55, gap: 14 }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'thử thêm muối: cách nào?', 'test added salt: how?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    battery(44, 34, 52, 22) +
    buzzer(176, 46, 16, false) +
    tankScene(64, 82, 104, 68, { waterFrac: 0.35, probeFrac: 0.72, gap: 24 }) +
    path('M96,46 H160 M44,46 H30 V72 H104 M192,46 H210 V72 H128', WIRE, 2) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'chỗ nào đóng vai công tắc?', 'which part acts as switch?', BLUE),
    244
  );

  var figP2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(34, 68, 72, 82, { waterFrac: 0.78, probeFrac: 0.76, gap: 18 }) +
    tankScene(132, 68, 72, 82, { waterFrac: 0.78, probeFrac: 0.76, gap: 18 }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'nước nào cũng kêu như nhau?', 'all water buzzes the same?', RED),
    244
  );

  var figP3 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(44, 62, 104, 88, { waterFrac: 0.14, probeFrac: 0.74, gap: 0 }) +
    buzzer(188, 92, 18, false) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'hai đầu dây dính: sao?', 'tips twisted: what next?', RED),
    244
  );

  /* figP4: 4 data tiles + ?, zero answer/intermediates (2.5, 15, 17.5, 40) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', TANK, 2, 10, ' class="p4-tile"') +
    lab(101, 40, 'thùng 100 cm', 'tank 100 cm', INK) +
    rect(206, 14, 186, 64, '#ffedd5', PROBE, 2, 10, ' class="p4-tile"') +
    lab(299, 40, 'dây ở 90 cm', 'tips at 90 cm', PROBE) +
    rect(8, 88, 186, 64, '#e0f2fe', WATER_LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 114, '4 cm/phút', '4 cm/min', BLUE) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' class="p4-tile" stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'kêu tới tràn: mấy phút?', 'buzz to full: how long?', RED),
    236
  );

  /* figP5: ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, TANK, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 alarms table, neutral white rows */
  var figP6 = (function () {
    var rows = [
      ['A', '40', '95'],
      ['B', '1', '85'],
      ['C', '8', '75'],
      ['D', '25', '50']
    ];
    var s = lab(64, 28, 'Bộ', 'Unit', INK) +
      lab(196, 28, 'Cách (cm)', 'Gap (cm)', BLUE) +
      lab(326, 28, 'Còi (dB)', 'Buzz (dB)', AMBER) +
      path('M8,58 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 64 + 58 * i;
      s += rect(8, y0, 384, 52, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-unit="' + r[0] + '" data-cm="' + r[1] + '" data-db="' + r[2] + '"') +
        same(64, y0 + 34, r[0], INK) +
        same(196, y0 + 34, r[1], INK) +
        same(326, y0 + 34, r[2], INK);
    });
    return card(s + lab(200, 330, 'bộ nào hợp cả hai mức?', 'which unit fits both?', BLUE), 368);
  })();

  var figA1 = card(
    rect(16, 18, 102, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(32, 74, 70, 76, { waterFrac: 0.5, probeFrac: 0.82, gap: 16 }) +
    dot(67, 46, 3.5, WATER_LINE) + dot(67, 58, 3.5, WATER_LINE) +
    rect(128, 18, 102, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(144, 74, 70, 76, { waterFrac: 0.5, probeFrac: 0.82, gap: 16 }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'mưa là kêu lầm: kiểm sao?', 'rain false alarm: test?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 18, 214, 146, '#f8fafc', SLATE, 1.5, 10) +
    tankScene(28, 70, 84, 80, { waterFrac: 0.65, probeFrac: 0.55, gap: 12 }) +
    tankScene(130, 70, 84, 80, { waterFrac: 0.65, probeFrac: 0.55, gap: 38 }) +
    rect(246, 34, 136, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'đầu dây xa hơn: đo sao?', 'wider spacing: how test?', BLUE),
    244
  );

  /* figA3: neutral box only (no outlet drawing, no answer cues) */
  var figA3 = card(
    rect(16, 26, 214, 130, '#f8fafc', SLATE, 2, 12) +
    lab(123, 66, 'dây ổ điện', 'wall wire', INK) +
    lab(123, 120, '+ nước?', '+ water?', INK) +
    rect(246, 32, 136, 118, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'em nhỏ đòi thử: nói sao?', 'child wants to try: say?', INK),
    244
  );

  var altOpen = q('Thùng nước còn cạn, hai đầu dây trần màu cam đất treo trong không khí nên mạch hở và còi màu đen chưa kêu.',
    'A low tank with two bare orange tips hanging in air, leaving an open circuit and a silent black buzzer.');
  var altClosed = q('Nước xanh dâng chạm hai đầu dây trần, mũi tên đỏ chỉ dòng điện đi thành vòng kín và còi đen đang kêu.',
    'Blue water touches both bare tips, red arrows show current around the closed loop, and the black buzzer rings.');
  var altAmp = q('Dòng điện nhỏ từ nước đi qua hộp pin và mạch điện tử để khuếch đại lên đủ sức làm còi kêu.',
    'A tiny current from water enters the battery electronics box and gets boosted enough to sound the buzzer.');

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
    id: 'p8-water-alarm',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng Mạch điện và Vật dẫn điện: vì sao không có công tắc mà nước vừa chạm hai đầu dây là còi tự kêu?',
      'An extension on Circuits and Conductors: why does a tank alarm buzz without a switch as soon as water hits two wire tips?'
    ),
    terms: [
      q('mạch điện', 'electric circuit'),
      q('mạch kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('vật dẫn điện', 'conductor'),
      q('vật cách điện', 'insulator'),
      q('dòng điện', 'electric current'),
      q('hiệu điện thế', 'voltage'),
      q('tác dụng của dòng điện', 'effect of electric current'),
      q('ion', 'ion')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'BÌNH ĐIÊN NẶNG', verified: '2027-01-01',
        title: q('Mạch báo nước đầy: nhúng dây vô nước thì còi hú (chỉ coi đoạn nhúng dây, việc hàn mạch là của người lớn)',
          'A full-tank alarm sounds when its wires touch water (in Vietnamese; watch the dipping scene only, adults handle soldering)'),
        url: 'https://www.youtube.com/watch?v=qPJcRheBLdY'
      },
      {
        kind: 'video', lang: 'en', source: 'AtumX', verified: '2027-01-01',
        title: q('Máy báo mực nước hoạt động ra sao (tiếng Anh)', 'How a water level sensor works'),
        url: 'https://www.youtube.com/watch?v=ZAgeJwQqTYs'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhà con hứng nước máy vô thùng lớn ngoài sân, hôm nào quên là tràn lênh láng. Cậu Hai đem tới hộp chuông chạy pin, có hai đầu dây trần thòng xuống không chạm nhau. Nước vừa dâng tới là còi kêu tít tít.',
          'At home, tap water fills a yard tank and overflows whenever forgotten. Uncle Hai brings a battery alarm box with two bare wire tips hanging apart. As soon as water reaches them, it buzzes.'
        ),
        prompt: q(
          'Không ai bấm nút nào hết. Theo con, vì sao nước vừa chạm hai đầu dây là còi tự kêu?',
          'Nobody pressed a button. Why do you think the buzzer sounds as soon as water touches both wire tips?'
        ),
        figure: {
          svg: figHook,
          alt: q('Thùng nước đang đầy tới hai đầu dây trần màu cam đất nối với pin và còi đen đang kêu, bên phải có dấu hỏi.',
            'A tank filled up to two bare orange tips wired to a battery and ringing black buzzer, pointing to a question mark.')
        },
        options: [
          { text: q('Nước máy nối liền hai đầu dây làm kín mạch.', 'Tap water bridges both tips to close the circuit.') },
          { text: q('Sức nặng của nước đè mạnh làm dây phát ra tiếng kêu.', 'Water weight pushes hard on the wires to make sound.') },
          { text: q('Nước chảy trong thùng tự sinh ra điện đẩy còi kêu.', 'Flowing water makes its own electricity to drive the buzz.') }
        ],
        answer: 0,
        reveal: q(
          'Muốn còi kêu thì mạch điện phải kín. Lúc thùng chưa đầy, khoảng không khí giữa hai đầu dây làm mạch hở. Nước máy có hoà tan muối khoáng nên cho dòng điện nhỏ đi qua, nối kín mạch để hộp bật còi.',
          'A buzzer needs a closed circuit. When the tank is low, air between the tips leaves the loop open. Tap water has dissolved mineral ions that carry a tiny current, closing the loop so the box sounds the alarm.'
        )
      },
      explore: {
        intro: q(
          'Mốc 20 phút và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 20-min baseline and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'
        ),
        widget: 'p8-water-alarm/lab',
        tasks: [
          {
            id: 'p8bn-t1', auto: true,
            text: q('Mở Chuông kêu sớm hơn hay trễ hơn? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open Does the alarm sound sooner or later? Get 4 cases right on the first guess.')
          },
          {
            id: 'p8bn-t2', auto: true,
            text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.',
              'Open What does this clue tell? Get 4 cases right on the first guess.')
          },
          {
            id: 'p8bn-t3', auto: false,
            text: q('Tự trả lời rồi đánh dấu: đổi yếu tố nào làm chuông kêu sớm hơn, trễ hơn hay vẫn thế?',
              'Answer for yourself, then tick: which changes make the alarm sound sooner, later, or about the same?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'callout', kind: 'myth',
            text: q('Còi kêu vì nước đè nặng lên hai đầu dây? Không. Nước không cần ấn mạnh mà chỉ nối liền đường đi cho dòng điện.',
              'Does water weight push the wires to buzz? No. Water simply bridges the gap so current can flow.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nước máy tự làm ra điện cho còi? Không. Nguồn điện là viên pin trong hộp; nước chỉ là đoạn dẫn nối mạch.',
              'Does tap water make the electricity? No. The battery in the box powers it; water only bridges the path.')
          },
          {
            type: 'chain',
            title: q('Vì sao nước chạm đầu dây là còi kêu', 'Why water touching the tips starts the buzz'),
            items: [
              {
                svg: figOpen, alt: altOpen,
                text: q('Lúc thùng chưa đầy, giữa hai đầu dây là không khí, cản gần hết **dòng điện** nên **mạch hở**.',
                  'When low, air sits between the tips, blocking almost all **current** so it is an **open circuit**.')
              },
              {
                svg: figClosed, alt: altClosed,
                text: q('Nước máy có **ion** muối khoáng hoà tan nên dẫn điện yếu, nối hai đầu dây thành **mạch kín**.',
                  'Tap water has dissolved mineral **ions**, conducting weakly to bridge the tips into a **closed circuit**.')
              },
              {
                svg: figAmp, alt: altAmp,
                text: q('Dòng qua nước rất nhỏ; **mạch điện tử** trong hộp khuếch đại lên đủ sức làm còi kêu.',
                  'Current through water is tiny; the **electronic circuit** in the box boosts it enough to buzz.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8bn-c1', 'explain',
              q('Giả sử dùng nửa năm, nước ngập hai đầu dây mà còi im re. Pin mới, còi thử riêng vẫn kêu. Đầu dây đóng lớp cặn trắng dày; chà sạch thì kêu lại. Vì sao?',
                'Suppose after half a year water covers both tips yet the buzzer stays silent. The cell and buzzer work fine. Scraping off a thick white crust fixes it. Why?'),
              [
                [q('Lớp cặn làm nước xung quanh mất hết khoáng chất', 'The crust removes all mineral ions from surrounding water'),
                  q('Cặn bám ngay trên mặt kim loại hay làm biến đổi cả thùng nước?', 'Is the crust coating the metal surface, or changing the whole tank of water?')],
                [q('Lớp cặn khô không dẫn điện bọc kín kim loại nên mạch hở', 'The dry insulating crust coats the metal, leaving it open'),
                  q('Cặn cách điện ngăn nước chạm kim loại nên dòng điện không qua được.', 'The insulating crust blocks water from touching metal, keeping the loop open.'), true],
                [q('Lớp cặn nặng kéo dài dây khiến pin cạn hết điện', 'The heavy crust stretches the wire and drains the battery'),
                  q('Đề đã cho biết viên pin vẫn còn mới và còi thử riêng vẫn kêu.', 'The prompt states the battery is fresh and the buzzer still works.')],
                [q('Lớp cặn hút hết âm thanh nên tai không nghe tiếng còi', 'The crust absorbs sound so ears cannot hear the buzzer'),
                  q('Còi nằm trong hộp khô phía trên. Lớp cặn ở dưới nước có che được tiếng của nó không?', 'The buzzer sits in the dry box above. Can crust down in the water muffle it?')]
              ],
              q('Lớp cặn khoáng đóng dày là vật cách điện, bọc kín hai đầu kim loại khiến nước không chạm trực tiếp vào dây nên mạch vẫn hở. Chà sạch cặn thì mạch kín lại.',
                'The thick mineral crust acts as an insulator, sealing the metal tips from water so the circuit stays open. Scraping it off restores contact.'),
              {
                svg: figC1,
                alt: q('Thùng nước ngập hai đầu dây bị bọc lớp trắng dày và còi đen im lặng, bên phải là khung dấu hỏi.',
                  'A tank with water covering two crust-coated probe tips and a silent buzzer, next to a question mark box.')
              })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ tài liệu máy dò nước', 'Real specs from a water-leak detector'),
            items: [
              {
                svg: figRealNum,
                alt: q('Hai thẻ số đo thật của máy dò nước rò: hiệu điện thế hai đầu dò 5 V và thời gian báo chậm nhất 0,08 giây.',
                  'Two real leak-detector spec cards: 5 V across the tips and 0.08 s maximum alert time.'),
                text: q('Máy dò nước rò ngoài đời giữ **hiệu điện thế** hai đầu dò chỉ 5 V cho an toàn.',
                  'Real leak detectors keep **voltage** across the tips at just 5 V for safety.')
              },
              {
                svg: figClosed, alt: altClosed,
                text: q('Từ lúc nước chạm hai đầu dò tới khi máy báo, lâu nhất chỉ 0,08 giây.',
                  'From water touching the probes to sounding the alert takes at most 0.08 s.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Chỉ dùng pin nhỏ 1,5 V hoặc 3 V; không đem dây ổ điện tới gần nước; thử cùng người lớn, xong lau khô, cất pin xa em nhỏ; không nếm nước thử.', 'Use only 1.5 V or 3 V cells; keep outlet wires away from water; test with an adult, then dry up and store cells away from small children; never taste test water.')
          },
          {
            type: 'check',
            question: mc('p8bn-c2', 'real-world',
              q('Giả sử nhóm con muốn biết nước pha thêm muối có cho dòng điện qua mạnh hơn không. Cách nào chắc nhất?',
                'Suppose your group wants to test if adding salt to water lets a stronger current pass. Which plan is best?'),
              [
                [q('3 li cùng 200 ml nước pha 0, 1, 2 g muối, cùng dây, cùng khoảng cách và pin, đo ampe kế, làm 3 lần', '3 cups of 200 ml water with 0, 1, 2 g salt, same tips, spacing, and cell, read ammeter, 3 trials'),
                  q('Giữ giống mọi thứ khác và lặp lại 3 lần giúp thấy rõ tác động của lượng muối.', 'Holding all else constant across 3 trials isolates the effect of salt cleanly.'), true],
                [q('Nhìn độ trong của từng li nước muối rồi đoán li nào đục hơn thì dẫn điện mạnh hơn nhiều', 'Look at the cloudiness of each salt cup and guess that cloudier water conducts much better'),
                  q('Mắt thường nhìn độ đục có đo được cường độ dòng điện chạy qua nước không?', 'Can judging cloudiness by eye measure the electric current passing through water?')],
                [q('Li nhiều muối để hai đầu dây sát nhau, li ít muối để cách xa nhau rồi so sánh số chỉ trên ampe kế', 'Put tips close together in the salty cup and far apart in the less salty cup, then compare readings'),
                  q('Đổi cả lượng muối lẫn khoảng cách đầu dây thì sao tách được nguyên nhân nào làm dòng thay đổi?', 'Changing both salt and tip spacing mixes two variables together.')],
                [q('Chỉ pha đúng một li nước muối, nhúng dây thấy ampe kế nhích kim lên là đủ kết luận ngay', 'Mix just one cup of salt water and conclude once the ammeter needle moves at all'),
                  q('Không có li nước 0 g muối và các mức khác để đối chiếu thì sao biết mạnh hơn hay không?', 'Without a 0 g cup and higher amounts to compare, how can you tell if current increases?')]
              ],
              q('Muốn kiểm riêng lượng muối phải giữ giống thể tích 200 ml, hai đầu dây, khoảng cách, nguồn pin, chỉ đổi 0, 1, 2 g muối, đọc ampe kế và lặp 3 lần. Càng nhiều ion hoà tan, nước dẫn điện càng tốt. Làm cùng thầy cô, chỗ thoáng, mỗi lần đo thật nhanh, vì điện qua nước muối có thể sinh chút khí chlorine độc.',
                'To isolate salt, keep 200 ml volume, tips, spacing, and cell identical, vary only 0, 1, 2 g salt, read an ammeter, and run 3 trials. More dissolved ions let water conduct better. Do it with a teacher in an airy room and measure briefly, since current through salt water can release a little toxic chlorine.'),
              {
                svg: figC2,
                alt: q('Ba li nước giống nhau có cặp đầu dây nhúng ở cùng độ sâu và khoảng cách, bên phải là khung dấu hỏi.',
                  'Three matching cups of water with probes dipped at the same depth and spacing, beside a question mark box.')
              })
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Hai khung tóm tắt: nước chạm hai đầu dây làm kín mạch và hộp điện tử bật còi, kèm bốn ý chính.',
            'Two summary frames: water closing the circuit at the tips and the box driving the buzzer, with four key ideas.')
        },
        keyPoints: [
          { svg: figOpen, alt: altOpen, text: q('Thùng chưa đầy, không khí làm hở mạch nên còi im.', 'When low, air leaves an open circuit so it stays silent.') },
          { svg: figClosed, alt: altClosed, text: q('Nước máy có ion nên chạm hai đầu dây là kín mạch.', 'Tap water ions bridge both tips to close the circuit.') },
          { svg: figAmp, alt: altAmp, text: q('Mạch điện tử trong hộp khuếch đại dòng nhỏ để bật còi.', 'Box electronics boost the tiny current to sound the buzzer.') },
          { svg: figRealNum, alt: q('Số đo thật 5 V và 0,08 giây.', 'Real specs 5 V and 0.08 s.'), text: q('Chỉ thử với pin nhỏ cùng người lớn, tránh xa ổ điện.', 'Test only with small cells and an adult, away from outlets.') }
        ],
        links: [
          {
            lesson: 'p8-circuits',
            note: q('Nối với bài Mạch điện đơn giản: muốn còi kêu thì cả vòng dây từ pin qua còi và đoạn nối phải kín.',
              'Links to Simple circuits: the buzzer sounds only when the full loop from cell through buzzer is closed.')
          },
          {
            lesson: 'p8-current-effects',
            note: q('Nối với bài Tác dụng của dòng điện: dùng điện gần nước cần đặc biệt giữ an toàn tránh tác dụng sinh lí.',
              'Links to Effects of current: electricity near water demands strict safety against electric shock.')
          }
        ]
      },
      practice: {
        questions: [
          mc('p8bn-p1', 'connect',
            q('Nối với bài Mạch điện đơn giản. Giả sử vẽ sơ đồ gồm pin, còi và dây dẫn. Phần nào của bộ chuông làm việc giống cái công tắc, vì sao?',
              'Link to Simple circuits. Suppose you draw the cell, buzzer, and wires. Which part acts like a switch, and why?'),
            [
              [q('Viên pin trong hộp, vì pin tự động đóng ngắt mỗi khi thùng nước đầy', 'The cell in the box, as it switches itself on when full'),
                q('Pin cấp năng lượng cho cả mạch chứ có tự đóng mở đường dây không?', 'Does a battery open and close the path, or supply energy?')],
              [q('Chiếc còi đen, vì còi tự cắt dòng điện khi thùng còn cạn', 'The black buzzer, as it cuts off current while the tank is low'),
                q('Còi là thiết bị tiêu thụ điện để phát âm thanh hay bộ phận đóng ngắt mạch?', 'Is the buzzer the load making sound, or the part that opens and closes the loop?')],
              [q('Khoảng hở giữa hai đầu dây với nước: ngập thì kín, cạn là hở', 'The gap between the tips plus water: closed with water, open without'),
                q('Khoảng hở cùng nước đóng kín mạch khi đầy và ngắt mạch khi cạn, đúng vai trò công tắc.', 'The gap and water close the loop when full and open it when low, just like a switch.'), true],
              [q('Nắp nhựa của hộp chuông, vì đậy nắp lại thì dòng điện chạy', 'The plastic box lid, as closing the lid lets current flow'),
                q('Nắp nhựa là vật cách điện, có nằm trên đường đi của dòng điện đâu?', 'The plastic lid is an insulator—is it even part of the conducting path?')]
            ],
            q('Khoảng hở giữa hai đầu dây cùng với nước làm đúng nhiệm vụ của công tắc: chưa có nước thì mạch hở, nước chạm tới thì mạch kín.',
              'The gap between the two bare tips together with water acts just like a switch: open without water, closed when water bridges it.'),
            {
              svg: figP1,
              alt: q('Sơ đồ mạch gồm pin, còi đen và dây thòng xuống thùng nước còn cạn, bên phải là khung dấu hỏi.',
                'Circuit diagram with a battery, black buzzer, and wires hanging into a low tank, beside a question mark box.')
            }),
          mc('p8bn-p2', 'find-error',
            q('Bạn Nam nói: "Nước nào cũng dẫn điện như nhau, nên lấy nước cất trong phòng thí nghiệm thử chuông cũng kêu y vậy." Câu này sai ở đâu?',
              'Nam says: "All water conducts the same, so lab distilled water will make the alarm buzz just as well." What is wrong?'),
            [
              [q('Nước cất quá lạnh nên làm đông cứng hai đầu dây trần', 'Distilled water is too cold and freezes both bare wire tips'),
                q('Chai nước cất để trong phòng thì có lạnh hơn chai nước máy kế bên không?', 'Is a bottle of distilled water any colder than the tap water beside it?')],
              [q('Nước cất nhẹ hơn nên không chạm nổi tới hai đầu dây', 'Distilled water is lighter so it cannot reach the two tips'),
                q('Đổ cho ngập đầu dây thì nước cất có chạm kim loại không?', 'If the tips are covered, does distilled water touch the metal?')],
              [q('Nước cất chỉ dẫn điện tốt hơn nước máy khi để ngoài nắng', 'Distilled water conducts better than tap water only in sunlight'),
                q('Phơi nắng có bỏ thêm được chất gì vô chai nước đậy kín không?', 'Can sunshine add any substance to a sealed bottle of water?')],
              [q('Nước cất gần như không có ion hoà tan nên dẫn điện kém', 'Distilled water has almost no ions, so it conducts very poorly'),
                q('Không có ion hoà tan thì nước tinh khiết gần như không cho dòng điện chạy qua.', 'Without dissolved ions, pure water barely lets any electric current pass.'), true]
            ],
            q('Nước máy dẫn được điện là nhờ các ion muối khoáng hoà tan. Nước cất tinh khiết gần như không có ion nên dẫn điện rất kém, khó làm chuông kêu.',
              'Tap water conducts because of dissolved mineral ions. Pure distilled water has almost no ions, so it conducts very poorly and can fail to trigger the alarm.'),
            {
              svg: figP2,
              alt: q('Hai cốc nước giống nhau đều ngập hai đầu dây trần, bên phải là khung dấu hỏi.',
                'Two matching cups of water both covering bare wire tips, next to a question mark box.')
            }),
          mc('p8bn-p3', 'what-if',
            q('Giả sử lúc gắn bộ chuông, hai đầu dây trần bị xoắn dính vô nhau. Chuông sẽ thế nào khi thùng còn cạn, vì sao?',
              'Suppose while installing the alarm, both bare wire tips get twisted together. What happens when the tank is still low, and why?'),
            [
              [q('Chuông im re mãi mãi vì hai đầu dây chạm nhau làm tắt pin', 'It stays silent forever because touching tips turn the cell off'),
                q('Hai đầu kim loại dính nhau thì chỗ hở còn không?', 'If the two metal tips touch, is the gap still there?')],
              [q('Chuông kêu hoài dù thùng còn cạn vì mạch điện đã kín sẵn', 'It buzzes nonstop while low because the circuit is already closed'),
                q('Hai đầu dây dính nhau làm mạch kín ngay từ đầu nên còi kêu liên tục dù chưa có nước.', 'Twisted tips close the loop right away, so the buzzer sounds continuously even without water.'), true],
              [q('Chuông chỉ kêu nhỏ một nửa rồi tự tắt sau đúng vài giây', 'It buzzes at half volume and then turns off after a few seconds'),
                q('Hai đầu dây kim loại chạm nhau dẫn điện mạnh hơn nước hay yếu hơn nước?', 'Does direct metal-to-metal contact conduct better or worse than water?')],
              [q('Chuông đợi nước dâng lên mới kêu như bình thường không đổi', 'It still waits for water to rise and buzzes just as usual'),
                q('Bình thường nước làm việc gì cho mạch? Lúc này việc ấy đã có thứ khác làm chưa?', 'What does water normally do for the circuit? Is something else already doing that job?')]
            ],
            q('Khi hai đầu dây trần xoắn dính vào nhau, khoảng hở biến mất nên mạch đã kín sẵn ngay cả lúc thùng cạn, khiến chuông kêu hoài.',
              'With both bare tips twisted together, the gap disappears so the circuit is already closed even when the tank is low, making the alarm buzz nonstop.'),
            {
              svg: figP3,
              alt: q('Thùng còn cạn nước với hai đầu dây trần chạm dính nhau và còi đen bên cạnh, bên phải là khung dấu hỏi.',
                'A low tank with two bare wire tips touching each other beside a black buzzer, next to a question mark box.')
            }),
          {
            id: 'p8bn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thùng cao 100 cm, hai đầu dây treo ở mức 90 cm. Nước đang ở mức 30 cm và dâng đều 4 cm mỗi phút. Từ lúc chuông kêu tới lúc nước tràn còn bao nhiêu phút?',
              'Suppose a tank is 100 cm tall with tips at 90 cm. Water is at 30 cm and rises steadily at 4 cm per min. From the alarm sounding to overflow, how many min remain?'),
            figure: {
              svg: figP4,
              alt: q('Bốn thẻ số liệu giả sử: thùng 100 cm, đầu dây 90 cm, dâng 4 cm mỗi phút và ô dấu hỏi từ lúc kêu tới tràn còn mấy phút.',
                'Four supposed data tiles: 100 cm tank, tips at 90 cm, rises 4 cm/min, and a question mark asking minutes from buzz to overflow.')
            },
            answer: 2.5, tolerance: 0, unit: q('phút', 'min'),
            commonErrors: [
              { value: 15, feedback: q('15 phút là khoảng thời gian trước hay sau lúc chuông kêu?', 'Does 15 minutes come before or after the alarm sounds?') },
              { value: 17.5, feedback: q('Con bắt đầu tính từ mức nước nào? Lúc chuông kêu thì nước đang ở mức đó không?', 'Which water level did you start from? Is the water there when the alarm sounds?') },
              { value: 40, feedback: q('Mỗi phút nước lên được mấy cm rồi. Vậy đoạn còn lại ngắn thì mất tới 40 phút được không?', 'The water climbs several cm each minute. Could such a short gap really take 40 minutes?') }
            ],
            wrongFeedback: q('Chưa khớp. Đề hỏi khoảng thời gian bắt đầu từ lúc nào, kết thúc lúc nào?', 'Not yet. When does the time in the question start, and when does it end?'),
            hint: q('Vẽ cái thùng ra, đánh dấu hai mức mà đề hỏi. Số nào trong đề không cần dùng?', 'Sketch the tank and mark the two levels asked about. Which number is not needed?'),
            explain: q('Từ lúc chuông kêu (90 cm) tới lúc tràn (100 cm), nước còn dâng thêm 100 - 90 = 10 cm. Với tốc độ 4 cm/phút, thời gian còn lại là 10 : 4 = 2,5 phút.',
              'From the alarm (90 cm) to overflow (100 cm), water still has 100 - 90 = 10 cm to rise. At 4 cm/min, that leaves 10 / 4 = 2.5 min.')
          },
          {
            id: 'p8bn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp 5 chặng từ lúc mở vòi nước tới lúc còi kêu theo đúng thứ tự.',
              'Put these 5 stages from opening the tap to the buzzer sounding in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.',
                'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.')
            },
            items: [
              { text: q('Nước trong thùng dâng lên dần', 'Water in the tank rises steadily') },
              { text: q('Nước chạm vào cả hai đầu dây trần', 'Water touches both bare wire tips') },
              { text: q('Mạch điện từ hở chuyển thành kín', 'The circuit changes from open to closed') },
              { text: q('Dòng điện nhỏ chạy tới mạch điện tử trong hộp', 'A tiny current flows to the box electronics') },
              { text: q('Còi được cấp đủ điện và phát tiếng kêu', 'The buzzer receives enough power and sounds') }
            ],
            wrongFeedback: q('Với mỗi chặng, con tự hỏi chuyện nào phải xảy ra ngay trước thì chặng kế tiếp mới diễn ra được?', 'For each stage, ask which event must happen right before the next one can occur?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước dâng lên dần, chạm cả hai đầu dây, làm mạch từ hở thành kín, dòng điện nhỏ chạy tới mạch điện tử trong hộp rồi còi được cấp đủ điện và kêu.',
              'Water rises, touches both bare tips, closes the open circuit, sends a tiny current to the box electronics, and powers the buzzer to sound.')
          },
          mc('p8bn-p6', 'real-world',
            q('Giả sử có 4 bộ chuông (cách miệng 1 tới 40 cm, tiếng còi 50 tới 95 dB). Nhà cần cách miệng từ 5 tới 12 cm và tiếng còi ít nhất 70 dB. Chọn bộ nào?',
              'Suppose 4 alarms are tested (1 to 40 cm below rim, 50 to 95 dB buzz). Home needs 5 to 12 cm below rim and at least 70 dB. Which unit fits?'),
            [
              [q('Bộ A, vì tiếng còi 95 dB to nhất trong cả bốn bộ', 'Unit A, since its 95 dB buzz is the loudest of all four'),
                q('Tiếng còi bộ A đạt rồi. Còn chỗ đặt của nó thì sao?', 'The sound of unit A passes. What about where it sits?')],
              [q('Bộ B, vì đặt sát miệng thùng 1 cm nên chứa được nhiều nước nhất', 'Unit B, since 1 cm from the rim holds the most water'),
                q('Từ lúc bộ B kêu tới lúc nước tràn, con có kịp chạy ra khoá vòi không?', 'After unit B sounds, would you have time to run and shut the tap?')],
              [q('Bộ C, vì cách miệng 8 cm đúng khoảng và còi 75 dB đủ to', 'Unit C, with 8 cm in range and a 75 dB buzz loud enough'),
                q('Bộ C đạt cả hai điều kiện: cách miệng 8 cm (trong khoảng 5 tới 12 cm) và còi 75 dB (ít nhất 70 dB).', 'Unit C passes both rules: 8 cm from the rim (between 5 and 12 cm) and 75 dB (at least 70 dB).'), true],
              [q('Bộ D, vì đặt ở mức lưng chừng và tiếng còi nghe êm tai', 'Unit D, with a middle depth and a gentler buzzer sound'),
                q('Con so từng số của bộ D với hai yêu cầu: số nào đạt?', 'Compare each number of unit D with the two needs: which one passes?')]
            ],
            q('So cả hai yêu cầu (cách miệng 5 tới 12 cm, còi ít nhất 70 dB): chỉ bộ C (8 cm; 75 dB) đạt. Bộ A quá sâu, bộ B quá sát miệng, bộ D trượt cả hai.', 'Checking both needs (5 to 12 cm from the rim, at least 70 dB), only unit C (8 cm, 75 dB) fits. A sits too low, B too close to the rim, and D fails both.'),
            {
              svg: figP6,
              alt: q('Bảng bốn bộ chuông giả sử: A 40 cm 95 dB, B 1 cm 85 dB, C 8 cm 75 dB, D 25 cm 50 dB.',
                'Table of four supposed alarm units: A 40 cm 95 dB, B 1 cm 85 dB, C 8 cm 75 dB, D 25 cm 50 dB.')
            })
        ]
      },
      apply: {
        intro: q('Hai tình huống kiểm chứng giả sử ngoài đời và một câu nhắc an toàn điện với em nhỏ.',
          'Two supposed real-life checks and one electrical safety moment with a younger child.'),
        questions: [
          mc('p8bn-a1', 'real-world',
            q('Giả sử hai nhà gắn chuông giống nhau. Nhà trái cứ mưa là kêu dù thùng mới một nửa, chỗ dây đi qua bị mái dột nhỏ giọt; nhà phải không bị. Nghi gì và kiểm sao?',
              'Suppose two homes use identical alarms. The left buzzes in rain when half full where roof drips hit the wires; the right does not. What do you suspect and test?'),
            [
              [q('Nước mưa nối hai đầu dây; người lớn che khô chỗ đó, giữ nguyên thứ khác, chờ vài hôm mưa', 'Rainwater bridges the tips; an adult shields that spot dry, keeps all else equal, waits for rain'),
                q('Che khô đúng chỗ dột mà giữ nguyên mọi thứ khác giúp kiểm riêng tác động của nước mưa.', 'Shielding only the drip while holding all else equal isolates rainwater cleanly.'), true],
              [q('Tiếng mưa rơi lên mái làm hộp chuông rung lên; tháo còi đem cất vô nhà vài hôm nắng xem sao', 'Rain tapping the roof shakes the box; take the buzzer indoors on a few sunny days to check'),
                q('Đem cất vô nhà vào ngày nắng thì sao kiểm được chuyện gì xảy ra khi trời mưa ngoài thùng?', 'Testing indoors on sunny days cannot check what triggers the alarm in rain.')],
              [q('Thùng nhà trái nhỏ hơn nên mau đầy; thay hẳn thùng to hơn và đổi sang bộ chuông loại khác', 'The left tank is smaller so it fills faster; replace both the tank and the alarm unit at once'),
                q('Thùng mới nửa chừng đã kêu thì có phải do mau đầy không? Đổi hai thứ một lượt thì biết nhờ thứ nào?', 'It rings when half full, so is filling fast the reason? If you change two things at once, which one helped?')],
              [q('Không khí hôm mưa dẫn điện mạnh như dây đồng; tháo hết pin ra ngoài để coi chuông còn kêu không', 'Rainy air conducts like copper wire; remove all batteries to see if the buzzer still sounds'),
                q('Tháo pin ra thì còi còn kêu được không? Vậy phép thử này cho biết thêm điều gì?', 'Can the buzzer sound with no battery? So what would this test tell you?')]
            ],
            q('Nước mưa nhỏ giọt đọng lại có thể nối hai đầu dây làm kín mạch sớm. Người lớn che khô đúng chỗ dột, giữ nguyên các thứ khác rồi theo dõi vài hôm mưa để kiểm chứng.',
              'Dripping rainwater can bridge the two tips and close the circuit early. Having an adult shield that spot dry while keeping everything else unchanged tests this across rainy days.'),
            {
              svg: figA1,
              alt: q('Hai thùng nước đều đầy một nửa: thùng trái có giọt nước rơi xuống chỗ hai đầu dây, thùng phải khô ráo, bên phải là dấu hỏi.',
                'Two half-full tanks: left has water drops falling onto the wire tips, right stays dry, beside a question mark box.')
            }),
          mc('p8bn-a2', 'real-world',
            q('Giả sử nhóm con muốn biết để hai đầu dây xa nhau hơn thì dòng điện qua nước có yếu đi không. So sao cho công bằng?',
              'Suppose your group wants to test whether spacing the wire tips farther apart weakens current through water. Which test is fairest?'),
            [
              [q('Đổi khoảng cách 1, 3, 5 cm nhưng mỗi lần lại pha thêm chút muối và thay hẳn viên pin mới mạnh hơn', 'Test 1, 3, 5 cm spacing while adding a bit more salt and swapping in a newer cell each time'),
                q('Mỗi lần thử con đổi mấy thứ? Biết dòng thay đổi vì thứ nào không?', 'How many things change each time? Can you tell which one changed the current?')],
              [q('Để hai đầu dây cách 1 cm ở li nước máy, còn cách 5 cm ở li nước lọc tinh khiết rồi đo ampe kế', 'Place tips 1 cm apart in tap water and 5 cm apart in purified water, then read the ammeter'),
                q('Dùng hai loại nước khác nhau thì sao biết dòng yếu đi vì khoảng cách hay vì loại nước?', 'Using two different water types makes it impossible to isolate spacing.')],
              [q('Nhúng sâu 1 cm khi hai đầu dây gần nhau và nhúng sâu 5 cm khi hai đầu dây xa nhau để dễ giữ', 'Dip tips 1 cm deep when close and 5 cm deep when farther apart so they stay steady'),
                q('Nhúng sâu hơn thì phần kim loại chạm nước có còn như cũ không?', 'If the tips go deeper, does the same amount of metal touch the water?')],
              [q('Cùng li nước, cùng pin, cùng độ sâu nhúng, chỉ đổi khoảng cách 1, 3, 5 cm, đo ampe kế, làm 3 lần', 'Same cup, cell, and dip depth, varying only 1, 3, 5 cm spacing, read ammeter across 3 trials'),
                q('Giữ giống nước, pin, độ sâu và lặp 3 lần chỉ thay đúng khoảng cách nên so sánh rất công bằng.', 'Keeping water, cell, and depth constant across 3 trials isolates tip spacing fairly.'), true]
            ],
            q('Thí nghiệm công bằng phải giữ nguyên li nước, nguồn pin và độ sâu nhúng, chỉ đổi khoảng cách 1, 3, 5 cm, đọc ampe kế và lặp lại 3 lần.',
              'A fair test keeps the same cup of water, battery, and dip depth, changes only spacing (1, 3, 5 cm), reads an ammeter, and repeats 3 trials.'),
            {
              svg: figA2,
              alt: q('Hai li nước giống nhau: li trái có hai đầu dây gần nhau, li phải có hai đầu dây xa nhau, bên phải là khung dấu hỏi.',
                'Two matching cups of water: left with tips close together, right with tips far apart, next to a question mark box.')
            }),
          {
            id: 'p8bn-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ coi xong đòi lấy dây cắm ổ điện trong tường nhúng vô nước cho còi kêu to hơn. Con trả lời em thế nào?',
              'After watching, a younger child wants to dip wires from a wall outlet into water to make a louder buzz. What do you tell them?'),
            figure: {
              svg: figA3,
              alt: q('Khung chữ trung tính ghi dây ổ điện tường cộng nước và ô dấu hỏi bên phải.',
                'Neutral text box reading wall outlet wire plus water beside a question mark box.')
            },
            points: [
              q('Cấm tuyệt đối: điện tường mạnh hơn pin rất nhiều, qua nước dễ giật chết người.', 'Never do that: wall power is far stronger than cells and can kill through water.'),
              q('Thí nghiệm chỉ dùng pin nhỏ và phải có người lớn đứng cạnh.', 'Use only small batteries for experiments and always with an adult nearby.'),
              q('Tay ướt không bao giờ được đụng ổ điện hay đồ đang cắm điện.', 'Never touch outlets or plugged-in devices with wet hands.')
            ],
            model: q('Đừng bao giờ làm vậy nhé! Điện trong ổ cắm tường mạnh hơn viên pin rất nhiều, đi qua nước có thể gây giật chết người. Mình chỉ thử bằng pin nhỏ khi có người lớn ở cạnh, và khi tay ướt tuyệt đối không đụng vô ổ điện.',
              'Never do that! Wall outlet power is far stronger than a small cell and can fatally shock someone through water. Only test with small batteries while an adult is present, and never touch outlets with wet hands.'),
            explain: q('Câu trả lời tốt nêu đủ ba ý: cấm ngay vì điện tường rất mạnh có thể giật chết người qua nước; chỉ dùng pin nhỏ khi có người lớn; tay ướt không đụng ổ điện.',
              'A strong answer covers all three points: stop them immediately because wall power can kill through water, use only small cells with an adult, and never touch outlets with wet hands.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không cần điện): dán cây thước ngoài vỏ chai cắt miệng, dán băng keo màu ở mức 8 cm làm "mức báo". Mở vòi nhỏ đều, bấm giờ nước lên mỗi 2 cm, đoán mấy giây nữa tới mức báo rồi kiểm lại, và viết 2 câu nói nên đặt mức báo cách miệng chai bao xa để kịp khoá vòi.',
          'At-home task (no electricity): tape a ruler outside a cut-top bottle and mark 8 cm with colored tape as the "alarm level." Run a steady gentle tap, time every 2 cm, predict the seconds left to reach the mark, check it, and write 2 sentences on how far below the rim to place the mark so you can shut the tap in time.'
        )
      },
      review: {
        cards: [
          {
            id: 'p8bn-r1',
            front: q('Vì sao lúc thùng chưa đầy thì còi báo không kêu?', 'Why does the tank alarm stay silent before the tank is full?'),
            back: q('Vì giữa hai đầu dây trần là không khí, cản gần hết dòng điện nên mạch đang hở.', 'Because air between the bare wire tips blocks almost all current, leaving an open circuit.')
          },
          {
            id: 'p8bn-r2',
            front: q('Vì sao nước máy chạm hai đầu dây lại làm kín được mạch?', 'Why does tap water touching both tips close the circuit?'),
            back: q('Vì nước máy có các ion muối khoáng hoà tan nên cho dòng điện nhỏ đi qua.', 'Because tap water contains dissolved mineral ions that allow a tiny current to flow.')
          },
          {
            id: 'p8bn-r3',
            front: q('Mạch điện tử trong hộp chuông có vai trò gì?', 'What does the electronic circuit inside the alarm box do?'),
            back: q('Nó khuếch đại dòng điện rất nhỏ qua nước lên đủ mạnh để làm còi kêu.', 'It boosts the tiny current passing through water until it is strong enough to sound the buzzer.')
          },
          {
            id: 'p8bn-r4',
            front: q('Hai thông số thật của máy dò nước rò ngoài đời là gì?', 'What are two real specs of a commercial water-leak detector?'),
            back: q('Hiệu điện thế giữa hai đầu dò chỉ 5 V và báo chậm nhất trong 0,08 giây.', 'Voltage across the tips is just 5 V, and it alerts within at most 0.08 s.')
          },
          {
            id: 'p8bn-r5',
            front: q('Khi thử mạch báo nước ở nhà cần nhớ nguyên tắc an toàn nào?', 'What safety rule must you follow when testing a water alarm at home?'),
            back: q('Chỉ dùng pin nhỏ 1,5 V hoặc 3 V cùng người lớn, tránh xa ổ điện tường, không nếm nước và xong thì lau khô, tháo pin.', 'Use only 1.5 V or 3 V cells with an adult, stay away from wall outlets, never taste test water, and dry up and remove cells afterward.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
