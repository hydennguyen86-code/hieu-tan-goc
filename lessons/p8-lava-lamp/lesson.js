/* Lesson: p8-lava-lamp — Đèn dung nham: cục sáp sao cứ nổi lên rồi chìm xuống hoài? /
 * The lava lamp: why does the wax keep rising and sinking?
 * Mở rộng KHTN 8 — Vật lí: Khối lượng riêng, Sự nở vì nhiệt, Truyền nhiệt.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - Lava Lamp Instruction Manual (lavalamp.com, 2023) [trích]:
 *   chờ nóng 2 tới 3 giờ; bóng LED không đủ nhiệt để đèn chạy; không chạm, không dời, không lắc lúc đèn nóng;
 *   không mở nắp; không hâm bằng cách khác; không phải đồ chơi, để xa trẻ nhỏ.
 * - University of Colorado Boulder (physicslabs.colorado.edu, Convection — Lava Lamps) [trích, NGUỒN AN TOÀN]:
 *   hâm đèn bằng nguồn nhiệt khác có thể làm chai nổ; đế và phần dưới chai rất nóng;
 *   sáp nóng nở ra, nhẹ hơn nước cùng thể tích nên nổi, nguội thì chìm.
 * - Mathmos FAQ (mathmos.com) [trích]:
 *   bán từ 1963 (ông Edward Craven Walker làm ra); sáp nóng có khối lượng riêng nhỏ hơn chất lỏng xung quanh;
 *   đèn LED không hợp vì không đủ nhiệt; đèn thường để xa trẻ dưới 14 tuổi.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Tech Science, https://www.youtube.com/watch?v=rzgCYGIKykA [đọc trọn lời thoại, tiếng Việt]
 *   + Insider Science, https://www.youtube.com/watch?v=JIfeR_nqVUA [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-lava-lamp/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, lavaLamp = D.lavaLamp;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#bae6fd',
    WAX = '#ea580c', HEAT = '#f97316', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|cm³|g\/cm³|phút|giờ|ngày|buổi|vòng|lần|câu|giọt|ly|muỗng|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|cm³|g\/cm³|min|hours?|days?|sessions?|cycles?|times?|cases?|drops?|glass|spoon|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    lavaLamp(123, 166, 0.94, { wax: 'flow', heat: true }) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao sáp cứ nổi rồi chìm?', 'why wax rises and sinks?', BLUE),
    246
  );

  var figRise = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    lavaLamp(114, 150, 0.84, { wax: 'bottom', heat: true }) +
    go(174, 86, 224, 86, HEAT, 3.5) +
    lavaLamp(288, 150, 0.84, { wax: 'flow', heat: true }) +
    lab(200, 192, 'nóng nở ra nên nổi lên', 'warms, expands, rises', HEAT),
    226
  );

  var figSink = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    lavaLamp(114, 150, 0.84, { wax: 'top' }) +
    go(174, 86, 224, 86, BLUE, 3.5) +
    lavaLamp(288, 150, 0.84, { wax: 'bottom' }) +
    lab(200, 192, 'nguội co lại nên chìm xuống', 'cools, shrinks, sinks', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fff7ed', HEAT, 2, 10) +
    lab(200, 86, 'chờ nóng 2–3 giờ mới đều', 'needs 2–3 h to flow', HEAT) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'đèn bán từ năm 1963', 'first sold in 1963', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    lavaLamp(100, 122, 0.65, { wax: 'bottom', heat: true }) +
    rect(216, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    lavaLamp(300, 122, 0.65, { wax: 'top' }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'nóng nở nổi', 'warm rises', HEAT) +
    lab(298, 168, 'nguội co chìm', 'cool sinks', BLUE) +
    lab(102, 228, 'm giữ nguyên', 'mass constant', GREEN) +
    lab(298, 228, 'không chạm', 'no touching', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    lavaLamp(122, 158, 0.84, { wax: 'bottom', bulbOff: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao sáp nằm im ở đáy?', 'why did wax stay down?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 32, 88, 122, '#eff6ff', BLUE, 1.5, 8) + lavaLamp(70, 146, 0.66, { wax: 'bottom', heat: true }) +
    rect(130, 32, 88, 122, '#fff7ed', AMBER, 1.5, 8) + lavaLamp(174, 146, 0.66, { wax: 'bottom', heat: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử phòng lạnh sao chắc?', 'how test cool room clearly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cũng đối lưu?', 'which is also convection?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    lavaLamp(122, 158, 0.84, { wax: 'flow', bulbOff: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn My nhầm ở đâu?', 'where is My wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    lavaLamp(122, 158, 0.84, { wax: 'flow', bulbOff: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'pha nước quá đặc thì sao?', 'liquid too dense: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'sáp 245 g', 'wax 245 g', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'đầu 240 cm³', 'cool 240 cm³', BLUE) +
    rect(8, 88, 186, 64, '#fff7ed', HEAT, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'nở +10 cm³', 'expands +10 cm³', HEAT) +
    rect(206, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'D lúc nóng?', 'warm D?', INK) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'khối lượng riêng g/cm³?', 'density in g/cm³?', RED),
    274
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
      ['A', '40', '68'],
      ['B', '180', '38'],
      ['C', '75', '46'],
      ['D', '120', '55']
    ];
    var s = lab(52, 28, 'Đèn', 'Lamp', INK) +
      lab(170, 28, 'Chờ (phút)', 'Wait (min)', BLUE) +
      lab(314, 28, 'Vỏ (°C)', 'Glass (°C)', HEAT) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-lamp="' + r[0] + '" data-wait="' + r[1] + '" data-temp="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'đèn nào đạt cả hai mức?', 'which lamp meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    lavaLamp(68, 156, 0.78, { wax: 'flow', heat: true }) +
    path('M122,30 V156', '#cbd5e1', 2) +
    lavaLamp(176, 156, 0.78, { wax: 'bottom', heat: true }) +
    path('M152,32 Q176,42 200,32 M156,42 Q176,52 196,42', BLUE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    lavaLamp(76, 156, 0.86, { wax: 'flow', heat: true }) +
    lavaLamp(168, 156, 0.62, { wax: 'flow', heat: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so đèn cao, thấp sao đều?', 'how test tall vs short?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    lavaLamp(125, 152, 0.8, { wax: 'bottom', heat: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altRise = q('Đèn dung nham có bóng vàng trong đế xám truyền nhiệt lên làm cục sáp cam đỏ nở ra và nổi lên.',
    'Lava lamp with yellow bulb in grey base warming orange-red wax so it expands and rises.');
  var altSink = q('Cục sáp cam đỏ lên gần nắp xám nguội dần, co thể tích lại rồi chìm xuống đáy chai.',
    'Orange-red wax near the grey cap cooling down, shrinking, and sinking back to the base.');
  var altReal = q('Hai khung số thật: chờ đèn nóng 2 tới 3 giờ mới chạy đều; đèn dung nham bán từ năm 1963.',
    'Two real-number boxes: 2 to 3 hours warm-up to flow smoothly; lava lamps first sold in 1963.');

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
    id: 'p8-lava-lamp',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Khối lượng riêng: không máy bơm, sao cục sáp trong đèn cứ nổi rồi chìm hoài?',
      'A Density & Heat extension: with no pump, why does lava-lamp wax keep rising and sinking?'),
    terms: [
      q('khối lượng riêng', 'density'),
      q('thể tích', 'volume'),
      q('lực đẩy Archimedes', 'Archimedes’ force'),
      q('nở vì nhiệt', 'thermal expansion'),
      q('truyền nhiệt', 'heat transfer'),
      q('đối lưu', 'convection')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech Science', verified: '2027-01-01',
        title: q('Thí nghiệm đối lưu trong cốc nước (thầy làm)', 'Convection in a beaker of water, done by a teacher (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=rzgCYGIKykA' },
      { kind: 'video', lang: 'en', source: 'Insider Science', verified: '2027-01-01',
        title: q('Bên trong đèn dung nham có gì? (tiếng Anh)', 'What is inside a lava lamp?'),
        url: 'https://www.youtube.com/watch?v=JIfeR_nqVUA' }
    ],
    steps: {
      hook: {
        scenario: q('Con vô quán cà phê với nhà, trên quầy có cây đèn lạ: chai thuỷ tinh đựng nước màu, mấy cục sáp đỏ cam cứ từ từ nổi lên tới nắp rồi lại từ từ chìm xuống. Không có máy bơm, không ai khuấy.',
          'At a cafe, a glass lamp holds coloured water where soft orange-red wax blobs slowly rise to the cap and then sink back down—with no pump and nobody stirring.'),
        prompt: q('Đồ nổi thường nổi luôn, đồ chìm thường chìm luôn; sao cục sáp trong đèn dung nham cứ đổi lên xuống hoài?',
          'Most things either float or sink for good—why do wax blobs in a lava lamp keep rising and sinking?'),
        figure: { svg: figHook, alt: q('Đèn dung nham có chai thuỷ tinh nước xanh, cục sáp cam đỏ đang nổi chìm cạnh dấu hỏi.', 'Lava lamp with pale-blue water and orange-red wax rising and sinking beside a question mark.') },
        options: [
          { text: q('Dưới đế đèn có cánh quạt nhỏ quay thật chậm đẩy cục sáp lên rồi thả rơi xuống', 'A hidden tiny propeller in the base slowly pushes the wax up and drops it back') },
          { text: q('Sáp nóng lên nở ra nhẹ hơn nước nên nổi; lên trên nguội co lại nên chìm', 'Wax warms, expands, and rises; near the top it cools, shrinks, and sinks') },
          { text: q('Nước trong chai tự sinh bọt khí bám chặt vào sáp kéo lên nắp rồi bọt mới vỡ', 'Liquid in the bottle makes air bubbles that carry wax up before popping at top') }
        ],
        answer: 1,
        reveal: q('Bóng đèn dưới đế làm sáp nóng nở ra, khối lượng riêng nhỏ hơn nước nên nổi; lên gần nắp sáp nguội co lại, khối lượng riêng tăng nên chìm xuống.',
          'The bulb at the base warms wax so it expands and rises; near the cap it cools, shrinks, grows denser than the liquid, and sinks.')
      },
      explore: {
        intro: q('Cây đèn mẫu chờ 90 phút thì cục sáp đầu tiên nổi ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample lamp taking 90 min for the first wax blob to rise in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-lava-lamp/lab',
        tasks: [
          { id: 'p8dn-t1', auto: true, text: q('Mở Sáp chạy sớm hay trễ? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the wax start sooner or later? Get 4 cases right on the first guess.') },
          { id: 'p8dn-t2', auto: true, text: q('Mở Chuyện này xảy ra ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does this happen? Get 4 cases right on the first guess.') },
          { id: 'p8dn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm sáp chạy sớm hơn, trễ hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make wax start sooner, later, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nở vì nhiệt, khối lượng riêng và dòng đối lưu', 'Thermal expansion, density, and convection'),
            items: [
              { svg: figHook, alt: altRise,
                text: q('Sáp và nước không tan vô nhau; lúc nguội sáp chỉ nặng hơn nước chút xíu cùng **thể tích** nên nằm đáy.', 'Wax and liquid do not mix; when cool, wax is barely denser than liquid, so it rests at the base.') },
              { svg: figRise, alt: altRise,
                text: q('Bóng đèn làm sáp nóng và **nở vì nhiệt**: khối lượng giữ nguyên, thể tích tăng nên **khối lượng riêng** giảm.', 'The bulb warms wax into **thermal expansion**: mass stays fixed while volume grows, lowering its **density**.') },
              { svg: figRise, alt: altRise,
                text: q('Khi khối lượng riêng sáp nhỏ hơn nước quanh nó, **lực đẩy Archimedes** thắng trọng lượng nên sáp nổi.', 'Once wax is less dense than nearby liquid, **Archimedes’ force** beats its weight, pushing it up.') },
              { svg: figSink, alt: altSink,
                text: q('Gần nắp, sáp **truyền nhiệt** ra ngoài, nguội và co lại nên chìm; vòng nổi chìm đó là **đối lưu**.', 'Near the cap, **heat transfer** cools and shrinks wax so it sinks; this cycle is **convection**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sáp nóng nhẹ đi, mất bớt khối lượng? Không: khối lượng vẫn vậy, chỉ thể tích lớn hơn.', 'Does warm wax lose mass? No: its mass stays exactly the same—only its volume grows.') },
          {
            type: 'check',
            question: mc('p8dn-c1', 'explain',
              q('Giả sử chủ quán thay bóng đèn sợi đốt trong đế bằng bóng đèn LED sáng y như vậy; nước vẫn sáng đẹp mà sáp nằm im dưới đáy cả ngày. Vì sao?',
                'Suppose the cafe owner replaces the filament bulb in the base with an equally bright LED bulb; the water glows nicely yet wax stays on the bottom all day. Why?'),
              [
                [q('Ánh sáng đèn LED khác màu nên cục sáp không hút được ánh sáng để nổi lên', 'LED light has a different colour, so the wax cannot soak up the light to rise'),
                  q('Nếu che kín hết ánh sáng mà đáy vẫn nóng thì con nghĩ sáp có nổi không?', 'If all the light were blocked but the base stayed hot, would the wax still rise?')],
                [q('Đèn LED toả ra ít nhiệt nên sáp không đủ nóng để nở và nhẹ hơn nước cùng thể tích', 'The LED gives off little heat, so wax never warms enough to expand and become less dense'),
                  q('Bóng LED sáng nhưng toả rất ít nhiệt nên sáp không đủ nóng để nở ra và giảm khối lượng riêng.', 'LEDs glow brightly with very little heat, so wax cannot expand enough to become less dense.'), true],
                [q('Bóng đèn LED không sinh ra từ tính mạnh ở đáy nên không đẩy được cục sáp lên trên', 'The LED bulb produces no magnetic push at the base to lift the wax blobs upward'),
                  q('Con thử nghĩ: cục nam châm có hút được cây nến không?', 'Think about it: can a magnet pull a candle?')],
                [q('Đèn LED nóng quá mức làm cục sáp chảy ra rồi dính chặt vô mặt kính đáy, không tách ra nổi', 'The LED runs far too hot, gluing the melted wax firmly to the glass bottom'),
                  q('Ở nhà, đứng gần bóng LED và bóng đèn dây tóc, bóng nào làm con thấy nóng hơn?', 'At home, which feels warmer to stand near: an LED or an old filament bulb?')]
              ],
              q('Đèn LED tuy sáng bằng bóng sợi đốt nhưng toả ra rất ít nhiệt. Sáp ở đáy không đủ nóng để nở ra nên khối lượng riêng không giảm xuống dưới nước và nằm im.',
                'Though just as bright, an LED bulb gives off very little heat. The wax never warms enough to expand below the liquid’s density, so it stays on the bottom.'),
              { svg: figC1, alt: q('Đèn dung nham đang sáng nhưng cục sáp nằm im dưới đáy chai, cạnh khung dấu hỏi.', 'A lit lava lamp with all wax resting motionless at the bottom, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về đèn dung nham', 'Two real numbers on lava lamps'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Hãng Lava ghi phải chờ đèn nóng 2 tới 3 giờ thì các cục sáp mới chạy đều.', 'The Lava company notes a lamp needs 2 to 3 hours to warm up before flowing smoothly.') },
              { svg: figRealNum, alt: altReal,
                text: q('Kiểu đèn này do ông Edward Craven Walker làm ra và bắt đầu bán từ năm 1963.', 'This lamp design was created by Edward Craven Walker and has been sold since 1963.') },
              { svg: figRise, alt: altRise,
                text: q('Chai kín không có máy bơm; chỉ cần đáy ấm hơn gần nắp là vòng nổi chìm còn tiếp.', 'The sealed bottle has no pump; as long as the base stays warmer than the top, flow continues.') },
              { svg: figSink, alt: altSink,
                text: q('Cục sáp lúc nổi lúc chìm chỉ đổi thể tích theo nhiệt độ, không biến thành chất mới.', 'Rising and sinking wax only changes volume with temperature—it never becomes a new substance.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong sáp có bọt khí kéo nó lên? Không: không có bọt khí nào, sáp tự nở ra khi nóng.', 'Do air bubbles pull the wax up? No: there are no bubbles—the wax expands by itself when warm.') },
          {
            type: 'check',
            question: mc('p8dn-c2', 'real-world',
              q('Giả sử nhóm con muốn biết phòng lạnh có làm sáp chạy trễ hơn không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether a cool room makes lava-lamp wax start later. Which test is clearest?'),
              [
                [q('Đặt một cây đèn lớn trong phòng lạnh 20 °C và một cây đèn nhỏ trong phòng ấm 28 °C', 'Place one large lamp in a 20 °C cool room and one small lamp in a 28 °C warm room'),
                  q('Khác cả cỡ đèn lẫn nhiệt độ phòng thì làm sao biết chạy trễ là do phòng lạnh hay do đèn lớn?', 'Different lamp sizes and room temperatures mix two factors—what must stay identical?')],
                [q('Bật đèn ở phòng 20 °C trước rồi đem ngay cây đèn còn đang nóng sang phòng 28 °C đo liền', 'Run the lamp at 20 °C first, then carry it still hot straight into the 28 °C room to time'),
                  q('Đèn sang phòng 28 °C đã nóng sẵn từ trước thì so thời gian khởi động có công bằng không?', 'A lamp already hot starts with a head start—is comparing warm-up times fair then?')],
                [q('Mỗi phòng 20 °C và 28 °C chỉ nhìn thoáng qua 1 lần rồi tự ước lượng xem cây nào chạy trước', 'Glance 1 time at 20 °C and at 28 °C and guess by eye which started sooner'),
                  q('Không bấm giờ và chỉ nhìn 1 lần thì có chắc chắn kết quả không bị sai lệch cảm tính không?', 'Without timing or repeats, can a single glance give a dependable result?')],
                [q('Cùng cây đèn đã nguội hẳn, bật ở phòng 20 °C và hôm khác ở 28 °C, mỗi phòng 3 lần, bấm giờ', 'Same cooled lamp at 20 °C and another day at 28 °C, 3 runs each, timing first wax rise'),
                  q('Dùng cùng cây đèn đã nguội hẳn, lặp 3 lần mỗi phòng 20 °C và 28 °C rồi bấm giờ mới chắc.', 'Using the same fully cooled lamp across 3 timed runs at 20 °C and 28 °C tests room heat cleanly.'), true]
              ],
              q('Dùng cùng một cây đèn đã nguội hẳn, bật ở phòng 20 °C rồi hôm khác ở phòng 28 °C, lặp 3 lần mỗi phòng và bấm giờ tới lúc cục sáp đầu tiên nổi giúp giữ mọi yếu tố khác giống nhau.',
                'Testing the same fully cooled lamp at 20 °C and on another day at 28 °C across 3 timed runs per room keeps everything else equal.'),
              { svg: figC2, alt: q('Hai khung phòng: bên trái xanh mát và bên phải cam ấm, mỗi bên một đèn dung nham, cạnh dấu hỏi.', 'Two room panels: cool blue left and warm amber right, each with a lava lamp, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đèn đang bật rất nóng: không chạm, không lắc, không mở nắp. Không bao giờ hâm đèn trên bếp, chai có thể nổ vỡ.',
            'A lit lamp gets very hot: never touch, shake, or open it. Never heat a lamp on a stove—the bottle can burst.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: sáp nóng nở nổi, nguội co chìm, khối lượng giữ nguyên, không chạm đèn nóng.', 'Summary: warm expands and rises, cool shrinks and sinks, mass stays constant, no touching.') },
        keyPoints: [
          { svg: figRise, alt: altRise, text: q('Sáp nóng nở ra, khối lượng riêng nhỏ hơn nước nên nổi lên.', 'Warm wax expands below the liquid’s density and rises upward.') },
          { svg: figSink, alt: altSink, text: q('Gần nắp sáp nguội co lại, khối lượng riêng tăng nên chìm xuống.', 'Near the cap it cools, shrinks, grows denser, and sinks back.') },
          { svg: figRealNum, alt: altReal, text: q('Chờ nóng 2–3 giờ mới chạy đều; đèn bán từ năm 1963.', 'Needs 2–3 hours to warm up; first sold back in 1963.') },
          { svg: figHook, alt: q('Đèn đang bật rất nóng; không chạm, không lắc, không hâm bếp.', 'Lit lamps get very hot; never touch, shake, or stove-heat.'), text: q('Không chạm, lắc, mở nắp hay hâm đèn trên bếp kẻo nổ vỡ.', 'Never touch, shake, open, or stove-heat a lamp—it can burst.') }
        ],
        links: [
          { lesson: 'p8-density', note: q('Nối với bài Khối lượng riêng: khối lượng giữ nguyên, thể tích đổi làm khối lượng riêng đổi.', 'Links to Density: constant mass with changing volume changes density.') },
          { lesson: 'p8-thermal-expansion', note: q('Nối với bài Sự nở vì nhiệt: sáp nóng nở ra, nguội co lại tạo vòng chuyển động đều.', 'Links to Thermal expansion: wax expands when heated and shrinks when cooled.') }
        ]
      },
      practice: {
        questions: [
          mc('p8dn-p1', 'connect',
            q('Nối với bài Sự nở vì nhiệt và Truyền nhiệt: chuyện nào dưới đây cũng do phần nóng nở ra nên nổi lên, phần nguội chìm xuống?',
              'Link to Thermal expansion & Heat transfer: which everyday case also happens because warm fluid expands and rises while cool sinks?'),
            [
              [q('Nước trong nồi canh đang nấu cuộn từ đáy lên mặt rồi vòng xuống thành dòng', 'Water in a simmering soup pot rolling up from the base and looping back down'),
                q('Nước nóng ở đáy nồi nở ra, khối lượng riêng giảm nên nổi lên, nước nguội chìm xuống tạo đối lưu.', 'Warm water at the pot base expands and rises while cooler water sinks—just like lamp convection.'), true],
              [q('Chiếc muỗng inox cắm trong tô canh nóng truyền nhiệt dần lên tới tận đầu cán', 'A stainless spoon sitting in hot soup carrying warmth right up to its handle'),
                q('Nhiệt đi dọc theo thân muỗng kim loại rắn có làm phần kim loại nổi lên chìm xuống không?', 'Heat moving along a solid metal spoon is conduction—does the metal rise and sink?')],
              [q('Nắng trưa chiếu thẳng qua cửa kính làm ấm nhanh cả phần lưng áo đang mặc', 'Midday sunlight shining through a window quickly warming the back of a shirt'),
                q('Giữa mặt trời và lưng áo có dòng chất lỏng nào nổi lên chìm xuống không?', 'Is any liquid rising and sinking between the Sun and your shirt?')],
              [q('Cục nước đá lạnh thả trong ly nước lọc nằm yên một hồi rồi tan thành nước', 'A cold ice cube dropped in a glass of plain water slowly melting into liquid'),
                q('Cục đá đang đổi thể, hay đang có dòng nước nóng đi lên?', 'Is the ice changing state, or is hot water rising?')]
            ],
            q('Nước trong nồi canh nóng ở đáy nở ra nên nổi lên, phần nguội hơn phía trên chìm xuống tạo dòng đối lưu giống cục sáp trong đèn. Ba chuyện kia là dẫn nhiệt, bức xạ và nóng chảy.',
              'Soup heated at the bottom expands and rises while cooler liquid sinks in a convection loop like the lamp. The others are conduction, radiation, and melting.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các hiện tượng nhiệt khác nhau cạnh khung dấu hỏi.', 'Two neutral boxes representing different heat phenomena beside a question mark.') }),
          mc('p8dn-p2', 'find-error',
            q('Bạn My nói: “Sáp nổi lên được là vì bóng đèn sáng phía dưới đẩy nó lên, tắt sáng là rớt xuống liền.” Bạn My nhầm ở đâu?',
              'My says: “Wax rises because bright light below pushes it up; switch off the light and it drops at once.” Where is My wrong?'),
            [
              [q('Nhầm vì chính phần nắp kim loại trên đầu chai hút cục sáp đi lên chứ không phải đèn', 'Wrong because the metal cap at the top pulls the wax upward rather than the bulb'),
                q('Nếu nắp kim loại hút sáp thì lúc đèn nguội cả ngày sao cục sáp vẫn nằm yên dưới đáy?', 'If the cap pulled wax up, why would wax stay at the bottom when the lamp is cool?')],
              [q('Nhầm vì khi tắt công tắc bóng đèn thì cục sáp sẽ đông cứng ngay lập tức ở giữa chai', 'Wrong because switching off the bulb freezes the wax solidly in mid-bottle at once'),
                q('Lúc mới tắt đèn, nước và sáp trong chai đã nguội ngay lập tức hay vẫn còn giữ nhiệt?', 'Right after switching off, have the liquid and wax cooled at once or are they still warm?')],
              [q('Nhầm vì nhiệt làm sáp nở ra mới nổi; vừa tắt đèn sáp còn nóng nên chạy thêm một lúc', 'Wrong: heat makes wax expand to rise; right after switch-off it stays warm and moves a bit'),
                q('Nhiệt mới làm sáp nở và nổi; vừa tắt đèn sáp vẫn còn nóng nên còn di chuyển thêm một lúc.', 'Heat—not light pressure—expands wax, so just after switch-off it stays warm and moves briefly.'), true],
              [q('Nhầm vì bóng đèn sáng quá làm nước bốc hơi, chính hơi nước mới đẩy cục sáp đi lên tới nắp', 'Wrong because bright light boils water into steam that shoves the wax upward'),
                q('Nước trong đèn dung nham có sôi sùng sục thành hơi nước để đẩy sáp lên không?', 'Does the liquid inside a lava lamp boil into steam bubbles to lift the wax?')]
            ],
            q('Thứ làm sáp nổi là nhiệt năng từ bóng đèn giúp sáp nở ra giảm khối lượng riêng, không phải ánh sáng đẩy. Vừa tắt đèn, sáp và nước vẫn còn nóng nên sáp vẫn chạy thêm một lúc trước khi nguội hẳn.',
              'Heat from the bulb expands the wax so it rises—light does not push it. Right after switch-off, the wax and liquid stay warm for a while, so motion continues briefly.'),
            { svg: figP2, alt: q('Đèn dung nham bóng trong đế vừa tắt màu xám nhưng cục sáp vẫn lơ lửng giữa chai, cạnh dấu hỏi.', 'Lava lamp with its base bulb just turned grey-off while wax still floats mid-bottle, beside a question mark.') }),
          mc('p8dn-p3', 'what-if',
            q('Giả sử xưởng pha nước trong chai đặc quá, có khối lượng riêng lớn hơn sáp cả lúc sáp nguội. Cây đèn sẽ ra sao?',
              'Suppose a factory mixes the bottle liquid too dense—denser than wax even when the wax is cool. What happens to the lamp?'),
            [
              [q('Cục sáp nằm dính yên dưới đáy chai mãi mãi dù bật bóng đèn nóng suốt nhiều giờ liền', 'The wax stays stuck on the bottom forever even when the bulb heats it for many hours'),
                q('Sáp lúc này nhẹ hơn hay nặng hơn nước cùng thể tích?', 'Is the wax now lighter or heavier than the same volume of liquid?')],
              [q('Cục sáp nổi lên sát nắp và ở luôn trên đó, không chìm trở xuống đáy được nữa', 'The wax floats right up to the cap and stays stuck there, unable to sink back down'),
                q('Vì sáp luôn nhẹ hơn nước cùng thể tích kể cả khi nguội nên nó nổi sát nắp mà không chìm.', 'Since wax stays less dense than the liquid even when cool, it floats at the top and never sinks.'), true],
              [q('Cục sáp nổi rồi chìm nhanh gấp đôi bình thường vì nước đặc đẩy cục sáp đi mạnh hơn', 'The wax rises and sinks twice as fast because denser liquid shoves it much harder'),
                q('Lên tới nắp rồi nguội đi, sáp có nặng hơn nước cùng thể tích không?', 'Once cooled near the cap, does wax get heavier than the same volume of liquid?')],
              [q('Cục sáp tự tan biến hoàn toàn vào trong nước đặc làm cả chai đổi thành một màu cam', 'The wax dissolves completely into the dense liquid, turning the whole bottle orange'),
                q('Sáp và nước trong đèn có tan vô nhau không, hay chỉ khác nhau về khối lượng riêng?', 'Do wax and lamp liquid dissolve into each other, or just differ in density?')]
            ],
            q('Nếu nước luôn có khối lượng riêng lớn hơn sáp kể cả lúc sáp nguội, lực đẩy Archimedes luôn thắng trọng lượng nên sáp nổi sát nắp và ở luôn trên đó, không chìm xuống được.',
              'If the liquid stays denser than wax even when cool, Archimedes’ force always beats weight, so the wax floats to the cap and stays there without sinking.'),
            { svg: figP3, alt: q('Đèn dung nham có cục sáp cam đỏ nổi dồn sát nắp xám phía trên cạnh khung dấu hỏi.', 'Lava lamp with orange-red wax collected right up against the grey cap beside a question mark.') }),
          {
            id: 'p8dn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử phần sáp trong đèn nặng 245 g, lúc nguội chiếm 240 cm³; nóng lên thì nở thêm 10 cm³. Khối lượng riêng của sáp lúc nóng là bao nhiêu g/cm³?',
              'Suppose the wax in a lamp has mass 245 g and volume 240 cm³ when cool; warming expands it by 10 cm³. What is its warm density in g/cm³?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: sáp 245 g, nguội 240 cm³, nở thêm 10 cm³, hỏi khối lượng riêng lúc nóng.', 'Four tiles: wax 245 g, cool 240 cm³, expands +10 cm³, asking warm density.') },
            answer: 0.98, tolerance: 0.005, unit: q('g/cm³', 'g/cm³'),
            commonErrors: [
              { value: 1.02, feedback: q('Đây là sáp lúc nguội hay lúc nóng? Thể tích lúc nóng có còn như cũ không?', 'Is this the cool wax or the warm wax? Is the warm volume still the same?') },
              { value: 24.5, feedback: q('Con đang chia cho cả cục sáp, hay chỉ cho phần mới nở thêm?', 'Are you dividing by the whole blob, or only by the part it gained?') },
              { value: 5, feedback: q('Con đang trừ gam cho xentimét khối. Hai đơn vị đó có trừ nhau được không?', 'You are subtracting cubic centimetres from grams. Can those units be subtracted?') }
            ],
            wrongFeedback: q('Lúc nóng, cục sáp nặng bao nhiêu và chiếm bao nhiêu chỗ?', 'When warm, how heavy is the blob and how much space does it fill?'),
            hint: q('Nóng lên thì điều gì đổi, điều gì giữ nguyên: khối lượng hay thể tích?', 'On warming, what changes and what stays the same: mass or volume?'),
            explain: q('Thể tích sáp lúc nóng: 240 + 10 = 250 cm³. Khối lượng riêng lúc nóng: 245 : 250 = 0,98 g/cm³.',
              'Warm wax volume: 240 + 10 = 250 cm³. Warm density: 245 / 250 = 0.98 g/cm³.')
          },
          {
            id: 'p8dn-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng một vòng chuyển động của cục sáp theo đúng thứ tự xảy ra.',
              'Put these 5 stages of one wax blob cycle in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bóng đèn làm nóng đáy chai', 'The bulb heats the bottle base') },
              { text: q('Sáp ở đáy nở ra', 'Wax at the base expands') },
              { text: q('Cục sáp nổi lên', 'The wax blob rises upward') },
              { text: q('Cục sáp nguội dần ở gần nắp', 'The wax blob cools near the cap') },
              { text: q('Cục sáp chìm trở lại đáy', 'The wax blob sinks back down') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bóng đèn làm nóng đáy chai, sáp ở đáy nở ra, cục sáp nổi lên, nguội dần ở gần nắp rồi chìm trở lại đáy.',
              'The bulb heats the base, wax expands, rises up, cools near the cap, and sinks back to the base.')
          },
          mc('p8dn-p6', 'real-world',
            q('Bảng bốn cây đèn giả sử: chờ 40 tới 180 phút, vỏ chai 38 tới 68 °C. Quán cần đèn chờ không quá 90 phút và vỏ chai không quá 50 °C. Chọn đèn nào?',
              'Four supposed lamps: wait 40 to 180 min, glass 38 to 68 °C. The cafe needs wait at most 90 min and glass at most 50 °C. Which lamp?'),
            [
              [q('Đèn A, vì chờ ngắn nhất bảng, chỉ 40 phút', 'Lamp A, because its warm-up wait is shortest at only 40 min'),
                q('Đèn A chỉ chờ 40 phút, nhưng vỏ chai 68 °C có đạt mức không quá 50 °C không?', 'Lamp A waits only 40 min, yet does 68 °C glass stay at or below 50 °C?')],
              [q('Đèn B, vì nhiệt độ vỏ chai mát nhất bảng chỉ 38 °C khi chạy', 'Lamp B, because its outer glass stays coolest at only 38 °C'),
                q('Đèn B vỏ mát 38 °C, nhưng chờ 180 phút có đạt mức không quá 90 phút không?', 'Lamp B has cool 38 °C glass, yet does 180 min wait stay at or below 90 min?')],
              [q('Đèn C, vì chờ 75 phút và nhiệt độ vỏ chai chỉ 46 °C', 'Lamp C, because wait is 75 min and glass stays at 46 °C'),
                q('Cả hai yêu cầu đều đạt: chờ chưa tới 90 phút và vỏ chưa nóng tới 50 °C.', 'Both needs are met: the wait is under 90 min and the glass stays under 50 °C.'), true],
              [q('Đèn D, vì 120 phút và 55 °C đều nằm gần mức yêu cầu của quán', 'Lamp D, since 120 min and 55 °C both sit close to the targets'),
                q('So 120 với 90 phút và 55 với 50 °C: đèn D có đạt yêu cầu cột nào không?', 'Compare 120 against 90 min and 55 against 50 °C: does Lamp D pass either?')]
            ],
            q('Đèn A vỏ quá nóng (68 °C), đèn B chờ quá lâu (180 phút), đèn D trượt cả hai (120 phút; 55 °C). Chỉ đèn C (75 phút; 46 °C) đạt cả hai mức.',
              'Lamp A gets too hot (68 °C), Lamp B waits too long (180 min), and Lamp D misses both (120 min, 55 °C). Only Lamp C (75 min, 46 °C) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cây đèn giả sử A, B, C, D với số phút chờ sáp chạy và nhiệt độ vỏ chai.', 'Table of four supposed lamps A, B, C, D showing warm-up minutes and outer glass temperature.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về đặt đèn ở quán và so chiều cao đèn, cùng một tình huống an toàn thực tế.',
          'Two supposed scenarios on cafe lamp placement and bottle height, plus one real-life safety moment.'),
        questions: [
          mc('p8dn-a1', 'real-world',
            q('Giả sử quán có hai cây đèn giống nhau bật cùng lúc: cây trái chạy đều, cây phải dưới miệng gió máy lạnh chỉ nhô lên rồi xẹp. Nghi gì và kiểm sao?',
              'Suppose two identical cafe lamps start together: left flows smoothly, right under an AC vent barely lifts then drops. Suspect what and test how?'),
            [
              [q('Nghi gió lạnh làm mất nhiệt mau; tắt nguội hẳn, chủ quán đổi chỗ hai cây, bật lại ghi giờ nổi 3 ngày', 'Suspect cold air cools it; once cold, owner swaps both lamps, restarts, logs rise times 3 days'),
                q('Chờ nguội hẳn rồi chủ quán đổi chỗ hai cây và ghi giờ sáp nổi 3 ngày giúp tách riêng tác động gió lạnh.', 'Letting both cool, swapping spots, and logging rise times over 3 days cleanly isolates the cold airflow.'), true],
              [q('Nghi bóng đèn cây phải yếu hơn; để nguyên vị trí hai cây rồi bật luôn suốt 3 ngày không tắt thử', 'Suspect a weak right bulb; leave both lamps in the same spots running nonstop for 3 full days'),
                q('Không đổi chỗ hai cây thì sao biết cây phải chạy yếu là do bóng đèn hay do luồng gió máy lạnh?', 'Without swapping spots, how can you tell a weak bulb apart from the cold AC draft?')],
              [q('Nghi cây phải thiếu sáp; chủ quán đổ thêm nước nóng vào ngoài vỏ chai cây phải rồi ghi 3 ngày', 'Suspect low wax; owner pours hot water over the right bottle outside and records for 3 full days'),
                q('Đổ nước nóng vào vỏ chai đang bật vừa nguy hiểm nứt kính vừa không kiểm chứng được gió lạnh.', 'Pouring hot water on a hot glass bottle risks cracking and never tests the cold airflow.')],
              [q('Nghi ổ cắm bên phải yếu điện; chủ quán chỉ quay nắp cây phải sang hướng khác rồi theo dõi 3 ngày', 'Suspect a weak outlet; owner merely turns the right lamp’s cap another way and watches 3 full days'),
                q('Quay cái nắp xong, chỗ đặt đèn có gì khác trước không?', 'After turning the cap, is anything different about where the lamp stands?')]
            ],
            q('Gió máy lạnh làm vỏ chai cây phải mất nhiệt nhanh nên sáp không đủ nóng để nổi cao. Chờ tắt đèn nguội hẳn, chủ quán đổi chỗ hai cây rồi bật lại và ghi giờ sáp bắt đầu nổi trong 3 ngày để kiểm chứng.',
              'Cold AC air cools the right bottle fast so wax cannot stay warm enough to rise. Once both lamps cool completely, the owner swaps their spots, switches them on, and logs first-rise times over 3 days.'),
            { svg: figA1, alt: q('Hai đèn giống nhau: bên trái sáp chạy đều, bên phải có luồng gió xanh thổi từ trên xuống và sáp nằm đáy, cạnh dấu hỏi.', 'Two identical lamps: left flowing smoothly, right under blue cold-air curves with wax at bottom, beside a question mark.') }),
          mc('p8dn-a2', 'real-world',
            q('Giả sử cô giáo muốn cho lớp coi đèn cao hay đèn thấp thì sáp đi hết một vòng lâu hơn. So sao cho công bằng?',
              'Suppose a teacher wants to show whether a tall or short lamp takes longer for one full wax cycle. How test fairly?'),
            [
              [q('Bật đèn cao ở góc mát sát cửa sổ và đèn thấp gần máy chiếu nóng rồi bấm giờ 1 vòng duy nhất', 'Run the tall lamp by a cool window and the short one near a hot projector for 1 single cycle'),
                q('Hai đèn khác chiều cao, còn khác thêm điều gì nữa? Đo một vòng có đủ chắc không?', 'Besides height, what else differs? Is timing one cycle enough?')],
              [q('Dùng đèn cao bóng mạnh và đèn thấp bóng yếu hơn, bật 3 giờ rồi bấm giờ 10 vòng trong 3 buổi', 'Use a stronger bulb in the tall lamp and a weaker one in the short lamp, warmed 3 hours, timed 10 cycles, 3 sessions'),
                q('Khác công suất bóng đèn thì tốc độ làm nóng sáp đã khác nhau sẵn, sao so chiều cao công bằng?', 'Different bulb strengths change heating speed, making the height comparison unfair.')],
              [q('Bật đèn cao trước 3 giờ cho nóng đều còn đèn thấp mới bật 30 phút rồi đứng bấm giờ ngay', 'Warm the tall lamp for 3 hours first while running the short one only 30 min before timing'),
                q('Một đèn đã nóng đều 3 giờ còn đèn kia mới bật 30 phút chưa đủ nóng thì so sao công bằng?', 'Timing one fully warmed lamp against a barely warmed one cannot compare height fairly.')],
              [q('Hai đèn cùng sáp, cùng bóng, chỉ khác chiều cao, bật đủ 3 giờ, đứng xa bấm giờ 10 vòng, 3 buổi', 'Two lamps with same wax and bulb, differing only in height, warmed 3 hours, timed 10 cycles, 3 sessions'),
                q('Giữ cùng loại sáp, cùng bóng, bật đủ 3 giờ rồi đứng xa bấm giờ 10 vòng lặp 3 buổi là công bằng.', 'Matching wax, bulb, and 3-hour warm-up across 10 cycles over 3 sessions isolates height safely.'), true]
            ],
            q('Dùng hai đèn cùng loại sáp, cùng bóng đèn, chỉ khác chiều cao chai, bật đủ 3 giờ cho ổn định rồi đứng xa bấm giờ 10 vòng mỗi đèn và lặp 3 buổi giúp so sánh công bằng và an toàn.',
              'Using two lamps with the same wax and bulb differing only in height, warming both 3 hours, and timing 10 cycles from a safe distance over 3 sessions ensures a fair test.'),
            { svg: figA2, alt: q('Đèn dung nham cao bên trái và đèn thấp hơn bên phải cùng đang chạy, cạnh khung dấu hỏi.', 'A tall lava lamp on the left and a shorter one on the right both flowing, beside a question mark.') }),
          {
            id: 'p8dn-a3', type: 'open', kind: 'explain',
            prompt: q('Đèn mới bật hoài chưa chạy, em nhỏ sốt ruột đòi cầm chai lắc cho mau và nhờ con bỏ lên bếp hâm. Con nói gì và làm gì?',
              'A newly switched-on lamp is not flowing yet; your impatient sibling wants to shake the bottle and asks you to warm it on the stove. What do you say and do?'),
            figure: { svg: figA3, alt: q('Đèn dung nham mới bật sáp còn ở đáy trên nền trung tính cạnh khung dấu hỏi.', 'A newly switched-on lava lamp with wax still at the base on a neutral card beside a question mark.') },
            points: [
              q('Ngăn em ngay: không chạm hay lắc vì chai đèn đang bật rất nóng.', 'Stop your sibling: never touch or shake a lit, very hot lamp.'),
              q('Từ chối hâm trên bếp vì đun ngoài bếp có thể làm chai nổ vỡ.', 'Refuse stove heating because heating on a stove can burst the bottle.'),
              q('Giải thích đèn cần chờ đủ giờ mới chạy; gọi người lớn nếu thấy lạ.', 'Explain lamps need time to warm; call an adult if anything looks wrong.')
            ],
            model: q('Em khoan đã, đừng đụng hay lắc chai nha! Đèn đang bật nóng lắm dễ bỏng, còn bỏ lên bếp hâm chai thuỷ tinh có thể nổ vỡ rất nguy hiểm. Đèn dung nham vốn phải chờ 2 tới 3 giờ sáp mới chạy đều; có gì lạ tụi mình gọi người lớn xem giúp nha.',
              'Hold on—do not touch or shake it! The lit bottle is very hot, and warming it on a stove could make the glass burst. Lava lamps normally take 2 to 3 hours to warm up and flow; if anything looks odd, let us ask an adult to check.'),
            explain: q('Câu trả lời tốt ngăn em chạm hay lắc chai nóng, giải thích không bao giờ hâm trên bếp kẻo nổ vỡ, và khuyên chờ đủ giờ hoặc gọi người lớn nếu đèn có gì lạ.',
              'A strong answer stops the sibling from touching or shaking the hot bottle, refuses stove heating due to bursting risk, and advises waiting or calling an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (KHÔNG tự chế đèn, KHÔNG đun nóng): lấy 1 ly nước lọc để nguội trong suốt và 1 muỗng nước đá vừa tan pha 2 giọt màu thực phẩm; rót thật nhẹ nước màu lạnh xuống sát thành ly, nhìn 1 phút coi nước màu đi đâu; làm lại 3 lần, vẽ hình từng lần; viết 2 câu: nước lạnh đi lên hay đi xuống, và chuyện đó giống cục sáp lúc nào.',
          'At-home task (DO NOT make a lamp or heat anything): take 1 clear glass of room-temperature water and 1 spoon of melted ice water with 2 drops of food colouring; gently pour the cold coloured water down the inside glass wall and watch for 1 min; repeat 3 times and sketch each; write 2 sentences: did cold water rise or sink, and which lava-lamp moment does that match?')
      },
      review: {
        cards: [
          { id: 'p8dn-r1', front: q('Vì sao cục sáp ở đáy đèn dung nham lại tự nổi lên khi bật đèn đủ lâu?', 'Why does wax at the bottom of a lava lamp rise once warmed enough?'),
            back: q('Bóng đèn làm sáp nóng nở ra: khối lượng giữ nguyên, thể tích tăng làm khối lượng riêng nhỏ hơn nước nên nổi.', 'Heat from the bulb expands wax: mass stays fixed while volume grows, so density drops below the liquid and it rises.') },
          { id: 'p8dn-r2', front: q('Vì sao lên gần nắp chai thì cục sáp lại tự chìm trở xuống đáy?', 'Why does wax near the cap sink back down to the base?'),
            back: q('Gần nắp xa bóng đèn, sáp truyền bớt nhiệt ra ngoài nên nguội và co lại, khối lượng riêng tăng lên rồi chìm.', 'Near the cap, away from the bulb, wax loses heat, cools, and shrinks until it is denser than the liquid and sinks.') },
          { id: 'p8dn-r3', front: q('Khi sáp nóng lên nở ra, khối lượng của cục sáp có nhẹ đi không?', 'When wax warms up and expands, does its mass decrease?'),
            back: q('Không: khối lượng của cục sáp giữ nguyên, chỉ thể tích tăng lên làm khối lượng riêng giảm xuống.', 'No: the wax’s mass stays the same; only its volume grows, which lowers its density.') },
          { id: 'p8dn-r4', front: q('Hai con số thật về đèn dung nham là gì?', 'What are two real numbers about lava lamps?'),
            back: q('Phải chờ đèn nóng 2 tới 3 giờ thì sáp mới chạy đều; kiểu đèn do Edward Craven Walker làm ra, bán từ năm 1963.', 'A lamp needs 2 to 3 hours to warm up smoothly; invented by Edward Craven Walker and sold since 1963.') },
          { id: 'p8dn-r5', front: q('Cần giữ nguyên tắc an toàn nào với đèn dung nham đang bật?', 'What safety rule applies to a lit lava lamp?'),
            back: q('Đèn đang bật rất nóng: không chạm, không lắc, không mở nắp và không bao giờ hâm trên bếp kẻo chai nổ vỡ.', 'Lit lamps get very hot: never touch, shake, open, or heat on a stove because the bottle can burst.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
