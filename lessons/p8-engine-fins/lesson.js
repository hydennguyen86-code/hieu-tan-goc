/* Lesson: p8-engine-fins — Máy xe số: sao bên ngoài đúc cả chùm lá nhôm mỏng? /
 * Motorbike engines: why are they covered in thin metal fins?
 * Mở rộng KHTN 8 — Vật lí: Truyền nhiệt & Năng lượng nhiệt (dẫn nhiệt, đối lưu, diện tích tiếp xúc).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - NACA (tiền thân NASA), Biermann & Pinkel 1934 (hdl.handle.net/2060/19930091562) [trích]:
 *   đo nhiệt từ ống kim loại có lá đặt trong luồng gió, thí nghiệm năm 1932 và 1933; dẫn nhiệt qua lá rồi đối lưu vào luồng gió.
 * - NACA, Harper & Brown (ntrs.nasa.gov/citations/19930091223) [trích]:
 *   nguyên tắc máy làm mát bằng gió là thêm nhiều diện tích bằng các lá để giữ nhiệt độ thành máy dưới mức cho phép.
 * - GIẢI MÃ KHOA HỌC, https://www.youtube.com/watch?v=poqPAgLtMSI [đọc trọn lời thoại, tiếng Việt]:
 *   nhiệt ra các cánh kim loại mỏng rồi gió mang đi; chừng bảy phần mười năng lượng xăng của ô tô mất trong động cơ.
 * - Cutaway Mechanics, https://www.youtube.com/watch?v=UPj5AEUR3so [đọc trọn lời thoại, tiếng Anh]:
 *   lá là diện tích thêm; không khí lấy nhiệt chậm; đứng yên trong dòng xe gần như mất gió nên máy nóng lên.
 * - AN TOÀN: NHS (nhs.uk/conditions/burns-and-scalds/) [trích]: làm mát vết bỏng bằng nước mát chảy 20 phút; bỏng lớn đi cấp cứu.
 *   Số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-engine-fins/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, engineFins = D.engineFins,
    heatArrows = D.heatArrows, windCool = D.windCool, airHot = D.airHot;

  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    ENG = '#334155', FIN = '#cbd5e1', HOT = '#fb923c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|J|kJ|cm²|mm|ml|m|phút|giây|lần|lượt|lá|viên|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|J|kJ|cm²|mm|ml|m|min|s|times?|trials?|fins?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 224, 146, '#f8fafc', SLATE, 2, 10) +
    engineFins(126, 92, 48, 86, 7, 26, true) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao máy đúc nhiều lá mỏng?', 'why cast thin metal fins?', BLUE),
    244
  );

  var figFlow = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    windCool(32, 84, 52) +
    engineFins(184, 84, 46, 84, 7, 26, true) +
    heatArrows(184, 84, 44) +
    airHot(276, 84, 56) +
    lab(200, 190, 'dẫn ra lá, gió cuốn đi', 'heat to fins, wind away', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về máy xăng', 'Two real engine facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '~7/10 mất trong máy', '~7/10 lost in engine', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, '1932–1933: Mỹ đo ống lá', '1932–1933: US fin tests', AMBER),
    208
  );

  var figSummary = card(
    windCool(22, 68, 34) + engineFins(104, 68, 30, 56, 5, 16, true) +
    engineFins(262, 68, 30, 56, 5, 16, true) + airHot(318, 68, 38) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(102, 166, 'dẫn nhiệt', 'conducts', BLUE) +
    lab(298, 166, 'đối lưu gió', 'wind cools', AMBER) +
    lab(102, 228, 'mở rộng lá', 'wider fins', GREEN) +
    lab(298, 228, 'tránh bỏng', 'avoid burns', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    engineFins(122, 92, 42, 74, 6, 22, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kẹt xe sao máy nóng hơn?', 'why hotter while idling?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    engineFins(67, 92, 36, 62, 0, 0, false) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    engineFins(179, 92, 36, 62, 6, 16, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(92, 104, 62, 44, '#fed7aa', AMBER, 2, 8) +
    path('M104,92 Q110,78 104,64', HOT, 2.2) +
    path('M122,92 Q128,78 122,64', HOT, 2.2) +
    path('M140,92 Q146,78 140,64', HOT, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which case matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    engineFins(122, 92, 42, 74, 6, 24, true) +
    rect(78, 56, 22, 70, '#92400e', '#78350f', 1.4, 4) +
    rect(144, 56, 22, 70, '#92400e', '#78350f', 1.4, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(76, 62, 92, 6, '#facc15', AMBER, 1.4, 2) +
    rect(76, 78, 92, 6, '#facc15', AMBER, 1.4, 2) +
    rect(76, 94, 92, 6, '#facc15', AMBER, 1.4, 2) +
    rect(76, 110, 92, 6, '#facc15', AMBER, 1.4, 2) +
    rect(101, 56, 42, 70, ENG, INK, 2, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đúc lá bằng nhựa thì sao?', 'what if fins are plastic?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '6 000 J/giây', '6 000 J/s', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '25% + 40% ra', '25% + 40% out', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'trong 1 phút', 'in 1 min', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'mấy kJ thoát qua lá?', 'how many kJ via fins?', RED),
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
      ['A', '900', '8'],
      ['B', '2 400', '3'],
      ['C', '1 800', '7'],
      ['D', '1 500', '6']
    ];
    var s = lab(50, 28, 'Vỏ', 'Case', INK) +
      lab(176, 28, 'Lá (cm²)', 'Fins (cm²)', AMBER) +
      lab(314, 28, 'Khe (mm)', 'Gap (mm)', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-case="' + r[0] + '" data-area="' + r[1].replace(/\s/g, '') + '" data-gap="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'chọn vỏ máy nào hợp?', 'which casing fits best?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(70, 44, 12, 96, '#94a3b8', LINE, 2, 3) +
    engineFins(154, 92, 38, 68, 6, 18, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    engineFins(67, 92, 32, 62, 5, 16, false) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(152, 68, 54, 5, '#64748b', INK, 1.2, 2) +
    rect(152, 82, 54, 5, '#64748b', INK, 1.2, 2) +
    rect(152, 96, 54, 5, '#64748b', INK, 1.2, 2) +
    rect(152, 110, 54, 5, '#64748b', INK, 1.2, 2) +
    rect(163, 61, 32, 62, ENG, INK, 2, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so lá nhôm và thép sao?', 'compare Al vs steel fins?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em đứng gần máy hay ống pô */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    engineFins(122, 96, 44, 72, 6, 22, false) +
    path('M98,48 Q104,36 98,26', HOT, 2.2) +
    path('M122,48 Q128,36 122,26', HOT, 2.2) +
    path('M146,48 Q152,36 146,26', HOT, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altFlow = q('Gió mát mũi tên xanh dương đi vào khối máy xám đậm có lửa cam và chùm lá nhôm xám sáng, mũi tên đỏ dẫn nhiệt ra lá rồi mũi tên cam nhạt bay đi.',
    'Blue cool-wind arrows enter a dark-grey engine with orange flame and light-grey fins; red heat arrows move to fins and pale-orange hot air leaves.');
  var altReal = q('Hai khung số thật: chừng bảy phần mười năng lượng xăng ô tô mất thành nhiệt; năm 1932–1933 kĩ sư Mỹ thổi gió đo ống có lá.',
    'Two real-fact cards: about seven-tenths of car petrol energy becomes heat; in 1932–1933 US engineers wind-tested finned tubes.');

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
    id: 'p8-engine-fins',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Truyền nhiệt: sao vỏ máy xe số không đúc trơn láng mà mọc ra cả chùm lá nhôm mỏng xếp san sát?',
      'A Heat Transfer extension: why is a motorbike engine cast with rows of thin metal fins instead of a smooth shell?'),
    terms: [
      q('nhiệt năng', 'thermal energy'),
      q('nhiệt lượng', 'heat'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('diện tích tiếp xúc', 'contact area'),
      q('chất dẫn nhiệt tốt', 'good conductor'),
      q('chất cách nhiệt', 'insulator'),
      q('năng lượng', 'energy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GIẢI MÃ KHOA HỌC', verified: '2027-01-01',
        title: q('Bên trong máy xe số có gì?', 'What is inside a motorbike engine? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=poqPAgLtMSI' },
      { kind: 'video', lang: 'en', source: 'Cutaway Mechanics', verified: '2027-01-01',
        title: q('Máy xe làm mát bằng gió ra sao? (tiếng Anh)', 'How air-cooled motorcycle engines work'),
        url: 'https://www.youtube.com/watch?v=UPj5AEUR3so' }
    ],
    steps: {
      hook: {
        scenario: q('Cậu Ba tháo yếm chiếc xe số ra rửa. Con ngó vô khối máy nằm giữa hai bánh. Vỏ máy không trơn láng như cái nồi, mà mọc ra cả chùm lá kim loại mỏng, lá này cách lá kia chừng một ngón tay út. Cậu nói: đừng tưởng làm cho đẹp, thiếu mấy lá đó là máy hư.',
          'Uncle Ba takes off the motorbike fairing to wash it. Inside, the engine shell is not smooth like a pot—it sprouts rows of thin metal fins spaced a little finger apart. He says: they are not for looks; without them, the engine fails.'),
        prompt: q('Chùm lá kim loại mỏng đúc san sát bên ngoài vỏ máy xe số có công dụng chính là gì?',
          'What is the main purpose of those thin metal fins cast along the outside of the motorbike engine?'),
        figure: { svg: figHook, alt: q('Khối máy xe số xám đậm có đốm lửa cam ở giữa và chùm lá nhôm mỏng xám sáng chìa ra hai bên cạnh dấu hỏi.', 'Dark-grey motorbike engine with orange flame inside and light-grey metal fins on both sides beside a question mark.') },
        options: [
          { text: q('Làm vỏ máy dày cứng hơn để chịu va đập mạnh khi xe chạy qua đường xóc nhiều ổ gà', 'To stiffen the engine shell so it resists hard bumps when riding over potholes') },
          { text: q('Tăng diện tích chạm không khí để nhiệt từ máy dẫn ra ngoài và thoát đi nhanh hơn', 'To widen contact area with air so heat conducts out and escapes much faster') },
          { text: q('Giữ bớt hơi nóng lại bên trong vỏ máy để xăng luôn cháy đều trong những ngày lạnh', 'To trap warmth inside the engine shell so fuel keeps burning evenly on cool days') }
        ],
        answer: 1,
        reveal: q('Xăng cháy toả ra rất nhiều nhiệt. Nhôm dẫn nhiệt từ thành máy ra các lá mỏng; chùm lá mở rộng diện tích chạm không khí để đối lưu cuốn nhiệt đi nhanh hơn.',
          'Burning fuel releases huge heat. Aluminium conducts heat out along the thin fins, multiplying the area touching air so convection carries heat away faster.')
      },
      explore: {
        intro: q('Xe mẫu giả sử ở trò 1: chạy 30 phút thì vỏ máy 100 °C. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample bike in game 1: after a 30 min ride, casing is 100 °C. Guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-engine-fins/lab',
        tasks: [
          { id: 'p8tn-t1', auto: true, text: q('Mở Nóng hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter or cooler? Get 4 cases right on the first guess.') },
          { id: 'p8tn-t2', auto: true, text: q('Mở Thứ nào lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one does this? Get 4 cases right on the first guess.') },
          { id: 'p8tn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm máy mát hơn, nóng hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave the engine cooler, hotter, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai bước đưa nhiệt ra khỏi máy xe số', 'Two steps moving heat out of the engine'),
            items: [
              { svg: figFlow, alt: altFlow,
                text: q('Xăng cháy toả **nhiệt lượng** lớn; nhôm là **chất dẫn nhiệt tốt** nên đưa nhiệt ra lá.', 'Burning fuel gives large **heat**; aluminium is a **good conductor** sending heat to fins.') },
              { svg: figFlow, alt: altFlow,
                text: q('Không khí chạm lá nóng lên rồi bị gió cuốn đi, khí mát tràn vô: đó là **đối lưu**.', 'Air touching fins warms up and wind sweeps it away as cool air moves in (**convection**).') },
              { svg: figFlow, alt: altFlow,
                text: q('Không khí lấy nhiệt chậm nên chùm lá tăng **diện tích tiếp xúc** để thoát **nhiệt năng** nhanh.', 'Air takes heat slowly, so fins widen **contact area** to release **thermal energy** faster.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lá nhôm tự nó lạnh nên làm mát máy? Không: lá cũng nóng, nó chỉ dẫn nhiệt ra cho không khí lấy đi.', 'Are metal fins cold by themselves? No: fins get hot too; they conduct heat out for air to take away.') },
          {
            type: 'check',
            question: mc('p8tn-c1', 'explain',
              q('Giả sử xe chạy bon bon đường trường một tiếng thì máy vẫn ổn, còn kẹt cứng nổ máy tại chỗ 20 phút thì máy nóng hơn hẳn dù xăng cháy ít hơn. Vì sao?',
                'Suppose a bike runs smoothly on an open road for an hour, yet idling stuck in traffic for 20 min makes it much hotter despite burning less fuel. Why?'),
              [
                [q('Vì khi xe đứng yên tại chỗ thì động cơ phải đốt nhiều xăng hơn hẳn lúc chạy ngoài đường trường', 'Because idling in place forces the engine to burn far more fuel than cruising on an open road'),
                  q('Con đọc lại đề: lúc đứng yên thì xăng cháy nhiều hơn hay ít hơn?', 'Read the question again: does the idling engine burn more fuel or less?')],
                [q('Vì xe đứng yên không có gió lùa, khí nóng quẩn lại giữa các lá nên lấy nhiệt đi rất chậm', 'Because idling has no airflow, so hot air lingers between fins and carries heat away slowly'),
                  q('Thiếu luồng gió lùa qua khe lá, khí nóng quẩn tại chỗ nên đối lưu chậm lại và máy nóng lên.', 'With no wind sweeping the fin gaps, hot air lingers and convection slows down, heating the engine.'), true],
                [q('Vì mặt đường nhựa lúc kẹt xe quá nóng nên truyền ngược một lượng nhiệt lớn lên thẳng khối máy', 'Because hot asphalt during traffic jams conducts a huge amount of heat straight up into the engine'),
                  q('Khối máy nóng hơn mặt đường nhiều hay mặt đường nóng hơn máy? Nhiệt truyền từ đâu sang đâu?', 'Is the engine hotter than the road or cooler? Which way does heat flow between them?')],
                [q('Vì khi bánh xe ngừng quay thì hợp kim nhôm của chùm lá tạm thời dẫn nhiệt kém hơn lúc chạy', 'Because when the wheels stop turning, the aluminium fins temporarily conduct heat much more poorly'),
                  q('Tính dẫn nhiệt của nhôm có thay đổi chỉ vì xe đứng yên hay đang chạy không?', 'Does aluminium change how well it conducts heat just because the bike stops moving?')]
              ],
              q('Khi đứng yên không có gió lùa qua khe lá, không khí nóng quẩn lại nên đối lưu lấy nhiệt rất chậm, khiến máy nóng lên rõ rệt.',
                'While idling, there is no airflow through the fin gaps, so hot air lingers, convection slows down, and the engine gets much hotter.'),
              { svg: figC1, alt: q('Khối máy xám đậm có đốm lửa cam ở giữa và chùm lá nhôm hai bên, cạnh dấu hỏi.', 'Dark-grey engine with an orange flame inside and metal fins on both sides, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai sự thật từ nghiên cứu máy xăng', 'Two real facts from engine research'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Với ô tô chạy xăng, chừng bảy phần mười **năng lượng** xăng mất trong máy, phần lớn thành nhiệt.', 'In petrol cars, about seven-tenths of fuel **energy** is lost in the engine, mostly as heat.') },
              { svg: figRealNum, alt: altReal,
                text: q('Năm 1932–1933, kĩ sư máy bay ở Mỹ thổi gió vô ống có lá để đo cỡ lá làm mát tốt nhất.', 'In 1932–1933, US aircraft engineers blew air over finned tubes to find the best cooling fins.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lá nhôm đúc cho cứng hay cho đẹp? Không: việc chính của chùm lá là thêm diện tích chạm không khí.', 'Are engine fins cast for strength or looks? No: their main job is adding surface area touching air.') },
          {
            type: 'check',
            question: mc('p8tn-c2', 'real-world',
              q('Giả sử kĩ sư muốn biết có đúng chùm lá giúp máy mát hơn không. Cách kiểm chứng nào chắc nhất?',
                'Suppose an engineer wants to test whether fins truly keep an engine cooler. Which test is clearest?'),
              [
                [q('Hai khối nhôm cùng khối lượng, một trơn một có lá, đun điện tới 90 °C, cùng quạt, đo sau 10 phút, 5 lần', 'Two equal aluminium blocks, one smooth, one finned; heat to 90 °C, same fan, read at 10 min, 5 times'),
                  q('Giữ cùng vật liệu, khối lượng, nhiệt độ đầu và quạt gió, chỉ khác có lá hay trơn trong 5 lần đo là chuẩn nhất.', 'Matching metal, mass, 90 °C start, and fan across 5 trials isolates the effect of fins cleanly.'), true],
                [q('Lấy chiếc xe phân khối lớn có lá đem so với chiếc xe nhỏ vỏ trơn, cho nổ máy cùng lúc ngoài sân rồi đo', 'Compare a large motorbike engine with fins against a small smooth-cased engine running outside'),
                  q('Hai xe khác kích cỡ và lượng xăng đốt thì sao biết bên nào mát hơn là nhờ chùm lá?', 'Two engines differ in size and fuel burn—how would you know fins caused the temperature gap?')],
                [q('Chỉ lấy một khối nhôm có lá đun điện tới 90 °C rồi thổi quạt đo nhiệt độ sau 10 phút đủ 5 lần', 'Heat only one finned aluminium block to 90 °C under a fan and measure its temperature at 10 min, 5 times'),
                  q('Đo được một con số rồi thì con so nó với số nào?', 'Once you have one number, what would you compare it with?')],
                [q('Đi hỏi năm bác thợ sửa xe lâu năm xem theo kinh nghiệm họ có tin vỏ máy có lá mát hơn không', 'Ask five veteran mechanics whether their experience makes them believe finned shells stay cooler'),
                  q('Nghe kể lại thì có số đo nào để so không?', 'Does hearing opinions give you any measurements to compare?')]
              ],
              q('Kĩ sư so hai khối nhôm cùng khối lượng (một trơn, một có lá), cùng đun điện tới 90 °C, đặt cùng quạt gió, đo nhiệt độ sau 10 phút và lặp 5 lần.',
                'Compare two equal-mass aluminium blocks (smooth vs finned), both heated to 90 °C under the same fan, measured after 10 min across 5 trials.'),
              { svg: figC2, alt: q('Hai khung so sánh: bên trái khối nhôm trơn không lá, bên phải khối nhôm có chùm lá mỏng cạnh dấu hỏi.', 'Two comparison frames: smooth metal block on left, finned metal block on right beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không đụng máy hay ống pô xe vừa chạy. Bị bỏng: xả nước mát 20 phút, gọi người lớn; bỏng lớn: gọi 115 hoặc 113.',
            'Never touch a hot engine or exhaust pipe. Burns: run cool water for 20 min, call an adult; major burns: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: nhôm dẫn nhiệt tốt ra lá, tăng diện tích tiếp xúc, gió đối lưu cuốn nhiệt đi; tránh đụng máy nóng gây bỏng.', 'Summary: aluminium conducts heat to fins, widening contact area so wind convection carries heat away; avoid hot metal.') },
        keyPoints: [
          { svg: figFlow, alt: altFlow, text: q('Nhôm dẫn nhiệt tốt từ thành máy ra các lá mỏng.', 'Aluminium conducts heat well from casing to fins.') },
          { svg: figFlow, alt: altFlow, text: q('Chùm lá mở rộng diện tích tiếp xúc với không khí.', 'Fins widen the surface area touching the air.') },
          { svg: figFlow, alt: altFlow, text: q('Gió lùa qua khe cuốn khí nóng đi nhờ đối lưu.', 'Wind sweeps hot air out by convection.') },
          { svg: figRealNum, alt: altReal, text: q('Chừng bảy phần mười năng lượng xăng ô tô thành nhiệt.', 'About seven-tenths of car petrol energy turns to heat.') },
          { svg: figA3, alt: q('Không đụng máy hay ống pô xe vừa chạy để tránh bị bỏng.', 'Never touch a hot engine or exhaust pipe to avoid burns.'), text: q('Không đụng máy hay ống pô xe vừa chạy kẻo bị bỏng.', 'Never touch a hot engine or exhaust pipe to avoid burns.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối bài Truyền nhiệt: dẫn nhiệt qua kim loại và đối lưu trong không khí.', 'Links to Heat Transfer: conduction through metal and convection in air.') },
          { lesson: 'p8-thermal-energy', note: q('Nối bài Năng lượng nhiệt: nhiệt năng và nhiệt lượng toả ra khi đốt nhiên liệu.', 'Links to Thermal Energy: thermal energy and heat released by burning fuel.') }
        ]
      },
      practice: {
        questions: [
          mc('p8tn-p1', 'connect',
            q('Nối bài Truyền nhiệt: tăng diện tích chạm không khí giúp vật nguội nhanh hơn. Chuyện nào trong đời sống cũng giống vậy?',
              'Link to Heat Transfer: widening contact area with air helps hot things cool faster. Which everyday case matches this?'),
            [
              [q('Cháo nóng múc trải mỏng ra cái dĩa rộng thì mau nguội hơn hẳn để nguyên trong tô sâu', 'Hot porridge spread thinly on a wide plate cools much faster than staying in a deep bowl'),
                q('Trải mỏng cháo ra dĩa rộng làm tăng diện tích tiếp xúc không khí nên nhiệt thoát đi nhanh hơn.', 'Spreading porridge across a wide plate increases air contact area so heat escapes faster.'), true],
              [q('Đêm trời trở lạnh, đắp thêm chiếc mền bông dày lên người thì nằm một lúc thấy ấm hẳn', 'On a cold night, pulling a thick cotton blanket over yourself soon keeps you much warmer'),
                q('Đắp mền thì mình nguội mau hơn hay giữ ấm lâu hơn?', 'Does a blanket cool you faster or keep you warm longer?')],
              [q('Nồi canh vừa nấu xong đem đậy kín nắp lại thì giữ được độ nóng lâu hơn hẳn lúc mở vung', 'Covering a freshly cooked pot of soup tightly with a lid keeps it hot much longer'),
                q('Đề tìm chuyện làm vật nguội mau. Đậy nắp thì canh nguội mau hay lâu?', 'We want something that cools faster. Does a lid make soup cool faster or slower?')],
              [q('Dùng cây muỗng gỗ cán dài khuấy nồi canh đang sôi thì bàn tay cầm không bị bỏng rát', 'Stirring a boiling pot of soup with a long wooden spoon keeps your hand from feeling hot'),
                q('Cây muỗng này nói về thứ dẫn nhiệt, hay về chỗ chạm không khí rộng hay hẹp?', 'Is this spoon about what carries heat, or about how much surface touches the air?')]
            ],
            q('Múc cháo trải mỏng ra dĩa rộng làm tăng diện tích tiếp xúc với không khí, giúp nhiệt thoát nhanh hơn, giống nguyên tắc chùm lá nhôm.',
              'Spreading hot porridge onto a wide plate increases its contact area with air so heat escapes faster, just like engine fins.'),
            { svg: figP1, alt: q('Một khối cam nhạt có ba đường hơi nóng bay lên, cạnh khung dấu hỏi.', 'A pale-orange block with three heat waves rising, beside a question mark.') }),
          mc('p8tn-p2', 'find-error',
            q('Bạn Khoa nói: “Bùn bám đầy giữa mấy lá nhôm thì cứ để nguyên, nó che bớt nóng cho máy.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Leave thick mud packed between the metal fins—it shields the engine from heat.” Where is Khoa wrong?'),
            [
              [q('Nhầm vì bùn chỉ làm xe nặng thêm, máy phải ráng sức hơn một chút, chứ chuyện nóng hay mát thì không đổi gì', 'Wrong because mud only makes the bike heavier to push, and changes nothing about heat'),
                q('Bùn nằm ngay giữa mấy lá nhôm. Chỗ đó bình thường là chỗ của thứ gì đi qua?', 'The mud sits right between the fins. What normally passes through there?')],
              [q('Nhầm vì bùn bám bên ngoài sẽ làm tăng diện tích chạm gió giúp máy xe mát lạnh quá mức', 'Wrong because caked mud widens the wind surface area and overcools the motorbike engine'),
                q('Bùn lấp đầy khe rồi thì chỗ chạm không khí rộng thêm hay hẹp bớt?', 'Once mud fills the gaps, is there more surface touching the air or less?')],
              [q('Nhầm vì bùn khô dẫn nhiệt kém lại lấp kín khe, gió không chạm được lá nên nhiệt bị giữ lại', 'Wrong: dry mud conducts heat poorly and plugs gaps so wind misses the fins, trapping heat'),
                q('Bùn khô dẫn nhiệt kém và bịt kín khe lá khiến gió không lấy nhiệt được, làm máy nóng hơn.', 'Dry mud insulates and clogs fin gaps so airflow cannot cool the fins, making the engine hotter.'), true],
              [q('Nhầm vì bùn ăn mòn nhôm rất mau, để một bữa là mấy lá mỏng dần rồi rụng hết', 'Wrong because mud eats into aluminium so fast that all the fins wear thin and fall off in a day'),
                q('Xe đi ruộng dính bùn hoài mà lá nhôm còn nguyên. Vậy chuyện đáng lo là gì?', 'Farm bikes get muddy all the time and still have their fins. So what is the real worry?')]
            ],
            q('Bùn khô dẫn nhiệt kém lại bít kín khe giữa các lá nhôm, khiến gió không chạm được vô mặt lá; nhiệt bị giữ lại trong máy làm máy nóng quá mức.',
              'Dry mud conducts heat poorly and plugs the fin gaps so wind cannot reach the metal, trapping heat inside and overheating the engine.'),
            { svg: figP2, alt: q('Khối máy xám đậm có hai mảng bùn nâu bám ở hai bên, cạnh dấu hỏi.', 'Dark-grey engine with brown mud stuck on both sides, beside a question mark.') }),
          mc('p8tn-p3', 'what-if',
            q('Giả sử một xưởng đúc chùm lá y hệt hình dáng ấy nhưng bằng nhựa cho nhẹ. Chuyện gì dễ xảy ra khi máy chạy?',
              'Suppose a workshop casts identical fins out of plastic to save weight. What is likely to happen when the engine runs?'),
            [
              [q('Nhựa nhẹ hơn nhôm nên gió thổi qua khe mạnh gấp đôi, làm máy xe mát hơn hẳn vỏ nhôm', 'Plastic is lighter than aluminium, so airflow doubles and cools the engine far better'),
                q('Nhiệt phải đi qua thứ gì mới ra tới chỗ có gió?', 'What must the heat travel through to reach the wind?')],
              [q('Máy giữ nguyên nhiệt độ như dùng lá nhôm vì miễn có hình dạng chùm lá là thoát nhiệt như nhau', 'Engine temperature stays the same because fin shape alone decides cooling regardless of material'),
                q('Muỗng nhựa với muỗng kim loại cùng ngâm nước ấm, cán cây nào ấm lên trước?', 'Put a plastic spoon and a metal spoon in warm water: which handle warms up first?')],
              [q('Nhựa hút sạch hơi nóng vào trong lõi nhựa rồi giữ nguội hoàn toàn bên ngoài vỏ máy xe', 'Plastic absorbs all heat inside its core and keeps the outer engine casing completely cool'),
                q('Nhiệt vô trong nhựa rồi thì đi đâu tiếp? Xăng vẫn cháy hoài mà?', 'Once heat is in the plastic, where does it go next? The fuel keeps burning?')],
              [q('Nhựa dẫn nhiệt kém nên nhiệt không ra tới mặt lá, máy nóng lên quá mức, nhựa còn dễ mềm ra', 'Plastic conducts heat poorly, so heat fails to reach fin faces, overheating the engine and softening plastic'),
                q('Nhựa là chất cách nhiệt nên nhiệt không truyền ra mặt lá được, máy nóng lên và nhựa dễ bị mềm.', 'Plastic is an insulator, so heat stays trapped, the engine overheats, and the plastic fins can soften.'), true]
            ],
            q('Nhựa dẫn nhiệt rất kém (chất cách nhiệt) nên nhiệt không truyền ra mặt lá để gió lấy đi; máy nhanh nóng quá mức và lá nhựa còn có thể bị mềm.',
              'Plastic conducts heat poorly (an insulator), so heat barely reaches the fin surfaces; the engine overheats and the plastic fins can soften.'),
            { svg: figP3, alt: q('Khối máy xám đậm có chùm lá màu vàng bằng nhựa ở hai bên, cạnh khung dấu hỏi.', 'Dark-grey engine with yellow plastic fins on both sides, beside a question mark.') }),
          {
            id: 'p8tn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi giây xăng cháy trong máy toả ra 6 000 J: 25% đẩy xe chạy, 40% theo khí thải, phần còn lại thoát qua chùm lá. Trong 1 phút có mấy kJ thoát qua lá? (1 kJ = 1 000 J)',
              'Suppose burning fuel releases 6 000 J/s: 25% drives the bike, 40% leaves in exhaust, the rest exits via fins. How many kJ exit via fins in 1 min? (1 kJ = 1 000 J)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 6 000 J mỗi giây; 25% chạy và 40% khí thải; thời gian 1 phút; cùng ô dấu hỏi số kJ.', 'Three data tiles: 6 000 J/s; 25% drive and 40% exhaust; time 1 min; plus question mark for kJ.') },
            answer: 126, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 126000, feedback: q('Con coi lại đơn vị: đề hỏi J hay kJ?', 'Check the unit: is the question asking for J or kJ?') },
              { value: 2.1, feedback: q('Con số này là của bao lâu? Đề hỏi trong bao lâu?', 'How long a time does this number cover? How long does the question ask about?') },
              { value: 360, feedback: q('Có phải hết nhiệt của xăng đều đi qua chùm lá không?', 'Does all the heat from the fuel go through the fins?') }
            ],
            wrongFeedback: q('Con tìm coi còn mấy phần trăm đi qua chùm lá trước. Rồi mỗi giây là mấy J, một phút là mấy J?', 'First find what percent goes through the fins. Then how many J each second, and each minute?'),
            hint: q('Hết thảy là 100%. Hai phần kia lấy đi mấy rồi? Nhớ coi đơn vị thời gian và kJ?', 'The whole is 100%. How much do the other two parts take? Watch the time and the kJ?'),
            explain: q('Phần qua lá là 100% − 25% − 40% = 35%. Mỗi giây có 6 000 × 35 : 100 = 2 100 J. Trong 1 phút (60 giây): 2 100 × 60 = 126 000 J = 126 kJ.',
              'Fin share: 100% − 25% − 40% = 35%. Per second: 6 000 × 35 / 100 = 2 100 J. In 1 min (60 s): 2 100 × 60 = 126 000 J = 126 kJ.')
          },
          {
            id: 'p8tn-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng nhiệt đi từ bên trong máy xe số ra không khí theo đúng thứ tự xảy ra.',
              'Put these 5 stages of heat leaving a motorbike engine into the air in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Xăng cháy trong máy', 'Fuel burns inside the engine') },
              { text: q('Nhiệt đi qua thành máy', 'Heat moves through the engine wall') },
              { text: q('Lá nhôm nóng lên', 'Metal fins warm up') },
              { text: q('Không khí chạm lá nóng lên', 'Air touching the fins warms up') },
              { text: q('Gió cuốn khí nóng đi', 'Wind sweeps the hot air away') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Chặng đầu tiên là nơi tạo ra nhiệt bên trong máy trước khi nhiệt đi ra tới vỏ kim loại?', 'Start where heat is first created inside before it travels out through metal?'),
            explain: q('Xăng cháy trong máy, nhiệt đi qua thành máy, lá nhôm nóng lên, không khí chạm lá nóng lên rồi gió cuốn khí nóng đi.',
              'Fuel burns inside, heat crosses the wall, metal fins warm up, air touching the fins warms up, and wind sweeps the hot air away.')
          },
          mc('p8tn-p6', 'real-world',
            q('Bảng bốn vỏ máy giả sử (lá 900 tới 2 400 cm², khe 3 tới 8 mm): xe chạy đường ruộng cần lá ít nhất 1 600 cm² và khe ít nhất 5 mm để khỏi kẹt bùn. Chọn vỏ nào?',
              'Four supposed casings (fins 900 to 2 400 cm², gap 3 to 8 mm): farm roads need at least 1 600 cm² fins and at least 5 mm gap against mud. Which casing?'),
            [
              [q('Vỏ A, vì khe 8 mm là rộng nhất bảng nên bùn không kẹt', 'Case A, because its 8 mm gap is widest so mud will not clog'),
                q('Vỏ A khó kẹt bùn thật. Còn 900 cm² lá thì đã tới mức cần chưa?', 'Case A does resist mud. But does 900 cm² of fins reach what is needed?')],
              [q('Vỏ B, vì lá 2 400 cm² là diện tích rộng nhất cả bảng', 'Case B, because 2 400 cm² is the largest fin area listed'),
                q('Vỏ B nhiều lá thật. Còn khe 3 mm thì đã đủ rộng như đề cần chưa?', 'Case B does have lots of fins. But is a 3 mm gap as wide as needed?')],
              [q('Vỏ C, vì lá 1 800 cm² và khe 7 mm đều đạt cả hai chuẩn', 'Case C, because 1 800 cm² fins and 7 mm gap meet both rules'),
                q('Đúng rồi: 1 800 cm² là hơn mức 1 600 cm², còn khe 7 mm là hơn mức 5 mm.', 'Right: 1 800 cm² is above the 1 600 cm² needed, and a 7 mm gap is above the 5 mm needed.'), true],
              [q('Vỏ D, vì khe 6 mm đạt chuẩn và lá 1 500 cm² khá lớn', 'Case D, because its 6 mm gap passes and 1 500 cm² is close'),
                q('Khe 6 mm thì được. Con so 1 500 cm² lá với mức đề ra xem?', 'The 6 mm gap is fine. Compare 1 500 cm² of fins with what is needed?')]
            ],
            q('Vỏ A chỉ có 900 cm² lá, vỏ D chỉ có 1 500 cm², đều chưa tới 1 600 cm². Vỏ B khe 3 mm, hẹp hơn 5 mm. Chỉ vỏ C đạt cả hai.', 'Case A has only 900 cm² of fins and case D only 1 500 cm², both below 1 600 cm². Case B has a 3 mm gap, narrower than 5 mm. Only case C meets both.'),
            { svg: figP6, alt: q('Bảng bốn vỏ máy giả sử A, B, C, D với hai cột tổng diện tích lá (cm²) và khe hở giữa hai lá (mm).', 'Table of four supposed casings A, B, C, D listing total fin area (cm²) and gap between fins (mm).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của thợ máy và kĩ sư, cùng một tình huống an toàn ở nhà.',
          'Two supposed mechanic and engineering cases, plus one real safety moment at home.'),
        questions: [
          mc('p8tn-a1', 'real-world',
            q('Giả sử hai xe y hệt, cùng đường và người lái; từ hôm một chiếc gắn thêm tấm nhựa lớn che phía trước máy thì chiếc ấy nóng hoài. Nghi gì và kiểm sao?',
              'Suppose two identical bikes share route and rider; after one adds a big plastic mud shield in front of the engine, it keeps overheating. Suspect what and test how?'),
            [
              [q('Nghi xe đó đổ trúng xăng kém; thợ xả hết xăng cũ, đổ xăng mới rồi chạy lại đúng đường, đo nhiệt 3 lần', 'Suspect poor fuel in that bike; drain it, fill up with new fuel, ride the same route, measure 3 times'),
                q('Trước đó xe vẫn mát. Bữa bắt đầu nóng thì có thứ gì mới?', 'The bike was fine before. What was new on the day it began to overheat?')],
              [q('Nghi tấm nhựa chắn mất gió; thợ tháo tấm nhựa, giữ nguyên hết, chạy lại đúng đường đo nhiệt 3 lần', 'Suspect wind block; mechanic removes shield, keeps route and rider same, measures casing 3 times'),
                q('Tháo tấm nhựa, giữ nguyên xe, đường và người lái rồi đo nhiệt vỏ máy 3 lần kiểm tra đúng nguyên nhân.', 'Removing the shield while keeping route and rider identical and measuring 3 times verifies the cause.'), true],
              [q('Nghi bánh xe mềm quá nên máy phải ráng sức; thợ bơm căng cả hai bánh rồi chạy lại đúng đường, đo 3 lần', 'Suspect soft tyres make the engine work harder; pump up both tyres, ride the same route, measure 3 times'),
                q('Bánh xe có đổi gì vô đúng bữa xe bắt đầu nóng không?', 'Did anything about the tyres change on the day the trouble began?')],
              [q('Nghi người lái chiếc đó chạy ẩu hơn; cho hai người đổi xe với nhau rồi chạy lại đúng đường, đo 3 lần', 'Suspect that rider drives harder; let the two riders swap bikes, ride the same route, measure 3 times'),
                q('Đề nói người lái thế nào? Còn thứ gì khác nhau giữa hai xe?', 'What does the question say about the rider? What else differs between the bikes?')]
            ],
            q('Nghi tấm nhựa lớn chắn mất luồng gió lùa vô chùm lá. Thợ tháo tấm nhựa, giữ nguyên mọi thứ khác, chạy lại đúng đoạn đường và đo nhiệt độ vỏ máy 3 lần.',
              'Suspect the plastic shield blocks airflow to the fins. A mechanic removes it, keeps everything else unchanged, rides the exact route, and measures casing temperature 3 times.'),
            { svg: figA1, alt: q('Tấm nhựa xám dựng phía trước khối máy có chùm lá nhôm, cạnh dấu hỏi.', 'A grey plastic sheet standing in front of a finned engine, beside a question mark.') }),
          mc('p8tn-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết lá bằng nhôm hay lá bằng thép làm mát tốt hơn. So sao cho công bằng?',
              'Suppose an engineer wants to know whether aluminium fins or steel fins cool better. How compare them fairly?'),
            [
              [q('Đúc khối nhôm 10 lá lớn so với khối thép 4 lá nhỏ, cùng đặt trước quạt rồi đo sau 10 phút', 'Cast an aluminium block with 10 large fins against a steel block with 4 small fins under a fan for 10 min'),
                q('Hai khối này khác nhau mấy thứ? Vậy khác biệt là do thứ nào?', 'How many things differ between these blocks? So which one caused the difference?')],
              [q('Đun khối nhôm tới 90 °C đặt trước quạt mạnh, còn khối thép đun 70 °C để ở góc phòng lặng gió', 'Heat the aluminium block to 90 °C before a strong fan, and heat the steel block to 70 °C in still air'),
                q('Một bên nóng hơn lại có quạt. Vậy so còn công bằng không?', 'One side starts hotter and has a fan. Is that still fair?')],
              [q('Chỉ đun khối lá nhôm tới 90 °C đặt trước quạt đo nhiệt độ sau 10 phút đủ 5 lần rồi kết luận', 'Heat only the aluminium finned block to 90 °C under a fan and measure at 10 min across 5 trials'),
                q('Chỉ có một loại thì con lấy gì để so?', 'With only one kind, what would you compare it with?')],
              [q('Hai khối cùng hình, số lá, cỡ lá, cùng đun tới 90 °C, cùng quạt, đo sau 10 phút, mỗi loại 5 lần', 'Two blocks with same shape, fin count, and size, heated to 90 °C, same fan, measured at 10 min, 5 each'),
                q('Giữ y hệt hình dáng, số lá, cỡ lá, nhiệt độ 90 °C và quạt gió trong 5 lần đo mỗi loại mới công bằng.', 'Matching shape, fin count, fin size, 90 °C start, and fan across 5 trials each compares materials fairly.'), true]
            ],
            q('Kĩ sư dùng hai khối cùng hình, cùng số lá và cỡ lá (một nhôm, một thép), cùng đun tới 90 °C, cùng quạt gió, đo sau 10 phút, lặp 5 lần mỗi loại.',
              'Use two blocks identical in shape, fin count, and fin size (aluminium vs steel), both heated to 90 °C under the same fan, measured after 10 min for 5 trials each.'),
            { svg: figA2, alt: q('Hai khung so sánh: bên trái khối lá nhôm xám sáng, bên phải khối lá thép xám đậm cùng hình dáng cạnh dấu hỏi.', 'Two comparison frames: light-grey aluminium finned block on left, dark-grey steel finned block of same shape on right beside a question mark.') }),
          {
            id: 'p8tn-a3', type: 'open', kind: 'explain',
            prompt: q('Xe người lớn vừa chạy về dựng ngoài sân, em nhỏ thấy chùm lá nhôm ngộ quá tính đưa tay sờ thử. Con nói gì và làm gì?',
              'An adult just parked a motorbike in the yard, and a young sibling reaches out to touch the odd metal fins. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khối máy xe xám đậm có chùm lá nhôm và các đường hơi nóng cam nhạt bốc lên cạnh khung dấu hỏi trung tính.', 'Dark-grey engine with metal fins and pale-orange heat waves rising beside a neutral question mark.') },
            points: [
              q('Giữ tay em lại ngay, không cho chạm vô khối máy hay ống pô.', 'Stop their hand right away—keep it off the engine and exhaust.'),
              q('Giải thích máy và ống pô còn rất nóng lâu sau khi tắt, dễ bỏng.', 'Explain the engine and exhaust stay very hot after stopping and can burn.'),
              q('Dắt em ra chỗ xa, nhờ người lớn dựng xe chỗ khuất an toàn.', 'Lead them away and ask an adult to park the bike out of reach.')
            ],
            model: q('Khoan em ơi, đừng sờ vô đó! Xe mới chạy về nên cả chùm lá máy lẫn ống pô còn nóng lắm, tắt máy rồi vẫn còn nóng lâu, đụng vô là bị bỏng liền đó. Mình đứng xa ra đây rồi nhờ người lớn dắt xe vô chỗ khuất nha.',
              'Wait—do not touch that! The motorbike just got back, so both the engine fins and exhaust pipe stay scorching hot even after switching off and will burn you. Come stand back with me while I ask an adult to park it safely out of reach.'),
            explain: q('Câu trả lời tốt giữ tay em lại ngay, giải thích máy và ống pô còn nóng lâu dễ gây bỏng, rồi dắt em ra xa và nhờ người lớn dựng xe chỗ khuất.',
              'A strong answer stops the child immediately, explains the engine and exhaust stay hot enough to burn, leads them away, and asks an adult to park safely.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn với người lớn, không dùng nước sôi, không đụng xe): lấy hai cái ly giống nhau, mỗi ly rót 200 ml nước ấm vừa tay; đo nhiệt độ; một ly đặt trước quạt cách 1 m (người lớn bật quạt), một ly đặt chỗ lặng gió; sau 10 phút đo lại; làm 2 lượt; kẻ bảng; viết 2 câu: ly nào nguội nhiều hơn, và cái quạt giống thứ gì khi xe đang chạy. Làm xong lau khô bàn.',
          'At-home task (at a table with an adult, no boiling water, never touch a motorbike): fill two identical cups with 200 ml warm water each; measure temperature; place one cup 1 m before a fan (adult turns it on) and one in still air; measure again after 10 min; do 2 trials; make a table; write 2 sentences on which cup cooled more and what the fan matches when riding. Wipe the table dry after.')
      },
      review: {
        cards: [
          { id: 'p8tn-r1', front: q('Vì sao vỏ máy xe số được đúc thành cả chùm lá nhôm mỏng thay vì vỏ trơn?', 'Why is a motorbike engine cast with thin metal fins instead of a smooth shell?'),
            back: q('Nhôm dẫn nhiệt tốt từ trong máy ra ngoài, còn chùm lá mở rộng diện tích tiếp xúc không khí để nhiệt thoát nhanh hơn.', 'Aluminium conducts heat outward well, and the fins widen air contact area so heat escapes faster.') },
          { id: 'p8tn-r2', front: q('Hai hình thức truyền nhiệt chính giúp làm mát máy xe số là gì?', 'What are the two main heat-transfer processes cooling an air-cooled engine?'),
            back: q('Dẫn nhiệt đưa nhiệt từ thành máy ra khắp các lá nhôm, rồi đối lưu nhờ luồng gió cuốn khí nóng đi và đem khí mát tới.', 'Conduction moves heat from the wall to the fins, and convection via airflow sweeps hot air away and brings cool air in.') },
          { id: 'p8tn-r3', front: q('Lá nhôm tự nó lạnh hay nóng khi máy xe đang chạy?', 'Are the metal fins themselves cold or hot while the engine runs?'),
            back: q('Lá nhôm cũng rất nóng; nó không tự tạo ra lạnh mà chỉ dẫn nhiệt từ máy ra ngoài cho không khí lấy đi.', 'The fins get very hot too; they are not cold themselves—they conduct heat out for the air to carry away.') },
          { id: 'p8tn-r4', front: q('Vì sao không khí cần chạm vào diện tích thật rộng quanh máy xe?', 'Why does the air need such a wide contact surface around the engine?'),
            back: q('Vì không khí lấy nhiệt khá chậm nên cần chùm lá mở rộng diện tích tiếp xúc để mỗi giây nhiệt thoát ra nhiều hơn.', 'Because air carries heat away slowly, so fins widen contact area to let more heat escape each second.') },
          { id: 'p8tn-r5', front: q('Cần nhớ quy tắc an toàn nào trước máy và ống pô xe vừa chạy?', 'What safety rule applies to a motorbike engine and exhaust pipe after a ride?'),
            back: q('Không đụng máy hay ống pô xe vừa chạy. Bị bỏng: xả nước mát 20 phút, gọi người lớn; bỏng lớn: gọi 115 hoặc 113.', 'Never touch a hot engine or exhaust pipe. Burns: run cool water for 20 min, call an adult; major burns: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
