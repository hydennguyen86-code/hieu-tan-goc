/* Lesson: p8-mud-sled — Ván lướt bùn: chân lún tới gối, sao quỳ lên ván lại lướt băng băng? /
 * The mud sled: legs sink to the knee, so how does a plank glide?
 * Mở rộng KHTN 8 — Vật lí: Áp suất, Khối lượng riêng.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Tuổi Trẻ (tuoitre.vn/truot-van-san-bat-ca-20200912103748522.htm) [trích]:
 *   bãi Mỏ Ó, bùn lún gần tới gối; một gối tì lên mong, một chân đạp; mỗi cú đạp lao tới khoảng 3 m.
 * - VTV (vtv.vn/doi-song/vui-buon-nghe-san-san-vat-bai-boi-20250112151059177.htm) [trích]:
 *   mong rộng khoảng 3 tấc (30 cm), dài khoảng 1 m, có tay cầm.
 * - Nhân Dân (nhandan.vn/di-mong-tren-bien-bai-boi-post758281.html) [trích]:
 *   đáy ván bào láng để trơn; mũi ép cong lên cho khỏi chạm bùn; mỗi cú đạp tới 3 m.
 * - AN TOÀN: HM Coastguard (hmcoastguard.uk/news/visiting-coast-dont-become-stick-mud) [trích]:
 *   bùn ven biển dễ làm kẹt chân, nước lên mau; đừng chạy ra cứu vì cũng kẹt, hãy gọi cứu hộ.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Nông nghiệp xanh, https://www.youtube.com/watch?v=EtUvcUh3-b0 [đọc lời thoại, tiếng Việt]
 *   + AwkwardPixels Studio, https://www.youtube.com/watch?v=w02SDVDGLaE [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-mud-sled/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval;
  var mudBand = D.mudBand, sled = D.sled, fisher = D.fisher, crab = D.crab;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    WOOD = '#b45309', MUD = '#57534e', RED = '#dc2626', AMBER = '#d97706',
    SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|kg|N|Pa|m²|giây|phút|cú|lần|câu|tấc|miếng|tấm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|mm|kg|N|Pa|m²|s|min|pushes?|times?|cases?|planks?|boards?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#f8fafc', LINE, 2, 10) +
    mudBand(22, 126, 202, 40) +
    /* Người đứng chân lún tới gối bên trái */
    dot(58, 70, 6.5, INK) + path('M58,77 V108 M48,88 H68 M58,108 L52,146 M58,108 L64,146', INK, 2.6) +
    /* Bác ngư dân quỳ trên mong bên phải */
    sled(164, 126, 0.92) + fisher(162, 124, 0.85) + crab(106, 122, 0.7) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao quỳ lên ván lại lướt?', 'why does a plank glide?', BLUE),
    246
  );

  var figPressure = card(
    rect(14, 14, 178, 142, '#fef2f2', RED, 2, 10) +
    mudBand(22, 114, 162, 34) +
    path('M96,60 V132 M110,60 V132', INK, 3.2) + go(103, 30, 103, 56, RED, 3.5) +
    rect(208, 14, 178, 142, '#eff6ff', BLUE, 2, 10) +
    mudBand(216, 114, 162, 34) +
    sled(297, 114, 1.05) +
    go(264, 72, 264, 102, RED, 2.8) + go(297, 72, 297, 102, RED, 2.8) + go(330, 72, 330, 102, RED, 2.8) +
    lab(200, 192, 'trải rộng nên áp suất nhỏ', 'wider area cuts pressure', BLUE),
    226
  );

  var figPush = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    mudBand(24, 114, 352, 34) +
    sled(200, 114, 1.2) + fisher(198, 112, 1.02) +
    go(152, 108, 98, 108, RED, 3.5) +
    go(248, 86, 314, 86, BLUE, 3.5) +
    crab(340, 108, 0.8) +
    lab(200, 192, 'chân đẩy sau, bùn đẩy tới', 'push back, mud pushes ahead', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Mỗi cú đạp: ván lao ~3 m', 'Each push glides ~3 m', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', BROWN, 2, 10) +
    lab(200, 154, 'Mong rộng ~30 cm, dài ~1 m', 'Sled ~30 cm wide, ~1 m long', BROWN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    mudBand(24, 92, 152, 26) + sled(100, 92, 0.88) + go(76, 56, 76, 82, RED, 2.4) + go(124, 56, 124, 82, RED, 2.4) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    mudBand(224, 92, 152, 26) + sled(298, 92, 0.82) + fisher(296, 90, 0.72) + go(328, 74, 366, 74, BLUE, 2.8) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'rộng bớt lún', 'wide cuts sink', BROWN) +
    lab(298, 168, 'bùn đẩy tới', 'mud pushes sled', BLUE) +
    lab(102, 228, 'ma sát nhỏ', 'low friction', GREEN) +
    lab(298, 228, 'đứng trên bờ', 'stay ashore', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    mudBand(24, 124, 198, 34) +
    /* Ván nghiêng cắm đuôi xuống bùn */
    path('M64,142 L176,102 Q192,96 196,86 L191,82 Q184,90 172,95 L61,136 Z', BROWN, 1.8, WOOD) +
    dot(82, 88, 6, INK) + path('M82,94 L76,120 L86,130 M78,104 L96,106', INK, 2.5) +
    go(76, 62, 76, 82, RED, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao đuôi ván cắm sâu?', 'why does the tail sink?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    mudBand(28, 122, 190, 34) +
    /* Ba miếng ván hẹp, vừa, rộng đặt trên khay bùn */
    rect(40, 114, 24, 8, WOOD, BROWN, 1.5, 2) +
    rect(86, 114, 44, 8, WOOD, BROWN, 1.5, 2) +
    rect(146, 114, 62, 8, WOOD, BROWN, 1.5, 2) +
    rect(44, 94, 16, 18, '#fed7aa', BROWN, 1.4, 3) +
    rect(100, 94, 16, 18, '#fed7aa', BROWN, 1.4, 3) +
    rect(169, 94, 16, 18, '#fed7aa', BROWN, 1.4, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử ván rộng sao chắc?', 'how test plank width?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cái nào trải rộng để đỡ lún?', 'which widens area to cut sink?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    mudBand(24, 124, 198, 34) +
    sled(138, 124, 0.92) + fisher(136, 122, 0.86) +
    rect(72, 120, 34, 7, WOOD, BROWN, 1.5, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tín nhầm ở đâu?', 'where is Tin wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#fefce8', AMBER, 2, 10) +
    /* Mặt bùn phơi nắng khô nứt */
    rect(24, 124, 198, 34, '#d6d3d1', '#78716c', 1.6, 4) +
    path('M56,126 L68,144 L60,156 M124,126 L116,142 L130,156 M182,126 L176,146', '#57534e', 1.6) +
    sled(120, 124, 0.95) + dot(52, 46, 14, '#facc15', AMBER, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bùn khô cứng thì sao?', 'what on dry hard mud?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'ép 720 N', 'force 720 N', RED) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'dài 1,2 m', 'long 1.2 m', BLUE) +
    rect(8, 88, 186, 64, '#fff7ed', BROWN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'rộng 0,3 m', 'wide 0.3 m', BROWN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'áp suất lên bùn (Pa)?', 'pressure on mud (Pa)?', RED),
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
      ['A', '1500', '14'],
      ['B', '4200', '4'],
      ['C', '2200', '7'],
      ['D', '3100', '9']
    ];
    var s = lab(48, 28, 'Tấm', 'Plank', INK) +
      lab(168, 28, 'Áp suất', 'Pressure', BLUE) +
      lab(326, 28, 'Nặng (kg)', 'Mass (kg)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-plank="' + r[0] + '" data-pa="' + r[1] + '" data-kg="' + r[2] + '"') +
        same(48, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn tấm nào đạt cả hai?', 'which plank meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    path('M67,140 V50', BLUE, 3) + rect(55, 92, 24, 42, WOOD, BROWN, 1.5, 4) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) +
    path('M176,140 Q180,96 206,54', RED, 3) + rect(166, 92, 24, 42, WOOD, BROWN, 1.5, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) + mudBand(24, 122, 86, 28) +
    rect(44, 114, 46, 8, WOOD, BROWN, 1.5, 2) + rect(58, 96, 18, 16, '#fed7aa', BROWN, 1.4, 3) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) + mudBand(136, 122, 86, 28) +
    rect(156, 114, 46, 8, WOOD, BROWN, 1.5, 2) + rect(170, 96, 18, 16, '#fed7aa', BROWN, 1.4, 3) +
    dot(164, 123, 2.6, '#44403c') + dot(178, 123, 2.6, '#44403c') + dot(192, 123, 2.6, '#44403c') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so láng với nhám sao?', 'smooth vs rough: how fair?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Bờ cao bên trái và bãi bùn xám trải rộng bên phải, hoàn toàn trung tính */
    rect(28, 92, 76, 60, '#cbd5e1', LINE, 1.8, 4) +
    rect(104, 120, 118, 32, '#94a3b8', LINE, 1.8, 4) +
    dot(64, 62, 6, INK) + path('M64,68 V88 M56,76 H72 M64,88 L59,100 M64,88 L69,100', INK, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altPressure = q('Bên trái hai bàn chân lún sâu trong bùn dưới mũi tên lực đỏ; bên phải chiếc mong trải lực ra rộng nên ít lún.',
    'Left: feet sink deep in mud under one red force arrow; right: a mud sled spreads force wide and barely sinks.');
  var altPush = q('Bác ngư dân quỳ trên mong, chân đạp bùn ra sau theo mũi tên đỏ và bùn đẩy ván lao tới theo mũi tên xanh dương.',
    'Fisher kneels on the sled, leg pushes mud back along a red arrow and mud pushes the sled ahead along a blue arrow.');
  var altReal = q('Hai khung số thật: mỗi cú đạp ván lao khoảng 3 m; chiếc mong rộng khoảng 30 cm, dài khoảng 1 m.',
    'Two real-number boxes: each push glides about 3 m; a sled is about 30 cm wide and 1 m long.');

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
    id: 'p8-mud-sled',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất: bãi bùn lún tới gối, sao quỳ lên tấm ván gỗ lại lướt băng băng?',
      'A Pressure extension: legs sink to the knee in mud, so how does kneeling on a plank let you glide?'),
    terms: [
      q('áp lực', 'pressing force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'contact area'),
      q('trọng lượng', 'weight'),
      q('lực đẩy', 'pushing force'),
      q('lực ma sát', 'friction'),
      q('paxcan (Pa)', 'pascal (Pa)'),
      q('N/m²', 'N/m²')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nông nghiệp xanh', verified: '2027-01-01',
        title: q('Nghề trượt ván bắt cá trên bãi bùn Sóc Trăng', 'Catching fish by mud sled in Soc Trang (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=EtUvcUh3-b0' },
      { kind: 'video', lang: 'en', source: 'AwkwardPixels Studio', verified: '2027-01-01',
        title: q('Vì sao giày đi tuyết ít lún? (tiếng Anh)', 'Why don’t snowshoes sink as far?'),
        url: 'https://www.youtube.com/watch?v=w02SDVDGLaE' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con về biển Mỏ Ó, Sóc Trăng lúc nước rút, bãi bùn trải dài tới chân trời. Một chú bước xuống thì bùn ngập gần tới gối, rút chân không nổi. Kế bên, bác ngư dân quỳ một gối trên chiếc mong, chân kia đạp bùn, lướt đi vù vù.',
          'At Mo O beach in Soc Trang at low tide, mudflats stretch to the horizon. One visitor steps down and sinks nearly to the knee, while nearby a fisher kneels on a wooden mud sled, kicks with one leg, and glides briskly across.'),
        prompt: q('Cùng một người trên cùng bãi bùn mềm, sao đi bộ lún tới gối còn quỳ lên ván lại lướt băng băng?',
          'Same person on the same soft mudflat: why do legs sink to the knee while kneeling on a plank glides smoothly?'),
        figure: { svg: figHook, alt: q('Bên trái người đi chân lún tới gối trong bùn, bên phải bác ngư dân quỳ trên mong lướt qua cạnh dấu hỏi.', 'Left: walker sinks knee-deep in mud; right: fisher glides on a mud sled beside a question mark.') },
        options: [
          { text: q('Tấm ván gỗ nổi lên trên bùn làm trọng lượng của bác ngư dân giảm đi một nửa', 'The wooden plank floats on mud, cutting the fisher’s weight in half') },
          { text: q('Mặt ván rộng trải trọng lượng làm áp suất nhỏ, còn chân đạp tạo lực đẩy tới', 'The wide plank spreads weight for low pressure while the kicking leg pushes ahead') },
          { text: q('Bác ngư dân đứng ở chỗ bùn cát cứng hơn hẳn chỗ người kia vừa bước xuống', 'The fisher stays on a firmer patch of sand than where the visitor stepped') }
        ],
        answer: 1,
        reveal: q('Áp suất bằng lực ép chia diện tích bị ép. Quỳ lên mặt ván rộng làm áp suất lên bùn nhỏ đi nhiều nên ván chỉ lún nhẹ; chân đạp bùn về sau thì bùn đẩy ván lao tới.',
          'Pressure equals pressing force divided by contact area. Kneeling on a wide plank lowers pressure so it barely sinks; kicking mud back lets mud push the sled forward.')
      },
      explore: {
        intro: q('Chiếc mong mẫu đạp một cú lướt 3 m ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample sled gliding 3 m per push in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-mud-sled/lab',
        tasks: [
          { id: 'p8gd-t1', auto: true, text: q('Mở Một cú đạp đi xa hay gần? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Farther or shorter per push? Get 4 cases right on the first guess.') },
          { id: 'p8gd-t2', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this job? Get 4 cases right on the first guess.') },
          { id: 'p8gd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm ván đi xa hơn, gần hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes glide farther, shorter, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao quỳ lên ván lại ít lún', 'Why kneeling on a plank barely sinks'),
            items: [
              { svg: figPressure, alt: altPressure,
                text: q('**Áp suất** bằng **áp lực** chia cho **diện tích bị ép**, đo bằng **paxcan (Pa)** hay **N/m²**.', '**Pressure** equals **pressing force** divided by **contact area**, measured in **pascal (Pa)** or **N/m²**.') },
              { svg: figPressure, alt: altPressure,
                text: q('Đứng bằng bàn chân, cả **trọng lượng** dồn vô diện tích nhỏ nên áp suất lớn, bùn mềm lún sâu.', 'Standing on feet concentrates all **weight** onto a small area, making pressure high and sinking deep.') },
              { svg: figPressure, alt: altPressure,
                text: q('Quỳ lên mong, cùng trọng lượng ấy trải khắp mặt ván rộng nên áp suất nhỏ, ván chỉ lún nhẹ.', 'Kneeling on the sled spreads the same weight over a wide plank, keeping pressure low and sinking slight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lên ván thì người nhẹ đi? Không: trọng lượng vẫn vậy, chỉ trải ra diện tích bị ép rộng hơn.', 'Do you get lighter on the plank? No: your weight stays the same, just spread over a wider area.') },
          {
            type: 'check',
            question: mc('p8gd-c1', 'explain',
              q('Giả sử bác ngư dân đang quỳ giữa ván thì lùi ra, dồn hết người lên mép sau; đuôi ván liền cắm sâu xuống bùn. Vì sao?',
                'Suppose the fisher moves from the middle of the plank and puts all weight onto the rear edge; the tail plunges deep into mud. Why?'),
              [
                [q('Bác vừa nhích người ra sau nên trọng lượng của cả bác lẫn ván tăng lên nhiều', 'Moving backward makes the combined weight of rider and plank much heavier'),
                  q('Ngồi dịch ra sau có làm thay đổi tổng trọng lượng của bác và chiếc mong không?', 'Does shifting backward change the total weight of the fisher and the sled?')],
                [q('Áp lực dồn vô phần diện tích nhỏ ở mép sau nên áp suất chỗ đuôi ván lớn lên', 'Pressing force gathers on the small rear edge, raising pressure at the tail'),
                  q('Dồn cả trọng lượng lên một mảnh nhỏ ở mép sau làm diện tích bị ép giảm mạnh nên áp suất tăng vọt.', 'Focusing weight on the narrow rear edge shrinks contact area and spikes pressure there.'), true],
                [q('Mũi ván nhẹ đi nên bùn ở mũi đẩy ván lên cao rồi kéo mạnh đuôi ván xuống', 'The lighter nose gets lifted high by mud, which then pulls the tail downward'),
                  q('Bùn đẩy mũi ván lên được là nhờ đâu? Con so chỗ bác ngồi trước và sau khi lùi xem.', 'What would make the mud lift the nose? Compare where the fisher sits before and after moving back.')],
                [q('Mép sau của chiếc mong thấm ướt hơn mũi ván nên bùn bám nặng và hút đuôi xuống', 'The rear edge gets wetter than the nose, so sticky mud drags the tail downward'),
                  q('Cả đáy ván đều chạm bùn ướt; chuyện gì mới thật sự đổi khi bác lùi hết ra mép sau?', 'The whole base touches wet mud—what actually changed when the fisher moved to the back edge?')]
              ],
              q('Tổng trọng lượng không đổi, nhưng dồn hết người ra mép sau làm lực ép tập trung vào một diện tích rất nhỏ. Áp suất ở đuôi ván tăng vọt nên bùn mềm không đỡ nổi và đuôi cắm sâu.',
                'Total weight stays the same, yet shifting to the rear edge focuses force onto a tiny area. Pressure spikes at the tail, so soft mud gives way and the tail sinks.'),
              { svg: figC1, alt: q('Chiếc mong nghiêng, người dồn ra mép sau làm đuôi ván cắm sâu xuống bùn cạnh dấu hỏi.', 'Tilted mud sled with rider at the back edge pushing the tail deep into mud beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Cách ván lao tới và hai con số thật', 'How the sled glides and two real numbers'),
            items: [
              { svg: figPush, alt: altPush,
                text: q('Chân ngoài đạp bùn về sau, bùn tạo **lực đẩy** ngược lại về trước làm chiếc mong lao tới.', 'The outside leg kicks mud back, and mud exerts a forward **pushing force** that sends the sled gliding.') },
              { svg: figPush, alt: altPush,
                text: q('Đáy ván bào láng gặp lớp bùn ướt trơn nên **lực ma sát** nhỏ; mũi ván cong để khỏi cắm bùn.', 'A smooth base on slick wet mud keeps **friction** low, while the upturned nose avoids digging in.') },
              { svg: figRealNum, alt: altReal,
                text: q('Ngư dân Mỏ Ó kể mỗi cú đạp mạnh thì chiếc mong lao tới khoảng 3 m.', 'Mo O fishers say each strong push sends the sled gliding about 3 m.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo VTV, một chiếc mong rộng khoảng 3 tấc (30 cm), dài khoảng 1 m.', 'According to VTV, a mud sled is about 30 cm wide and about 1 m long.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ván trơn nên đạp một cái là trượt hoài? Không: lực ma sát nhỏ chứ không bằng không, ván chậm dần rồi dừng.', 'Does a slick plank glide forever after one push? No: friction is small, not zero, so it slows and stops.') },
          {
            type: 'check',
            question: mc('p8gd-c2', 'real-world',
              q('Giả sử nhóm con muốn biết ván rộng hơn có lún ít hơn không. Cách thử trên bàn ở lớp nào chắc nhất?',
                'Suppose your group wants to test on a class desk whether a wider plank sinks less. Which test is clearest?'),
              [
                [q('Cùng khay bùn và túi cát 2 kg, 3 miếng ván cùng dày chỉ khác bề rộng, để 1 phút, đo độ lún, mỗi miếng 5 lần', 'Same mud tray and 2 kg sandbag, 3 same-thick boards differing only in width, 1 min each, measure depth 5 times'),
                  q('Giữ nguyên khay bùn, túi cát 2 kg và thời gian 1 phút, chỉ đổi bề rộng rồi đo 5 lần mỗi miếng mới chắc.', 'Keeping mud tray, 2 kg load, and 1 min equal while changing only width across 5 trials isolates width cleanly.'), true],
                [q('Dùng cùng khay bùn và 3 miếng ván khác bề rộng, nhưng đặt lên mỗi miếng một túi cát nặng nhẹ khác nhau rồi đo', 'Use the same mud tray and 3 widths, yet place a different-weight sandbag on each board before measuring'),
                  q('Đổi cả bề rộng lẫn khối lượng túi cát thì làm sao biết bớt lún là nhờ miếng ván rộng hơn?', 'Changing both width and sandbag weight mixes two causes—what must stay the same?')],
                [q('Đặt túi cát 2 kg lên miếng rộng ở khay bùn đặc, còn miếng hẹp ở khay bùn loãng rồi đo độ lún mỗi miếng 5 lần', 'Put the 2 kg bag on the wide board in thick mud and the narrow board in runny mud, measuring 5 times each'),
                  q('Bùn đặc vốn khó lún hơn bùn loãng; thử trên hai khay bùn khác nhau có công bằng cho bề rộng không?', 'Thick mud resists sinking more than runny mud—is testing on two different muds fair?')],
                [q('Đặt túi cát 2 kg lên mỗi miếng ván đúng 1 lần trong cùng khay bùn rồi chỉ nhìn bằng mắt xem miếng nào lún ít', 'Place the 2 kg bag on each board just 1 time in the same mud tray and only eyeball which sank less'),
                  q('Chỉ thử 1 lần rồi ước lượng bằng mắt thì sai số lớn, có đủ chắc bằng đo thước nhiều lần không?', 'With just 1 eyeballed trial, could random bumps hide the true difference?')]
              ],
              q('Chỉ thay đổi bề rộng của 3 miếng ván, giữ nguyên khay bùn, túi cát 2 kg, thời gian 1 phút và đo độ lún bằng thước 5 lần mỗi miếng giúp so sánh chính xác.',
                'Changing only the width of 3 boards while keeping the mud tray, 2 kg bag, and 1 min identical—and measuring depth 5 times each—gives a reliable comparison.'),
              { svg: figC2, alt: q('Ba miếng ván hẹp, vừa, rộng đặt cùng túi cát trên một khay bùn cạnh dấu hỏi.', 'Narrow, medium, and wide boards with equal sandbags on one mud tray beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự xuống bãi bùn: chân lún rút không lên, nước lớn rất mau. Có người bị lún: đừng chạy ra, gọi người lớn và gọi 114 hoặc 113.', 'Never go onto mudflats alone: feet get stuck and the tide rises fast. If someone is stuck: do not run out, call an adult and call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: trải rộng bớt lún, bùn đẩy ván tới, ma sát nhỏ dần, đứng trên bờ an toàn.', 'Summary: wide cuts sink, mud pushes sled, low friction, stay ashore.') },
        keyPoints: [
          { svg: figPressure, alt: altPressure, text: q('Mặt ván rộng trải trọng lượng nên áp suất lên bùn nhỏ.', 'A wide plank spreads weight, keeping pressure on mud low.') },
          { svg: figPush, alt: altPush, text: q('Chân đạp bùn ra sau thì bùn đẩy ván lao về trước.', 'Kicking mud backward makes mud push the sled forward.') },
          { svg: figRealNum, alt: altReal, text: q('Mong rộng ~30 cm, dài ~1 m; mỗi cú đạp lao ~3 m.', 'Sleds measure ~30 cm by ~1 m; each push glides ~3 m.') },
          { svg: figHook, alt: q('Không tự xuống bãi bùn, thấy người bị lún gọi người lớn.', 'Never step onto mudflats; call an adult if someone sinks.'), text: q('Không tự xuống bãi bùn; thấy người bị lún hãy gọi người lớn.', 'Never enter mudflats; call an adult if someone is stuck.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối với bài Áp suất: tăng diện tích bị ép để giảm áp suất trên nền mềm.', 'Links to Pressure: widening contact area lowers pressure on soft ground.') },
          { lesson: 'p8-density', note: q('Nối với bài Khối lượng riêng: hiểu tải nặng của ván và đồ chở trên nền bùn.', 'Links to Density: relates sled and catch mass to load on mud.') }
        ]
      },
      practice: {
        questions: [
          mc('p8gd-p1', 'connect',
            q('Nối với bài Áp suất: chuyện nào dưới đây cũng là làm cho diện tích bị ép rộng ra để bớt lún?',
              'Link to Pressure: which case below also widens contact area so something sinks less?'),
            [
              [q('Mài lưỡi dao nhà bếp cho thật mỏng và sắc trước khi cắt rau củ', 'Grinding a kitchen knife blade thinner and sharper before slicing vegetables'),
                q('Mài lưỡi dao mỏng đi là tăng hay giảm diện tích bị ép để tăng áp suất?', 'Making a blade thinner shrinks contact area to raise pressure, not lower it.')],
              [q('Tra vài giọt dầu nhớt vào bản lề cửa sắt đang kêu cót két mỗi lần đóng mở', 'Adding drops of oil to a squeaky iron door hinge so it swings smoothly'),
                q('Tra dầu vô bản lề là để giảm ma sát hay để tăng diện tích bị ép?', 'Oiling a hinge lowers friction—does it widen contact area to prevent sinking?')],
              [q('Kê một miếng ván gỗ rộng dưới chân chống xe máy khi đậu trên nền đất mềm', 'Placing a wide wooden board under a motorbike kickstand on soft soil'),
                q('Miếng ván kê dưới chân chống trải trọng lượng xe ra diện tích rộng hơn để khỏi lún giống cái mong.', 'A board under the kickstand spreads the bike’s weight over a wider area so it does not sink.'), true],
              [q('Đóng cây đinh thép có đầu thật nhọn vào tấm gỗ dày bằng búa sắt', 'Hammering a sharply pointed steel nail into a thick wooden plank'),
                q('Đầu đinh nhọn có diện tích rất nhỏ để tăng hay giảm áp suất lên gỗ?', 'A sharp nail tip has a tiny area—does that lower pressure or raise it?')]
            ],
            q('Kê miếng ván dưới chân chống xe máy làm diện tích bị ép rộng ra nên áp suất lên đất mềm giảm, xe không bị lún đổ. Mài dao và đầu đinh nhọn làm tăng áp suất, còn tra dầu để giảm ma sát.',
              'A board under a kickstand widens contact area and lowers pressure on soft ground. Sharp blades and nails raise pressure; oiling lowers friction.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các tình huống áp suất và ma sát khác nhau cạnh dấu hỏi.', 'Two neutral boxes representing different pressure and friction cases beside a question mark.') }),
          mc('p8gd-p2', 'find-error',
            q('Bạn Tín nói: “Chân đạp cũng nên cột thêm miếng ván rộng cho khỏi lún, vậy đạp sẽ mạnh hơn nữa.” Bạn Tín nhầm ở đâu?',
              'Tin says: “You should strap a wide board to the pushing foot too so it won’t sink and can push even harder.” Where is Tin wrong?'),
            [
              [q('Nhầm vì ván rộng làm áp suất dưới bàn chân tăng lên, chân càng lún sâu', 'Wrong because a wide board raises pressure under the foot, so it sinks'),
                q('Cùng lực ép mà diện tích bị ép rộng ra thì áp suất tăng hay giảm?', 'With the same pressing force over a wider area, does pressure rise or fall?')],
              [q('Nhầm vì miếng ván gỗ gặp bùn ướt sẽ nở phồng lên rất nhanh rồi tuột rơi mất ngay ở cú đạp đầu tiên', 'Wrong because wooden boards swell fast in wet mud and slip off right on the first push'),
                q('Cái mong cũng bằng gỗ mà lướt suốt buổi trên bùn. Vậy gỗ ướt có phải là chỗ vướng không?', 'The sled is wooden too and glides for hours on mud. So is wet wood really the trouble?')],
              [q('Nhầm vì hai tấm ván đặt cạnh nhau sẽ hút dính vô nhau làm bác không nhấc chân lên được', 'Wrong because two wooden planks beside each other stick together so you cannot lift your leg'),
                q('Chân đạp ở ngoài mong, hai tấm ván có chạm nhau đâu? Con nghĩ xem bàn chân làm việc gì.', 'The pushing foot is outside the sled, so do the boards even touch? Think about what that foot does.')],
              [q('Nhầm vì chân đạp cần cắm vô bùn lấy chỗ tì; cột ván thì chân trượt trên mặt bùn', 'Wrong: the pushing foot must sink into mud for grip; a board makes it slip on top'),
                q('Chân đạp phải cắm vô bùn mới tì đẩy mạnh ra sau được; cột ván rộng làm chân trượt tuột trên mặt bùn trơn.', 'The pushing foot must dig into mud to push backward; a wide board makes it slide across slick mud.'), true]
            ],
            q('Mặt mong cần rộng để trượt trên bùn, nhưng chân đạp lại cần cắm vào bùn mới có điểm tì để đẩy bùn về sau. Cột thêm ván rộng làm bàn chân trượt trên mặt bùn trơn, không đạp mạnh được.',
              'The sled needs wide area to glide, yet the pushing leg needs to sink into mud for grip. Strapping a board to the foot makes it slip on wet mud instead of pushing.'),
            { svg: figP2, alt: q('Bác ngư dân trên mong với miếng ván gỗ gắn thêm dưới bàn chân đạp cạnh dấu hỏi.', 'Fisher on a mud sled with an extra wooden board tied under the pushing foot beside a question mark.') }),
          mc('p8gd-p3', 'what-if',
            q('Giả sử bãi bùn phơi nắng nhiều ngày, mặt khô cứng lại. Đem chiếc mong ra lướt thì sao?',
              'Suppose the mudflat bakes in the sun for days until the surface dries hard. What happens if you try gliding on the mud sled?'),
            [
              [q('Lướt càng nhanh hơn nữa vì mặt đất khô cứng đỡ ván nên ván không hề bị lún chút nào', 'It glides even faster because dry hard ground holds the sled up with zero sinking'),
                q('Không lún thì tốt, nhưng muốn lướt xa thì đáy ván còn cần điều gì nữa?', 'Not sinking helps, but what else does the base need in order to glide far?')],
              [q('Khó lướt hơn nhiều vì hết lớp bùn ướt trơn, ma sát lớn; còn đi bộ lại dễ vì mặt cứng không lún', 'Much harder to glide as dry mud loses its slick layer and raises friction; walking becomes easy'),
                q('Mất lớp bùn ướt trơn làm ma sát dưới đáy ván tăng vọt nên khó lướt, còn đi bộ lại không bị lún.', 'Without slick wet mud, friction spikes so gliding is hard, while hard ground lets you walk easily.'), true],
              [q('Ván vẫn lướt y như lúc bùn ướt vì diện tích mặt ván và trọng lượng người không hề đổi', 'The sled glides just like on wet mud since plank area and rider weight stay the same'),
                q('Người và ván y cũ, nhưng lớp nằm ngay dưới đáy ván có còn y cũ không?', 'Rider and plank are unchanged, but is the layer right under the base still the same?')],
              [q('Đáy ván gỗ sẽ lún sâu xuống mặt đất khô cứng hơn cả lúc đi trên bãi bùn mềm', 'The wooden sled sinks even deeper into hard dry ground than into soft wet mud'),
                q('Đất phơi nắng khô cứng lại thì khó lún hơn hay dễ lún hơn bùn nhão?', 'Is sun-baked hard ground harder or easier to sink into than soft mud?')]
            ],
            q('Khi bãi bùn khô cứng, không còn lớp bùn ướt trơn nên lực ma sát giữa đáy ván và mặt đất rất lớn, ván rất khó trượt. Ngược lại, đi bộ lại dễ vì mặt đất cứng không làm lún chân.',
              'Sun-baked dry mud loses its slick wet layer, so friction under the plank becomes huge and gliding fails, while walking becomes easy because hard ground does not sink.'),
            { svg: figP3, alt: q('Chiếc mong đặt trên mặt bùn khô nứt nẻ dưới nắng vàng cạnh dấu hỏi.', 'Mud sled resting on cracked dry mud under a yellow sun beside a question mark.') }),
          {
            id: 'p8gd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử người, cá và ván nặng tổng cộng 720 N, ép đều lên mặt ván dài 1,2 m, rộng 0,3 m. Áp suất lên mặt bùn là bao nhiêu Pa?',
              'Suppose rider, catch, and sled weigh 720 N in total, pressing evenly over a plank 1.2 m long and 0.3 m wide. What is the pressure on the mud in Pa?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: lực ép 720 N, dài 1,2 m, rộng 0,3 m và một ô dấu hỏi tìm áp suất lên bùn theo Pa.', 'Three tiles: force 720 N, length 1.2 m, width 0.3 m, plus a question mark for pressure in Pa.') },
            answer: 2000, tolerance: 1, unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 480, feedback: q('Con vừa cộng chiều dài với chiều rộng. Diện tích hình chữ nhật tính bằng cách nào?', 'You added length and width. How do you find the area of a rectangle?') },
              { value: 2400, feedback: q('Con mới dùng tới bề rộng. Chiều dài của ván đã được tính vô chưa?', 'You have only used the width. Has the length of the plank been counted yet?') },
              { value: 259.2, feedback: q('Với cùng lực ép, diện tích càng rộng thì áp suất phải lớn hơn hay nhỏ hơn? Phép tính của con có ra vậy không?', 'With the same force, should a wider area give more or less pressure? Does your calculation show that?') }
            ],
            wrongFeedback: q('Chưa đúng. Muốn tìm áp suất thì con cần hai số nào, số nào đề đã cho sẵn?', 'Not yet. Which two numbers do you need for pressure, and which one is already given?'),
            hint: q('Từ chiều dài và chiều rộng của ván, con tìm được số nào? Số đó dùng với lực ép ra sao?', 'What can you find from the length and width? How does it work with the pressing force?'),
            explain: q('Diện tích mặt ván: 1,2 × 0,3 = 0,36 m². Áp suất lên mặt bùn: 720 : 0,36 = 2 000 Pa.',
              'Plank area: 1.2 × 0.3 = 0.36 m². Pressure on mud: 720 / 0.36 = 2,000 Pa.')
          },
          {
            id: 'p8gd-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng của một cú đạp mong theo đúng thứ tự xảy ra.',
              'Put these 5 stages of one mud-sled push in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Gối tì lên ván, tay nắm chắc', 'One knee rests on the plank, hands grip tight') },
              { text: q('Chân kia cắm xuống bùn', 'The other foot plants into the mud') },
              { text: q('Chân đẩy bùn về phía sau', 'The foot pushes mud backward') },
              { text: q('Bùn đẩy lại, ván lao tới', 'Mud pushes back and the sled glides forward') },
              { text: q('Ván chậm dần, chân rút lên', 'The sled slows down and the foot lifts') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Gối tì lên ván và tay nắm chắc, chân kia cắm xuống bùn, chân đẩy bùn về sau, bùn đẩy lại làm ván lao tới, rồi ván chậm dần và chân rút lên.',
              'The knee steadies on the plank, the other foot plants in mud and pushes back, mud pushes the sled forward, and the sled slows as the foot lifts.')
          },
          mc('p8gd-p6', 'real-world',
            q('Bảng bốn ván giả sử: áp suất 1 500 tới 4 200 Pa, ván nặng 4 tới 14 kg. Cần áp suất không quá 2 500 Pa, ván không quá 8 kg. Chọn tấm nào?',
              'Four supposed planks: pressure 1,500 to 4,200 Pa, mass 4 to 14 kg. Need pressure at most 2,500 Pa and mass at most 8 kg. Which plank?'),
            [
              [q('Tấm A, vì áp suất 1 500 Pa là nhỏ nhất bảng nên ít lún nhất', 'Plank A, because 1,500 Pa is the lowest pressure in the table'),
                q('Tấm A chỉ 1 500 Pa, nhưng nặng 14 kg có đạt mức không quá 8 kg để vác nổi không?', 'Plank A gives 1,500 Pa, yet does 14 kg stay at or below 8 kg?')],
              [q('Tấm B, vì chỉ nặng 4 kg nên dễ vác nhẹ nhất trong bốn tấm', 'Plank B, because at 4 kg it is by far the lightest to carry'),
                q('Tấm B nhẹ 4 kg, nhưng áp suất 4 200 Pa có đạt mức không quá 2 500 Pa không?', 'Plank B weighs 4 kg, yet does 4,200 Pa stay at or below 2,500 Pa?')],
              [q('Tấm C, vì áp suất 2 200 Pa và chỉ nặng 7 kg nên đạt cả hai mức', 'Plank C, because 2,200 Pa and 7 kg meet both limits'),
                q('Tấm C đạt cả hai mức: 2 200 Pa chưa tới 2 500 Pa, và 7 kg chưa tới 8 kg.', 'Plank C meets both limits: 2,200 Pa is under 2,500 Pa, and 7 kg is under 8 kg.'), true],
              [q('Tấm D, vì 3 100 Pa và 9 kg đều nằm ở khoảng giữa của bảng', 'Plank D, since 3,100 Pa and 9 kg sit near the middle'),
                q('So 3 100 với 2 500 Pa và 9 với 8 kg: tấm D có đạt yêu cầu cột nào không?', 'Compare 3,100 against 2,500 Pa and 9 against 8 kg: does Plank D pass either?')]
            ],
            q('Tấm A quá nặng (14 kg), tấm B áp suất quá lớn (4 200 Pa), tấm D vượt cả hai mức (3 100 Pa; 9 kg). Chỉ tấm C (2 200 Pa; 7 kg) đạt cả hai yêu cầu.',
              'Plank A is too heavy (14 kg), Plank B has too much pressure (4,200 Pa), and Plank D exceeds both (3,100 Pa; 9 kg). Only Plank C (2,200 Pa; 7 kg) passes both.'),
            { svg: figP6, alt: q('Bảng bốn tấm ván giả sử A, B, C, D với cột áp suất theo Pa và khối lượng ván theo kg.', 'Table of four supposed planks A, B, C, D showing pressure in Pa and mass in kg.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra ván mong và thí nghiệm kéo ván trên bàn ở lớp, cùng một tình huống an toàn thực tế.',
          'Two supposed scenarios on checking sleds and testing plank drag on a class desk, plus one real-life safety moment.'),
        questions: [
          mc('p8gd-a1', 'real-world',
            q('Giả sử hai chiếc mong mới đóng cùng cỡ, cùng một chú đạp: chiếc trái đi thẳng, chiếc phải cứ quẹo một bên. Nghi điều gì và kiểm thế nào?',
              'Suppose two same-sized new sleds are pushed by the same fisher: left goes straight, right keeps veering sideways. Suspect what and test how?'),
            [
              [q('Nghi ván cưa bị xéo; thợ đo hai mép, bào lại cho ngay, rồi chú đạp 10 cú trước và sau khi sửa, đo độ lệch', 'Suspect crooked cut; carpenter measures edges, planes straight, fisher does 10 pushes before and after, logging drift'),
                q('Đo hai mép ván, bào cho ngay rồi để cùng chú ấy đạp 10 cú trước và sau khi sửa giúp kiểm chứng rõ.', 'Measuring edges, planing straight, and having the same fisher log drift over 10 pushes before and after tests it cleanly.'), true],
              [q('Nghi tay cầm chiếc phải sơn khác màu; thợ sơn lại cho giống chiếc trái rồi đạp 10 cú xem còn quẹo không', 'Suspect handle colour; repaint it to match the left sled then test 10 pushes to see if drift stops'),
                q('Màu sơn tay cầm có làm chiếc ván đang chạy thẳng bị kéo lệch sang một bên không?', 'Can handle paint make a gliding sled pull off to one side?')],
              [q('Nghi chân chú đạp yếu hơn ở chiếc phải; đổi người khác đạp chiếc phải 10 cú xem còn quẹo không', 'Suspect weaker leg on the right sled; have a different rider do 10 pushes and see if it still drifts'),
                q('Cùng một chú đạp cả hai chiếc mà chỉ một chiếc quẹo. Chỗ khác nhau nằm ở người hay ở chiếc mong?', 'The same man rode both, yet only one drifts. Does the difference lie in the rider or the sled?')],
              [q('Nghi chiếc phải quá nhẹ; buộc thêm đá nặng lên mũi rồi chỉ đạp thử 1 cú để đoán bằng mắt', 'Suspect right sled is too light; tie rocks to the nose and eyeball just 1 test push'),
                q('Buộc đá rồi đạp 1 cú, đoán bằng mắt: nếu hết quẹo thì con đã biết vì sao nó quẹo chưa?', 'Tie on rocks, push once and eyeball it: if the drift stops, do you know what caused it?')]
            ],
            q('Ván cưa bị xéo hai mép khiến lực cản hai bên lệch nhau nên ván cứ quẹo. Thợ lật ván đo hai mép, bào lại cho ngay, rồi cùng chú ấy đạp 10 cú trước và sau khi sửa để đo độ lệch.',
              'A crooked cut creates uneven drag so the sled veers. The carpenter measures both edges, planes them straight, and the same fisher logs drift across 10 pushes before and after.'),
            { svg: figA1, alt: q('Bên trái ván đi theo đường thẳng xanh, bên phải ván quẹo theo đường cong đỏ cạnh dấu hỏi.', 'Left sled tracks a straight blue line; right sled curves off along a red path beside a question mark.') }),
          mc('p8gd-a2', 'real-world',
            q('Giả sử lớp con muốn biết đáy ván bào láng có dễ kéo hơn đáy ván nhám không. So trên bàn ở lớp sao cho công bằng?',
              'Suppose your class wants to test on a desk whether a smooth plank base pulls easier than a rough one. How compare fairly?'),
            [
              [q('Dùng hai miếng ván khác cỡ, đặt 1 kg lên miếng láng và 2 kg lên miếng nhám rồi kéo bằng lực kế 5 lần', 'Use two different-sized boards, put 1 kg on the smooth one and 2 kg on the rough one, pulling 5 times'),
                q('Khác cả cỡ ván lẫn khối lượng tải thì làm sao biết dễ kéo hơn là do mặt đáy láng?', 'Different board sizes and loads mix factors—what must stay identical?')],
              [q('Kéo miếng đáy láng trên khay bùn ướt và kéo miếng đáy nhám trên mặt bàn gỗ khô, mỗi miếng 5 lần', 'Pull the smooth board across a wet mud tray and the rough board across a dry desk, 5 times each'),
                q('Thử trên hai bề mặt khác hẳn nhau thì có so công bằng được riêng độ láng của đáy ván không?', 'Testing on wet mud versus a dry desk mixes surfaces—what must be the same?')],
              [q('Đặt 1 kg lên từng miếng ván trong cùng khay bùn rồi kéo bằng tay không 1 lần, đoán xem bên nào nhẹ hơn', 'Put 1 kg on each board in the same mud tray, pull once by hand, and guess which feels lighter'),
                q('Kéo bằng tay không đúng 1 lần dễ cảm giác nhầm; cần dụng cụ gì và lặp mấy lần để số liệu rõ?', 'Pulling once by hand is subjective—what instrument and how many repeats give clear numbers?')],
              [q('Cùng khay bùn, hai miếng cùng cỡ chỉ khác đáy, chở 1 kg, kéo lực kế 5 lần mỗi miếng', 'Same mud tray, two equal boards differing only in base, 1 kg load, 5 spring-scale pulls each'),
                q('Giữ nguyên khay bùn, cỡ ván, tải 1 kg và kéo đều bằng lực kế 5 lần mỗi miếng giúp so công bằng.', 'Keeping mud tray, board size, and 1 kg load equal with 5 steady spring-scale pulls each is fair.'), true]
            ],
            q('Giữ nguyên khay bùn, hai miếng ván cùng cỡ cùng nặng chỉ khác mặt đáy láng hay nhám, cùng chở 1 kg, kéo đều bằng lực kế và đọc số 5 lần mỗi miếng sẽ so sánh công bằng.',
              'Using the same mud tray, two equal-sized boards differing only in base smoothness, a 1 kg load, and 5 steady spring-scale readings each keeps the comparison fair.'),
            { svg: figA2, alt: q('Hai miếng ván cùng cỡ chở cùng túi cát trên khay bùn: trái đáy láng, phải đáy nhám, cạnh dấu hỏi.', 'Two same-sized boards with equal loads on mud: smooth base left, rough base right, beside a question mark.') }),
          {
            id: 'p8gd-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhà đứng trên bờ coi lướt mong; em nhỏ tháo dép, đòi chạy ra bãi bùn mượn ván chơi thử. Con nói gì và làm gì?',
              'Your family watches mud sledding from shore; your younger sibling slips off sandals and wants to run onto the mudflat to try a sled. What do you say and do?'),
            figure: { svg: figA3, alt: q('Một người đứng trên bờ cao nhìn ra bãi bùn rộng màu xám trung tính cạnh khung dấu hỏi.', 'A figure standing on a raised bank overlooking a neutral grey mudflat beside a question mark.') },
            points: [
              q('Giữ em lại ngay trên bờ, không để em bước xuống bãi bùn.', 'Keep your sibling on shore right away—do not let them step onto mud.'),
              q('Nói rõ bùn mềm lún sâu, rút chân không nổi và nước lớn lên rất mau.', 'Explain soft mud sinks deep, traps feet, and tides rise very fast.'),
              q('Gọi người lớn lại ngay và rủ em đứng trên bờ coi cho an toàn.', 'Call an adult right away and invite your sibling to watch safely from shore.')
            ],
            model: q('Em khoan chạy xuống nha, mang dép vô rồi đứng trên bờ với mình! Bãi bùn mềm lắm, bước xuống là lún sâu rút chân không nổi, mà nước biển lên cũng rất mau. Mình gọi ba mẹ lại rồi tụi mình đứng trên bờ coi bác lướt mong cho an toàn nha.', 'Wait, please do not run down! Put your sandals on and stay on the bank with me. The mud is so soft that you sink deep and cannot pull your feet out, and the tide rises fast. Let us call Mum and Dad and watch the sled safely from here.'),
            explain: q('Câu trả lời tốt giữ em lại trên bờ ngay, giải thích bùn mềm lún sâu khó rút chân và nước lớn rất mau, đồng thời gọi người lớn và rủ em đứng trên bờ coi.',
              'A strong answer keeps the sibling on shore at once, explains deep sinking and fast-rising tides, and calls an adult to watch safely from shore.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót báo): lấy 1 tô cát ẩm hoặc bột mì, san phẳng mặt; lấy 1 hũ nhỏ đựng đầy nước, vặn chặt nắp, đặt nhẹ lên mặt cát 10 giây rồi nhấc ra, đo chỗ lún sâu mấy milimét; san phẳng lại, lót miếng bìa cứng rộng gấp mấy lần đáy hũ rồi đặt hũ lên; mỗi kiểu 3 lần, kẻ bảng; viết 2 câu: kiểu nào lún ít hơn, và miếng bìa giống phần nào của cái mong.',
          'At-home task (on a desk lined with newspaper): smooth 1 bowl of damp sand or flour; tightly cap 1 small jar filled with water, rest it gently on the sand for 10 s, lift it, and measure the dent in millimetres; smooth again, place a stiff card several times wider than the jar base underneath, and rest the jar on top; do 3 trials each in a table and write 2 sentences on which sank less and which sled part the card matches.')
      },
      review: {
        cards: [
          { id: 'p8gd-r1', front: q('Vì sao cùng một người mà đi chân lún tới gối, quỳ lên mong lại ít lún?', 'Why does the same person sink knee-deep on foot yet barely sink on a mud sled?'),
            back: q('Mặt ván rộng trải trọng lượng ra diện tích bị ép lớn hơn nhiều nên áp suất lên bùn nhỏ đi rất nhiều.', 'The wide plank spreads weight over a much larger contact area, making pressure on mud much smaller.') },
          { id: 'p8gd-r2', front: q('Lực nào làm chiếc mong lao về phía trước sau mỗi cú đạp?', 'What force sends the mud sled forward after each push?'),
            back: q('Chân đạp bùn về phía sau, bùn tạo lực đẩy ngược lại bàn chân về phía trước làm ván lao tới.', 'The foot pushes mud backward, and the mud pushes back forward so the sled glides ahead.') },
          { id: 'p8gd-r3', front: q('Đáy ván bào láng và mũi ván cong lên giúp ích gì khi lướt bùn?', 'How do a smooth base and upturned nose help when gliding on mud?'),
            back: q('Đáy láng gặp bùn ướt trơn làm lực ma sát nhỏ để ván trượt êm; mũi cong lên để khỏi cắm vô bùn.', 'A smooth base on wet mud lowers friction for easy gliding; the upturned nose keeps it from digging in.') },
          { id: 'p8gd-r4', front: q('Hai con số thật về chiếc mong ở bãi bùn là gì?', 'What are two real numbers about a Vietnamese mud sled?'),
            back: q('Theo VTV, mong rộng khoảng 3 tấc (30 cm), dài khoảng 1 m; ngư dân Mỏ Ó kể mỗi cú đạp mạnh ván lao khoảng 3 m.', 'VTV reports sleds ~30 cm wide and ~1 m long; Mo O fishers say each strong push glides about 3 m.') },
          { id: 'p8gd-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi đứng gần bãi bùn ven biển?', 'What safety rule applies near coastal mudflats?'),
            back: q('Không tự xuống bãi bùn vì chân lún rút không lên và nước lớn rất mau. Có người bị lún: đừng chạy ra, gọi người lớn và gọi 114 hoặc 113.', 'Never step onto mudflats: feet get stuck and the tide rises fast. If someone is stuck: do not run out, call an adult and call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
