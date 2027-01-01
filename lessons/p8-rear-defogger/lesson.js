/* Lesson: p8-rear-defogger — Kính sau xe hơi trong lại từng dải: sao không trong đều một lượt? /
 * A rear car window clears in stripes: why not all at once?:
 * mấy sợi mảnh màu nâu trên kính sau xe hơi làm bằng bột bạc trộn bột thuỷ tinh, in lên mặt trong
 * của kính rồi nung cho dính chặt. Mỗi sợi nối từ dải bên trái sang dải bên phải; hai dải bên nối
 * với ắc quy. Khi bấm nút, mạch điện kín nên dòng điện chạy qua các sợi. Nhờ tác dụng nhiệt của
 * dòng điện, các sợi nóng lên và dẫn nhiệt sang kính. Chỗ sát sợi ấm trước nên nước bám bay hơi
 * trước, tạo thành từng dải trong rồi mới lan ra hết kính. Các sợi chỉ làm kính ấm chừng 29 °C và
 * nhiều xe tự ngắt sau chừng 15 phút để đỡ tốn điện ắc quy. Kính trước không kẻ sợi vì che mắt
 * người lái nên dùng gió ấm và khô (bài mở rộng phần Tác dụng của dòng điện, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-jl-why: p8jl-c1 p8jl-p1 p8jl-p2 p8jl-p3 p8jl-a1
 * - p8-jl-act: p8jl-c2 p8jl-p4 p8jl-p5 p8jl-p6 p8jl-a2 p8jl-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; bỏ https:// với liên kết ngoài YouTube theo chính sách công cụ):
 * - Frost Fighter [trích]: frostfighter.com/defroster-repair-fix-it-guide.htm (bột bạc trộn gốm in mặt trong kính, hai dải bên, kính ấm chừng 29 °C).
 * - CarGlassFix [trích]: carglassfix.com/what-is-rear-windshield-defroster/ (đứt một sợi chỉ một dải mờ, chốt nối rớt mất điện cả tấm, tự ngắt 15–20 phút).
 * - VietNamNet [trích]: vietnamnet.vn/tac-dung-cua-nhung-duong-ke-ngang-tren-kinh-sau-o-to-khong-phai-ai-cung-biet-2538999.html (dùng khi mưa sương, đừng cạo sợi).
 * - Nguồn Gốc Mọi Thứ [đọc trọn lời thoại, tiếng Việt]: https://www.youtube.com/watch?v=xJr5jP67ZW4
 * - Simple Things - Surprising Histories [đọc trọn lời thoại, tiếng Anh]: https://www.youtube.com/watch?v=sFJznL8SLF0
 *
 * Quy ước số liệu: hai tấm kính A/B ở p8jl-c1, 4 tấm thử bề rộng ở p8jl-c2, chốt nối ở p8jl-p3,
 * bài toán 14 sợi (3 đứt, 0,9 A mỗi sợi → 9,9 A) ở p8jl-p4, bảng 4 kiểu kính A–D ở p8jl-p6,
 * xe chở thùng gỗ ở p8jl-a1, so phim cách nhiệt ở p8jl-a2 và các ca trò 1 đều là giả sử (ghi rõ
 * trên màn hình). Hình phóng to, không đúng tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-rear-defogger/lab'].model.draw;
  var path = D.path, shape = D.shape, rect = D.rect, poly = D.poly, dot = D.dot,
    rearWindow = D.rearWindow, battery = D.battery;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    GREY = '#cbd5e1', GLASS = '#e0f2fe', WIRE = '#92400e', BUS = '#78350f', MIST = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|A|phút|giây|sợi|lần|câu|tấm|kiểu|chiếc|mức|thùng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|A|minutes?|min|seconds?|s|lines?|times?|cases?|panes?|types?|cars?|levels?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 22, 198, 144, '#f8fafc', LINE, 2, 10) +
    rearWindow(32, 42, 166, 104, { lines: 5, mist: 'med', clear: 'stripes' }) +
    go(218, 94, 244, 94, SURF, 4.5) +
    rect(250, 32, 132, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(316, 108, '?', RED, 40) +
    lab(115, 202, 'trong từng dải', 'clear stripes', BLUE) +
    lab(316, 202, 'sao vậy?', 'why so?', RED),
    238
  );

  /* ---------- learning part 1 ---------- */
  var figPrint = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    rearWindow(82, 40, 236, 114, { lines: 6, mist: 'none', clear: 'full' }) +
    lab(200, 212, 'sợi bạc in mặt trong', 'silver lines inside', WIRE),
    252
  );

  var figBus = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    battery(36, 72, 62, 44) +
    path('M48,66 V36 H134 V48', RED, 2.6) +
    path('M86,66 V154 H340 V142', BLUE, 2.6) +
    rearWindow(126, 40, 224, 108, { lines: 5, mist: 'none', clear: 'full', current: true }) +
    lab(200, 212, 'hai dải bên chia điện', 'side bars feed lines', BLUE),
    252
  );

  var figHeat = card(
    rect(16, 22, 368, 148, '#fff7ed', LINE, 2, 10) +
    rearWindow(82, 40, 236, 114, { lines: 5, mist: 'med', clear: 'stripes', heat: true, current: true }) +
    lab(200, 212, 'sát sợi ấm, trong trước', 'near line warms first', ORANGE),
    252
  );

  var figFrontBack = card(
    rect(16, 22, 168, 148, '#f8fafc', LINE, 2, 10) +
    poly('40,48 160,48 172,144 28,144', GLASS, LINE, 2.2) +
    go(72, 136, 72, 80, ORANGE, 3.6) + go(128, 136, 128, 80, ORANGE, 3.6) +
    path('M200,16 V174', GREY, 2) +
    rect(216, 22, 168, 148, '#f8fafc', LINE, 2, 10) +
    rearWindow(232, 48, 136, 96, { lines: 5, mist: 'none', clear: 'full', heat: true }) +
    lab(100, 212, 'trước: gió ấm', 'front: warm air', ORANGE) +
    lab(300, 212, 'kính sau: sợi', 'rear: lines', WIRE),
    252
  );

  /* ---------- learning part 2 ---------- */
  var figRealNum = card(
    lab(200, 22, 'Số đo thật trên xe hơi', 'Real car numbers', BLUE) +
    rect(16, 62, 368, 58, '#fff7ed', ORANGE, 2, 10) +
    lab(200, 86, 'Kính ấm chừng 29 °C', 'Glass warms to about 29 °C', ORANGE) +
    rect(16, 132, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Tự ngắt sau chừng 15 phút', 'Auto-off after about 15 min', BLUE),
    208
  );

  var figCurrentSum = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    battery(30, 72, 58, 44) +
    path('M88,94 H98 M146,94 H156', BLUE, 3.5) +
    dot(122, 94, 24, '#dbeafe', BLUE) +
    same(122, 102, 'A', BLUE, 22) +
    rearWindow(156, 40, 206, 110, { lines: 5, mist: 'none', clear: 'full', current: true }) +
    lab(200, 212, 'tổng dòng = các sợi lành', 'total = intact lines', BLUE),
    252
  );

  var figFair = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    rearWindow(32, 46, 76, 98, { lines: 4, mist: 'none', clear: 'full' }) +
    rearWindow(118, 46, 76, 98, { lines: 4, mist: 'none', clear: 'full' }) +
    rearWindow(204, 46, 76, 98, { lines: 4, mist: 'none', clear: 'full' }) +
    rearWindow(290, 46, 76, 98, { lines: 4, mist: 'none', clear: 'full' }) +
    lab(200, 212, 'chỉ đổi 1 yếu tố, lặp 3 lần', 'vary 1 factor, repeat 3x', BLUE),
    252
  );

  var figSafe = card(
    rect(16, 22, 368, 148, '#fef2f2', RED, 2, 10) +
    rearWindow(58, 42, 150, 106, { lines: 5, mist: 'none', clear: 'full' }) +
    path('M248,54 L318,140', LINE, 10, ' stroke-linecap="round"') +
    path('M258,136 L308,58', RED, 4.5, ' stroke-linecap="round"') +
    path('M248,66 L318,128', RED, 4.5, ' stroke-linecap="round"') +
    lab(200, 212, 'cài dây, đừng cạo sợi', 'buckle up, no scraping', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    rearWindow(34, 32, 132, 80, { lines: 4, mist: 'med', clear: 'stripes', heat: true }) +
    rect(216, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    rearWindow(234, 32, 132, 80, { lines: 4, mist: 'none', clear: 'full', current: true }) +
    path('M200,140 V266', GREY, 2) +
    lab(100, 168, 'làm nóng kính', 'warms glass', ORANGE) +
    lab(300, 168, 'lối đi riêng', 'own paths', BLUE) +
    lab(100, 228, 'chừng 29 °C', 'about 29 °C', AMBER) +
    lab(300, 228, 'đừng cạo sợi', 'never scrape', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 104, 142, '#f8fafc', LINE, 2, 10) +
    rearWindow(26, 42, 84, 82, { lines: 4, mist: 'med', clear: 'stripes', broken: [2] }) +
    same(68, 152, 'A', INK, 24) +
    rect(130, 22, 104, 142, '#f8fafc', LINE, 2, 10) +
    poly('146,42 218,42 224,124 140,124', GLASS, LINE, 2.2) +
    path('M150,58 H212 V74 H150 V90 H176 M192,90 H212 V106 H150', WIRE, 2.2) +
    same(182, 152, 'B', INK, 24) +
    rect(248, 36, 134, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao tấm B mờ hết?', 'why does pane B stay foggy?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(28, 48, 38, 86, GLASS, LINE, 1.8, 4) +
    rect(76, 48, 38, 86, GLASS, LINE, 1.8, 4) +
    rect(124, 48, 38, 86, GLASS, LINE, 1.8, 4) +
    rect(172, 48, 38, 86, GLASS, LINE, 1.8, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'kiểm bề rộng sợi sao?', 'how to test line width?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rearWindow(38, 44, 170, 100, { lines: 5, mist: 'none', clear: 'full', heat: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đồ nào cùng tác dụng?', 'which uses the same effect?', ORANGE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rearWindow(38, 44, 170, 100, { lines: 5, mist: 'med', clear: 'none' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sợi có phun gió không?', 'do lines blow warm air?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    battery(24, 72, 46, 36) +
    path('M48,66 V42 H74', RED, 2.4) +
    rearWindow(88, 44, 130, 96, { lines: 5, mist: 'med', clear: 'none' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chốt rớt: kính ra sao?', 'clip off: what happens?', RED),
    248
  );

  /* figP4: 4 data tiles + ? box, ZERO 9,9, 12,6, 2,7, 11 */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '14 sợi đều', '14 equal', BLUE) +
    rect(206, 14, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '0,9 A / sợi', '0.9 A / line', INK) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '3 sợi bị đứt', '3 lines broken', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'tìm tổng A', 'find total A', BLUE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'ampe kế chỉ mấy ampe?', 'what does ammeter read?', RED),
    274
  );

  /* figP5: ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 supposed rear-window types A-D, identical neutral rows, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '4', '27'],
      ['B', '21', '6'],
      ['C', '7', '13'],
      ['D', '16', '18']
    ];
    var s = lab(48, 28, 'Kiểu', 'Type', INK) +
      lab(190, 28, 'Phút', 'Min', BLUE) +
      lab(326, 28, 'Dòng (A)', 'Amp (A)', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-way="' + r[0] + '" data-min="' + r[1] + '" data-amp="' + r[2] + '"') +
        same(48, y0 + 37, r[0], INK) +
        same(190, y0 + 37, r[1], INK) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'Kiểu nào hợp cả hai mức?', 'Which fits both limits?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rearWindow(36, 44, 174, 100, { lines: 6, mist: 'med', clear: 'topHalf' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nửa dưới mờ: kiểm sao?', 'lower half foggy: test?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    poly('30,48 110,48 116,136 24,136', GLASS, LINE, 2) +
    poly('132,48 212,48 218,136 126,136', '#94a3b8', LINE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so có phim sao cho đều?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL (no green, blue, purple, orange, brown cues) */
  var figA3 = card(
    rect(20, 26, 210, 130, '#f8fafc', '#475569', 2, 10) +
    poly('44,48 206,48 216,138 34,138', '#e2e8f0', '#475569', 2) +
    path('M48,74 H202 M44,96 H206 M40,118 H210', '#64748b', 2) +
    dot(156, 94, 12, '#cbd5e1', '#475569') +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'em cạo sợi trên kính?', 'child scrapes window?', INK),
    234
  );

  var altPrint = q('Kính sau xe hơi hình thang xanh nhạt có các sợi nâu mảnh in ngang nối hai dải bên nâu đậm.',
    'Light-blue trapezoid rear car window with thin brown horizontal lines joining two dark-brown side bars.');
  var altBus = q('Ắc quy nối dây tới hai dải bên của kính sau, mũi tên xanh đậm chỉ dòng điện chạy qua các sợi ngang.',
    'Car battery wired to both side bars of the rear window, with dark-blue arrows showing current along horizontal lines.');
  var altHeat = q('Các sợi nâu trên kính sau có gợn nhiệt màu cam và dải kính trong ôm sát từng sợi giữa vùng hơi nước xám.',
    'Brown lines on the rear window with orange heat waves and clear stripes hugging each line amid grey mist.');
  var altSafe = q('Hình cảnh báo gạch chéo đỏ lên vật nhọn đặt cạnh kính sau có sợi dẫn nhiệt.',
    'Warning graphic with a red cross over a sharp tool near a rear car window with heater lines.');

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
    id: 'p8-rear-defogger',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Tác dụng của dòng điện. Kính sau xe trong từng dải ôm sợi nâu: sao không trong đều?',
      'An extension on Effects of electric current. A rear car window clears in brown-line stripes: why not all at once?'),
    terms: [
      q('dòng điện', 'electric current'),
      q('mạch điện kín', 'closed circuit'),
      q('mạch hở', 'open circuit'),
      q('nguồn điện', 'power source'),
      q('cường độ dòng điện', 'electric current strength'),
      q('ampe (A)', 'ampere (A)'),
      q('ampe kế', 'ammeter'),
      q('tác dụng nhiệt', 'thermal effect'),
      q('dẫn nhiệt', 'heat conduction'),
      q('bay hơi', 'evaporation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguồn Gốc Mọi Thứ', verified: '2027-01-02', title: q('Những đường kẻ trên kính sau xe có tác dụng gì?', 'What the lines on a rear car window do (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=xJr5jP67ZW4' },
      { kind: 'video', lang: 'en', source: 'Simple Things - Surprising Histories', verified: '2027-01-02', title: q('Vì sao kính sau xe hơi có mấy sợi kẻ ngang? (tiếng Anh)', 'Why do cars have rear window defroster lines?'), url: 'https://www.youtube.com/watch?v=sFJznL8SLF0' }
    ],
    steps: {
      hook: {
        scenario: q('Trời mưa, cả nhà ngồi xe hơi đi ăn cưới. Ba nhìn gương, phía sau trắng mờ. Ba bấm nút có ba mũi tên uốn lượn. Mấy phút sau kính trong dần thành từng dải ngang ôm sát sợi chỉ nâu rồi mới lan ra hết kính.',
          'In the rain, the family drives to a wedding. Dad checks the mirror—the rear glass is misty white. He presses a button with three wavy arrows. Minutes later, clear stripes hug each thin brown line before spreading.'),
        prompt: q('Theo con, vì sao kính sau lại trong trước ở sát từng sợi chỉ nâu rồi mới lan ra hết mặt kính?',
          'Why do you think the rear window clears right along each brown line first before clearing the rest?'),
        figure: { svg: figHook, alt: q('Kính sau xe hơi mờ xám với các dải trong ôm sát từng sợi ngang màu nâu và khung dấu hỏi.', 'A misty rear car window showing clear stripes hugging each horizontal brown line beside a question mark.') },
        options: [
          { text: q('Vì dòng điện làm nóng sợi, kính sát sợi ấm lên trước', 'Because current heats the lines and nearby glass warms first') },
          { text: q('Vì mấy sợi nâu là lưỡi gạt mảnh chạy dọc kính để gạt nước sang hai bên', 'Because the brown lines are tiny wipers that push water sideways off the glass') },
          { text: q('Vì chỉ chỗ sát sợi mới có keo chống nước nên nước không bám được ở đó', 'Because only glass beside the lines has waterproof glue so mist cannot stick there') }
        ],
        answer: 0,
        reveal: q('Mấy sợi nâu dẫn điện. Bấm nút thì dòng điện chạy qua làm sợi nóng lên, truyền nhiệt sang kính. Chỗ sát sợi ấm trước nên nước bám bay hơi trước, tạo từng dải trong rồi lan dần ra hết kính.',
          'Those brown lines conduct electricity. Pressing the switch sends current that warms the lines and glass beside them first, so mist evaporates in stripes before spreading.')
      },
      explore: {
        intro: q('Các ca ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-rear-defogger/lab',
        tasks: [
          { id: 'p8jl-t1', auto: true, text: q('Mở Kính trong lại chậm hơn hay nhanh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the rear window clear slower or faster? Get 4 cases right on the first guess.') },
          { id: 'p8jl-t2', auto: true, text: q('Mở Dòng điện làm việc chính gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the main job of the electric current? Get 4 cases right on the first guess.') },
          { id: 'p8jl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm kính trong nhanh hơn, chậm hơn, hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes clear the window faster, slower, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao kính trong thành từng dải ôm sát sợi?', 'Why does the glass clear in stripes along the lines?'),
            items: [
              { svg: figPrint, alt: altPrint,
                text: q('Các sợi nâu làm từ bột bạc trộn bột thuỷ tinh, in lên mặt trong của kính rồi nung dính chặt.', 'The brown lines are silver-glass paste printed onto the inside of the glass and baked tight.') },
              { svg: figBus, alt: altBus,
                text: q('Mỗi sợi nối riêng từ dải bên trái sang dải bên phải; hai dải bên nối với **nguồn điện** ắc quy.', 'Each line joins the left and right side bars separately; both bars connect to the battery **power source**.') },
              { svg: figHeat, alt: altHeat,
                text: q('Bấm nút thì **mạch điện kín**, **dòng điện** qua sợi có **tác dụng nhiệt**, **dẫn nhiệt** làm nước **bay hơi**.', 'Pressing the switch makes a **closed circuit**; **electric current** warms the lines by **thermal effect** and **heat conduction**.') },
              { svg: figFrontBack, alt: q('Kính trước thổi gió ấm và kính sau dùng các sợi nâu dẫn nhiệt đặt cạnh nhau.', 'Front windscreen warmed by air beside a rear window warmed by brown heater lines.'),
                text: q('Kính sát sợi ấm trước nên trong trước. Kính trước không kẻ sợi vì che mắt, nên thổi gió khô ấm.', 'Glass hugging each line warms first. Front windscreens avoid lines that block vision, using dry warm air.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Các sợi chỉ làm kính ấm chừng 29 °C, sờ không phỏng. Nhiều xe tự ngắt sau chừng 15 phút để đỡ tốn điện ắc quy.', 'The lines only warm glass to about 29 °C, safe to touch. Many cars shut off after about 15 min to save battery.') },
          { type: 'callout', kind: 'myth', text: q('Mấy sợi đó là dây giữ kính khỏi bể? Không: đó là đường cho dòng điện chạy qua để làm ấm kính.', 'Are those lines wires to keep glass from shattering? No: they carry electric current to warm the glass.') },
          {
            type: 'check',
            question: mc('p8jl-c1', 'explain',
              q('Giả sử tấm A có 12 sợi nối hai dải bên, tấm B có một sợi uốn dài. Cạo đứt mỗi tấm một chỗ: tấm A mờ một dải, tấm B mờ hết. Vì sao?',
                'Suppose pane A has 12 lines between side bars, and pane B has one snaking line. Cut one spot on each: pane A keeps one foggy stripe, pane B stays all foggy. Why?'),
              [
                [q('Sợi uốn cong ở tấm B có quá nhiều khúc cua nên dòng điện chạy không nổi qua hết tấm kính', 'Pane B’s snaking line has too many bends for electric current to travel across the glass'),
                  q('Trước khi bị cạo đứt, dòng điện có chạy được qua sợi uốn cong của tấm B không?', 'Before the scratch, could electric current still travel through pane B’s curved line?')],
                [q('Tấm B chỉ có một đường đi nên đứt một chỗ là mạch hở hết; tấm A các sợi kia vẫn còn lối đi riêng', 'Pane B has one path so one break opens the circuit; pane A’s other lines keep separate paths'),
                  q('Tấm B chỉ có một lối duy nhất nên hở một chỗ là tắt hết, còn tấm A mỗi sợi có đường riêng.', 'One path means one gap stops everything, while pane A gives every line its own path.'), true],
                [q('Tấm B bị cạo mất nhiều bột bạc hơn nên phần mực còn lại không còn dẫn điện nữa', 'Pane B lost more silver paste when scraped so the remaining ink stopped conducting'),
                  q('Mỗi tấm bị cạo đứt mấy chỗ? Phần mực còn lại có mất đi đâu không?', 'How many spots were scraped on each pane? Did the rest of the ink go anywhere?')],
                [q('Ở tấm A, 12 sợi đặt gần nhau đẩy được dòng điện nhảy qua khe đứt sang phía bên kia', 'On pane A, 12 close lines push electric current to jump across the broken gap'),
                  q('Đề nói ở tấm A, dải có sợi đứt thì trong hay mờ?', 'On pane A, does the question say the broken line’s stripe cleared or stayed foggy?')]
              ],
              q('Tấm B chỉ có một sợi duy nhất nên đứt một chỗ là cả mạch bị hở. Tấm A nối từng sợi riêng giữa hai dải bên nên đứt một sợi chỉ làm mờ đúng dải đó, các sợi còn lại vẫn có mạch kín.',
                'Pane B has one single path so one cut opens the whole circuit. Pane A connects each line separately between side bars, so other lines stay closed.'),
              { svg: figC1, alt: q('Tấm kính A có bốn sợi ngang một sợi đứt cạnh tấm kính B một sợi uốn dài bị đứt và khung dấu hỏi.', 'Pane A with four horizontal lines (one cut) beside pane B with one snaking line cut and a question mark.') })
          },
          {
            type: 'chain',
            title: q('Đo dòng điện tổng, kiểm thử công bằng và an toàn', 'Measuring total current, fair tests and safety'),
            items: [
              { svg: figCurrentSum, alt: q('Ắc quy nối qua ampe kế chữ A tới hai dải bên của kính sau với các sợi ngang.', 'Battery wired through an ammeter A to both side bars of a rear window with horizontal lines.'),
                text: q('**Cường độ dòng điện** đo bằng **ampe kế**, đơn vị **ampe (A)**. Tổng dòng bằng cộng các sợi lành.', '**Electric current strength** is measured by an **ammeter** in **amperes (A)**. Battery current equals the sum of intact lines.') },
              { svg: figRealNum, alt: q('Thẻ số đo thật trên xe hơi: kính ấm chừng 29 °C và nhiều xe tự ngắt sau 15 phút.', 'Real car numbers card: glass warms to about 29 °C and many cars shut off after 15 min.'),
                text: q('Không phải xe nào cũng có sợi trên kính sau. Khi một sợi hỏng sẽ tạo **mạch hở** riêng ở sợi đó.', 'Not every car has rear-window lines. A damaged line creates an **open circuit** along that line alone.') },
              { svg: figFair, alt: q('Bốn tấm kính giống nhau xếp hàng ngang trong phòng thử nghiệm để đo một yếu tố riêng lẻ.', 'Four identical glass panes lined up in a lab to test one factor on its own.'),
                text: q('Ở phòng thử nghiệm, muốn kiểm riêng một yếu tố phải giữ các yếu tố khác giống hệt và đo lặp lại.', 'In a lab, testing one factor alone requires keeping every other factor identical and repeating measurements.') },
              { svg: figSafe, alt: altSafe,
                text: q('Sợi in mỏng trên mặt trong dễ trầy. Ngồi xe cần cài dây an toàn và để thợ sửa khi kính hư.', 'Printed lines inside scratch easily. Wear a seat belt in cars and let a technician fix damaged glass.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phải nóng như bàn ủi mới hết mờ? Không: kính chỉ cần ấm hơn một chút là nước bám đã bay hơi dần.', 'Must the glass get as hot as an iron to clear? No: warming it just a little evaporates the mist steadily.') },
          {
            type: 'check',
            question: mc('p8jl-c2', 'real-world',
              q('Giả sử phòng thử nghiệm muốn biết riêng BỀ RỘNG của sợi có làm kính ấm khác đi không. Cách nào chắc nhất?',
                'Suppose a lab wants to test whether line WIDTH alone changes how warm the glass gets. Which test is best?'),
              [
                [q('Thử trên 4 chiếc xe khác hãng nhau, mỗi xe có một bề rộng sợi khác nhau rồi so sánh', 'Test 4 cars of different makes, each with a different line width, and compare them'),
                  q('Bốn hãng xe khác nhau còn khác cỡ kính, số sợi và ắc quy; có tách riêng được bề rộng sợi không?', 'Different car makes also differ in glass size, line count and battery—can that isolate width?')],
                [q('Dùng 4 tấm kính vừa đổi bề rộng sợi vừa đổi luôn số sợi trên mỗi tấm rồi đo nhiệt độ', 'Use 4 glass panes changing both line width and number of lines, then measure temperature'),
                  q('Nếu vừa đổi bề rộng vừa đổi số sợi thì sao biết nhiệt độ khác là do yếu tố nào?', 'If both width and line count change together, how can you tell which caused the difference?')],
                [q('Chỉ lấy một tấm kính duy nhất rồi đo nhiệt độ thật kĩ 12 lần liên tiếp để lấy trung bình', 'Take just one glass pane and measure its temperature carefully 12 times in a row'),
                  q('Nếu chỉ đo một tấm có duy nhất một bề rộng thì lấy gì để so sánh các bề rộng khác nhau?', 'If you test only one width on one pane, what can you compare it against?')],
                [q('Dùng 4 tấm kính y nhau, cùng ắc quy và số sợi, chỉ đổi 4 bề rộng, đo sau 5 phút, lặp 3 lần', 'Use 4 identical panes, same battery & line count, vary 4 widths, measure at 5 min, repeat 3x'),
                  q('Giữ giống tấm kính, ắc quy, số sợi và thời gian, chỉ đổi bề rộng và lặp 3 lần tách đúng nguyên nhân.', 'Keeping panes, battery, line count and time equal while varying only width 3 times isolates the cause.'), true]
              ],
              q('Muốn kiểm riêng bề rộng sợi, phòng thử nghiệm dùng 4 tấm kính y nhau, cùng ắc quy, cùng số sợi, chỉ đổi 4 bề rộng sợi, đo nhiệt độ sau 5 phút và lặp 3 lần.',
                'To isolate line width, the lab uses 4 identical panes with the same battery and line count, varies only 4 widths, measures at 5 min and repeats 3 times.'),
              { svg: figC2, alt: q('Bốn tấm kính giống nhau xếp hàng ngang bên trái và khung dấu hỏi bên phải.', 'Four identical glass panes lined up on the left beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ngồi xe: cài dây an toàn, ngồi yên. Đừng cạo, đừng chọc vô mấy sợi trên kính. Kính sau hư thì để thợ sửa.', 'In a car: buckle your seat belt and sit still. Never scrape or poke the rear-window lines. Leave repairs to a technician.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bản đồ tóm tắt bốn ý chính: tác dụng nhiệt, lối đi riêng, ấm chừng 29 °C và đừng cạo sợi.', 'Summary map of four key ideas: thermal effect, own paths, warms ~29 °C and never scrape.') },
        keyPoints: [
          { svg: figPrint, alt: altPrint, text: q('Sợi bạc-thuỷ tinh in mặt trong kính, nối giữa hai dải bên.', 'Silver-glass lines print inside the glass between two side bars.') },
          { svg: figHeat, alt: altHeat, text: q('Dòng điện làm sợi nóng lên, chỗ sát sợi trong trước.', 'Current warms the lines, so glass hugging each line clears first.') },
          { svg: figBus, alt: altBus, text: q('Mỗi sợi có đường đi riêng nối giữa hai dải bên.', 'Each horizontal line has its own path between both side bars.') },
          { svg: figSafe, alt: altSafe, text: q('Cài dây an toàn, đừng cạo sợi; kính hư để thợ sửa.', 'Buckle up, never scrape lines; leave damaged glass to technicians.') }
        ],
        links: [
          { lesson: 'p8-current-effects', note: q('Mở rộng bài Tác dụng của dòng điện: sợi trên kính sau dùng tác dụng nhiệt để làm ấm kính.', 'Extends Effects of electric current: rear-window lines use the thermal effect to warm the glass.') },
          { lesson: 'p8-circuits', note: q('Nối với bài Mạch điện: mỗi sợi nối hai dải bên tạo mạch kín riêng; chỗ hở chỉ ngắt đường đi bị hở.', 'Links to Electric circuits: each line forms its own closed path; a break opens only that path.') }
        ]
      },
      practice: {
        questions: [
          mc('p8jl-p1', 'connect',
            q('Nối với bài Tác dụng của dòng điện: đồ nào dưới đây cũng nhờ chính tác dụng nhiệt giống mấy sợi trên kính sau xe?',
              'Connecting to Effects of electric current: which device also relies mainly on the thermal effect like rear-window lines?'),
            [
              [q('Cái máy uốn tóc có thanh kim loại nóng lên để tạo lọn tóc', 'A hair curler whose metal barrel heats up to shape curls'),
                q('Máy uốn tóc dùng dòng điện làm nóng thanh nhiệt, giống tác dụng nhiệt ở mấy sợi trên kính sau.', 'A hair curler uses the thermal effect to heat its barrel, just like rear-window heater lines.'), true],
              [q('Đèn LED nhỏ xíu ở góc máy báo ti vi đang mở nguồn điện', 'A tiny LED dot at the corner showing the TV power is on'),
                q('Đèn LED báo nguồn dùng tác dụng nhiệt hay tác dụng phát sáng là chính?', 'Does a tiny power LED rely mainly on heating or on giving off light?')],
              [q('Bể mạ bạc dùng dòng điện để phủ lớp bạc mỏng cho cái muỗng', 'A silver-plating bath using current to coat a spoon with silver'),
                q('Tách bạc từ dung dịch phủ lên muỗng là tác dụng nhiệt hay tác dụng hoá học?', 'Depositing silver from solution onto a spoon is which effect of electric current?')],
              [q('Máy trị liệu y tế phát xung điện nhỏ làm bắp cơ giật nhẹ', 'A medical therapy unit sending tiny pulses to twitch muscles'),
                q('Làm bắp cơ giật nhẹ là tác dụng sinh lí hay tác dụng nhiệt của dòng điện?', 'Making muscles twitch gently is the physiological effect or the thermal effect?')]
            ],
            q('Máy uốn tóc khai thác tác dụng nhiệt giống mấy sợi trên kính sau. Đèn LED báo nguồn dùng tác dụng phát sáng, bể mạ bạc dùng tác dụng hoá học, còn máy trị liệu cơ dùng tác dụng sinh lí.',
              'A hair curler uses the thermal effect like rear-window lines. An LED uses light, silver plating uses chemistry, and muscle therapy uses the physiological effect.'),
            { svg: figP1, alt: q('Kính sau xe hơi có các sợi nâu toả gợn nhiệt màu cam, cạnh khung dấu hỏi.', 'A rear car window with brown lines showing orange heat waves, beside a question mark box.') }),
          mc('p8jl-p2', 'find-error',
            q('Giả sử bạn Khôi nói: “Bấm nút thì mấy sợi trên kính sau phun gió ấm ra thổi nước bay đi.” Nhận xét nào chỉ đúng chỗ sai của Khôi?',
              'Suppose Khoi says: “Pressing the switch makes the rear-window lines blow warm air to push mist away.” Which reply spots his error?'),
            [
              [q('Khôi đúng vì các sợi nâu thực chất là ống khí mảnh nối từ máy lạnh ra kính sau', 'Khoi is right because the brown lines are tiny air pipes running from the air conditioner'),
                q('Các sợi nâu được in lên kính bằng thứ gì? Bên trong có rỗng không?', 'What are the brown lines printed with? Are they hollow inside?')],
              [q('Khôi sai vì các sợi phun gió lạnh chứ không phun gió ấm để hút nước ra ngoài', 'Khoi is wrong because the lines blow cold air rather than warm air to pull water off'),
                q('Trên mấy sợi in bằng mực bạc đó có lỗ thổi gió nào không?', 'Do printed silver-paste lines have any holes to blow air at all?')],
              [q('Khôi sai: sợi không có lỗ phun gió; sợi nóng lên, truyền nhiệt sang kính để nước bay hơi', 'Khoi is wrong: lines blow no air; they heat up and warm the glass so mist evaporates'),
                q('Mấy sợi in đặc trên kính không phun gió; dòng điện làm sợi nóng, dẫn nhiệt sang kính làm nước bay hơi.', 'Printed lines do not blow air; electric current heats them, warming the glass so mist evaporates.'), true],
              [q('Khôi sai vì kính sau không dùng điện mà chỉ tự trong lại nhờ gió ngoài trời thổi vào', 'Khoi is wrong because the rear window uses no electricity and clears only from outside wind'),
                q('Nếu chỉ nhờ gió ngoài trời thì sao kính lại trong thành từng dải ôm sát sợi ngay sau khi bấm nút?', 'If outside wind did it, why do clear stripes hug each line right after pressing the switch?')]
            ],
            q('Các sợi in trên kính sau đặc, không có lỗ phun gió. Khi có dòng điện, sợi nóng lên rồi dẫn nhiệt sang mặt kính làm nước bám bay hơi dần.',
              'The printed lines are solid with no air vents. Electric current heats them, and heat conducts into the glass so water evaporates.'),
            { svg: figP2, alt: q('Kính sau xe hơi đang mờ với các sợi ngang màu nâu, cạnh khung dấu hỏi.', 'A misty rear car window with horizontal brown lines, beside a question mark box.') }),
          mc('p8jl-p3', 'what-if',
            q('Giả sử cái chốt nối dây từ ắc quy vô dải bên trái của kính sau bị rớt ra. Khi bấm nút sấy, tấm kính sau dễ ra sao?',
              'Suppose the clip joining the battery wire to the left side bar of the rear window falls off. Press the switch: what happens to the window?'),
            [
              [q('Chỉ nửa bên trái bị mờ còn nửa bên phải vẫn trong lại bình thường như mọi khi', 'Only the left half stays foggy while the right half still clears normally as usual'),
                q('Muốn có dòng điện chạy qua các sợi ngang, mạch điện phải kín qua mấy dải bên?', 'For current to flow across the horizontal lines, must the circuit close through both side bars?')],
              [q('Cả tấm kính vẫn mờ vì mạch bị hở, không sợi ngang nào có dòng điện chạy qua', 'The whole window stays foggy because the circuit is open, with no current in any line'),
                q('Chốt nối vô dải bên trái rớt ra làm hở đường dẫn chung, nên không sợi nào nóng lên được.', 'Dropping the left-bar clip opens the main path, so no line receives current or heats up.'), true],
              [q('Kính vẫn trong lại đều cả tấm nhưng chậm hơn một chút vì điện đi vòng qua dải phải', 'The whole window still clears evenly, just slower as current loops through the right bar'),
                q('Nếu chỉ nối một đầu ở dải bên phải mà đầu trái bị hở, dòng điện có đi thành vòng kín được không?', 'With only the right bar connected and the left end open, can current form a closed loop?')],
              [q('Mấy sợi trên kính nóng rực lên gấp đôi vì toàn bộ dòng điện dồn hết sang dải phải', 'The lines get twice as hot because all the electric current piles into the right side bar'),
                q('Chốt rớt ra rồi thì dòng điện từ ắc quy đi đường nào tới dải phải?', 'With the clip off, what path could current take from the battery to the right bar?')]
            ],
            q('Dây từ ắc quy nối vô dải bên trái bị rớt làm mạch điện bị hở hoàn toàn. Không có dòng điện qua bất kì sợi nào nên cả tấm kính vẫn mờ.',
              'Disconnecting the wire at the left side bar opens the entire circuit. Without current in any line, the whole window stays foggy.'),
            { svg: figP3, alt: q('Ắc quy có đầu dây đứt rời trước dải bên trái của kính sau đang mờ, cạnh khung dấu hỏi.', 'A battery with a disconnected wire before the left side bar of a misty rear window, beside a question mark.') }),
          {
            id: 'p8jl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử kính sau có 14 sợi giống nhau, mỗi sợi lành có dòng 0,9 A, tổng dòng từ ắc quy bằng tổng các sợi. Có 3 sợi bị đứt. Ampe kế ở dây ắc quy chỉ mấy ampe?',
              'Suppose a rear window has 14 identical lines, each intact line carrying 0.9 A, and battery current equals the sum of all lines. If 3 lines are broken, what does the ammeter on the battery wire read?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 14 sợi giống nhau, 0,9 A mỗi sợi, 3 sợi bị đứt, tìm tổng A, cùng ô dấu hỏi.', 'Four supposed data tiles: 14 equal lines, 0.9 A per line, 3 lines broken, find total A, plus a question mark.') },
            answer: 9.9, tolerance: 0, unit: q('A', 'A'),
            commonErrors: [
              { value: 12.6, feedback: q('Trong số sợi con vừa tính, có sợi nào không còn dòng điện không?', 'Among the lines you counted, do any carry no current now?') },
              { value: 2.7, feedback: q('Mấy sợi con vừa tính có còn dòng điện chạy qua không?', 'Do the lines you just counted still carry any current?') },
              { value: 0.9, feedback: q('Ampe kế mắc ở dây của một sợi, hay ở dây chung từ ắc quy?', 'Is the ammeter on a single line, or on the shared wire from the battery?') }
            ],
            wrongFeedback: q('Con thử hỏi: những sợi nào còn có dòng điện chạy qua?', 'Ask yourself: which lines still have current running through them?'),
            hint: q('Sợi đứt thì mạch ở sợi đó ra sao? Vậy dòng điện từ ắc quy chia cho những sợi nào?', 'What happens to the circuit along a broken line? So which lines share the battery current?'),
            explain: q('Số sợi còn lành: 14 − 3 = 11 sợi. Tổng cường độ dòng điện: 11 · 0,9 = 9,9 A.',
              'Intact lines: 14 − 3 = 11 lines. Total current: 11 × 0.9 = 9.9 A.')
          },
          {
            id: 'p8jl-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm trong kính sau xe hơi theo đúng thứ tự xảy ra.',
              'Put these five stages of clearing a rear car window in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Người lái bấm nút bật mạch', 'The driver presses the switch to close the circuit') },
              { text: q('Dòng điện đi từ ắc quy tới dải bên của kính', 'Current flows from the battery to the side bars') },
              { text: q('Dòng điện chạy qua các sợi ngang', 'Current runs across the horizontal lines') },
              { text: q('Sợi nóng lên, truyền nhiệt sang kính', 'The lines heat up and conduct heat to the glass') },
              { text: q('Nước bám bay hơi, kính trong lại', 'Mist evaporates and the window clears') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Nước bám chỉ bay hơi được khi chuyện gì đã xảy ra rồi?', 'What must already have happened before the mist can evaporate?'),
            explain: q('Người lái bấm nút đóng mạch trước, dòng điện đi từ ắc quy tới dải bên, chạy qua các sợi ngang làm sợi nóng lên và truyền nhiệt sang kính, cuối cùng nước bám bay hơi làm kính trong lại.',
              'First the driver closes the switch, current flows to the side bars and across the lines, heating the glass until mist evaporates.')
          },
          mc('p8jl-p6', 'real-world',
            q('Bảng 4 kiểu kính sau giả sử (thời gian 4 tới 21 phút; dòng điện 6 tới 27 A). Hãng xe cần kính trong lại sau nhiều nhất 10 phút và dòng điện nhiều nhất 15 A. Chọn kiểu nào?',
              'Table of 4 supposed rear-window types (time 4 to 21 min; current 6 to 27 A). The carmaker needs clearing in at most 10 min and current at most 15 A. Which fits?'),
            [
              [q('Kiểu A vì kính trong chỉ mất 4 phút là nhanh nhất bảng nên bỏ qua cột dòng điện', 'Type A because clearing takes just 4 min, ignoring the current column'),
                q('Kiểu A nhanh nhất bảng, còn cột dòng điện thì sao?', 'Type A is the fastest, but what does the current column say?')],
              [q('Kiểu B vì dòng điện chỉ 6 A là nhỏ nhất bảng, tiết kiệm ắc quy nhất', 'Type B because 6 A is the smallest current in the table, saving battery'),
                q('Kiểu B ít tốn điện nhất bảng, còn cột thời gian thì sao?', 'Type B uses the least current, but what does the time column say?')],
              [q('Kiểu C vì mất 7 phút và dòng điện 13 A, đạt cả hai yêu cầu', 'Type C: 7 min clearing and 13 A current meet both limits'),
                q('Kiểu C vừa không quá 10 phút (7 phút) vừa không quá 15 A (13 A).', 'Type C stays within 10 min (7 min) and within 15 A (13 A).'), true],
              [q('Kiểu D vì hai số 16 phút và 18 A nằm ở khoảng giữa bảng', 'Type D because 16 min and 18 A sit near the middle of the table'),
                q('Con đặt từng số của kiểu D cạnh mức hãng xe cần, số nào đạt?', 'Put each number for Type D beside what the maker needs. Which one passes?')]
            ],
            q('Kiểu A cần 27 A, quá mức 15 A. Kiểu B mất 21 phút, quá 10 phút. Kiểu D quá cả hai mức. Chỉ kiểu C đạt cả hai.', 'Type A needs 27 A, over the 15 A limit. Type B takes 21 min, over 10 min. Type D is over both limits. Only Type C meets both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu kính sau giả sử: A 4 phút 27 A; B 21 phút 6 A; C 7 phút 13 A; D 16 phút 18 A.', 'Table of four supposed rear-window types: A 4 min 27 A; B 21 min 6 A; C 7 min 13 A; D 16 min 18 A.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về nửa kính sau bị mờ, so sánh kính dán phim và an toàn khi ngồi xe. Các tình huống đều là giả sử.',
          'Three situations about a half-foggy rear window, comparing tinted glass, and car safety. All situations are made up.'),
        questions: [
          mc('p8jl-a1', 'real-world',
            q('Giả sử từ tuần rồi, nửa dưới kính sau mờ hoài, nửa trên vẫn trong; ắc quy và nút tốt. Tuần rồi cậu chở mấy thùng gỗ cao tì sát kính sau suốt đường đèo. Nghi gì và kiểm sao?',
              'Suppose the lower half of the rear window stays foggy while the upper half clears; battery and switch work. Last week tall wooden crates rubbed the glass on a mountain road. Suspect and test?'),
            [
              [q('Nghi cạnh thùng cọ đứt các sợi nửa dưới; thợ soi từng sợi, đo dòng từng sợi, vá thử một sợi coi dải đó có trong lại không', 'Suspect crates scratched lower lines; technician inspects and tests current per line, repairs one to see if its stripe clears'),
                q('Kiểm từng sợi bằng mắt và máy đo rồi vá thử một sợi sẽ xác định đúng lỗi tại các sợi nửa dưới.', 'Inspecting, testing current per line, and repairing one stripe directly confirms the lower-line break.'), true],
              [q('Nghi ắc quy xe đã yếu hẳn; thay bình ắc quy mới dung lượng lớn hơn rồi chạy xe ngoài nắng một tuần để xem kính có hết mờ không', 'Suspect a weak car battery; install a larger battery and drive in sunlight for a week to see if the lower glass clears up'),
                q('Nếu ắc quy yếu thì nửa trên của kính có trong lại được không?', 'If the battery were weak, could the upper half still clear?')],
              [q('Nghi nút bấm trên bảng điều khiển bị lờn tiếp điểm; tháo thay nút mới rồi bấm thử liên tục năm lần khi trời nắng ráo', 'Suspect a worn dashboard switch contact; replace the switch with a new one and press it five times in dry sunny weather'),
                q('Nếu nút bấm hư thì chỉ nửa dưới mờ, hay cả tấm đều mờ?', 'If the switch were bad, would only the lower half fog, or the whole window?')],
              [q('Nghi bụi đường đèo bám kín nửa dưới kính; lấy nước xà bông rửa mặt ngoài cho sạch rồi để xe đậu trong nhà một đêm', 'Suspect road dust coats the lower glass; wash the outside with soapy water, then park the car indoors overnight'),
                q('Lớp mờ nằm ở mặt nào của kính? Rửa mặt ngoài có đụng tới nó không?', 'Which side of the glass is the mist on? Would washing the outside reach it?')]
            ],
            q('Nửa trên vẫn trong cho thấy ắc quy và nút bấm bình thường. Cạnh thùng gỗ tì sát mặt trong dễ cọ đứt các sợi nửa dưới; thợ soi, đo dòng từng sợi rồi vá thử một sợi sẽ kiểm đúng nguyên nhân.',
              'The upper half clearing rules out the battery and switch. Crates rubbing the inside likely broke lower lines; a technician can inspect, test current per line, and repair one stripe to confirm.'),
            { svg: figA1, alt: q('Kính sau xe hơi có nửa trên trong rõ còn nửa dưới vẫn phủ chấm mờ xám, cạnh khung dấu hỏi.', 'A rear car window with a clear upper half and misty grey lower half, beside a question mark box.') }),
          mc('p8jl-a2', 'real-world',
            q('Giả sử muốn biết kính sau dán phim cách nhiệt có lâu trong hơn kính không dán không. Cách so nào công bằng nhất?',
              'Suppose you want to know whether a rear window with heat-insulating film clears slower than an untinted one. Which comparison is fairest?'),
            [
              [q('Đo xe nhà mình có dán phim vào buổi sáng mưa lạnh, rồi đo xe chú hàng xóm không dán phim vào buổi trưa nắng ấm', 'Measure your tinted family car on a cold rainy morning, then a neighbour’s untinted car on a warm sunny noon'),
                q('Ngoài lớp phim, hai lần đo còn khác nhau những gì nữa?', 'Besides the film, what else differs between the two measurements?')],
              [q('Lấy tấm kính có dán phim nối ắc quy yếu và tấm không dán nối ắc quy đầy, cùng phun sương rồi bấm giờ một lần', 'Connect the tinted pane to a weak battery and the untinted pane to a full battery, mist both, and time once'),
                q('Ắc quy yếu và ắc quy đầy có làm sợi nóng lên như nhau không?', 'Would a weak battery and a full one heat the lines equally?')],
              [q('Dán phim lên tấm kính có 8 sợi và để trần tấm kính có 16 sợi, đặt trong cùng phòng lạnh rồi bấm giờ xem tấm nào nhanh hơn', 'Put film on an 8-line pane and leave a 16-line pane bare in the same cold room, then time both'),
                q('Kính 8 sợi và kính 16 sợi có ấm lên nhanh như nhau không?', 'Would an 8-line pane and a 16-line pane warm up equally fast?')],
              [q('Hai tấm kính cùng cỡ, cùng số sợi, cùng ắc quy và phòng lạnh, phun sương như nhau, chỉ khác có phim, bấm giờ 3 lần', 'Two equal panes, same lines, battery & cold room, equal mist, differing only in film, timed 3 times'),
                q('Giữ giống cỡ kính, số sợi, ắc quy, phòng lạnh và lượng sương, chỉ khác có phim và lặp 3 lần là công bằng nhất.', 'Matching size, lines, battery, room and mist while varying only film across 3 trials is fairest.'), true]
            ],
            q('Để kiểm riêng ảnh hưởng của phim cách nhiệt, cần hai tấm kính cùng cỡ, cùng số sợi, cùng ắc quy, cùng phòng lạnh, phun sương như nhau, chỉ khác có phim hay không và bấm giờ 3 lần.',
              'To isolate tint film, use two identical panes with equal lines, battery, cold room and mist, differing only in film, and time 3 trials.'),
            { svg: figA2, alt: q('Một tấm kính sau xanh nhạt đặt cạnh tấm kính sau phủ màu xám tối, cạnh khung dấu hỏi.', 'A clear pale-blue rear glass pane beside a dark tinted pane, next to a question mark box.') }),
          {
            id: 'p8jl-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ ngồi ghế sau, lấy đồng xu cạo mấy sợi nâu trên kính cho vui lúc xe đang chạy. Con nói gì và làm gì ngay lúc đó?',
              'A younger sibling in the back seat starts scraping the brown rear-window lines with a coin while the car is moving. What do you say and do right away?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ tấm kính sau có các đường ngang và hình tròn nhỏ đặt cạnh khung dấu hỏi.', 'Neutral frame showing a rear window with horizontal lines and a small disc beside a question mark.') },
            points: [
              q('Kêu em ngừng tay ngay, không cạo hay chọc vô mấy sợi trên kính.', 'Tell the child to stop right away and never scrape or poke the lines.'),
              q('Giải thích ngắn: sợi đứt thì kính sẽ mờ, ba không thấy xe phía sau.', 'Explain briefly: broken lines leave foggy glass so Dad cannot see behind.'),
              q('Nhắc em ngồi yên, cài dây an toàn và báo cho ba mẹ biết.', 'Remind the child to sit still with seat belt buckled and tell parents.')
            ],
            model: q('Mình kêu em ngừng ngay, cất đồng xu đi. Mình nói nhẹ: mấy sợi nâu giúp kính trong lại khi trời mưa; cạo đứt thì kính mờ, ba không thấy xe phía sau. Mình nhắc em ngồi yên, cài dây an toàn rồi nói cho ba mẹ biết.', 'I tell my sibling to stop right away and put the coin away. I explain that the brown lines clear the mist; if they break, Dad cannot see cars behind us. I remind them to sit still, stay buckled, and we tell our parents.'),
            explain: q('Câu trả lời tốt gồm: kêu em ngừng ngay; giải thích sợi đứt làm kính mờ khiến ba khó thấy phía sau; nhắc em ngồi yên cài dây an toàn và báo ba mẹ biết.',
              'A strong answer includes: stopping the child right away; explaining that broken lines block rear view; reminding them to sit buckled and telling parents.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không đụng đồ điện): lấy hai cái muỗng inox giống nhau. Ngâm một cái trong tô nước ấm vừa tay chừng 1 phút rồi lau khô, cái kia để nguyên. Hà hơi vô mặt sau mỗi muỗng một lần, đếm số giây tới khi hết mờ. Làm 3 lần, kẻ bảng ghi lại. Viết 2 câu: muỗng nào hết mờ nhanh hơn, và muỗng đó giống chỗ nào trên kính sau xe.',
          'At-home task (touch no electrical items): take two identical stainless-steel spoons. Dip one in a bowl of comfortably warm water for about 1 min then dry it; leave the other as is. Breathe once on the back of each spoon and count seconds until it clears. Repeat 3 times in a table. Write 2 sentences: which spoon cleared faster, and which spot on a rear car window it resembles.')
      },
      review: {
        cards: [
          { id: 'p8jl-r1', front: q('Mấy sợi màu nâu trên kính sau xe hơi làm bằng gì và đặt ở đâu?', 'What are the brown lines on a rear car window made of, and where are they placed?'),
            back: q('Chúng làm bằng bột bạc trộn bột thuỷ tinh dẫn điện, in lên mặt trong của kính rồi nung dính chặt, nối giữa hai dải bên.', 'They are conductive silver-glass paste printed onto the inside of the glass and baked tight between two side bars.') },
          { id: 'p8jl-r2', front: q('Vì sao bấm nút sấy thì kính sau trong thành từng dải ngang trước rồi mới lan ra hết kính?', 'Why does a rear window clear in horizontal stripes first before clearing completely?'),
            back: q('Dòng điện qua các sợi có tác dụng nhiệt làm sợi nóng lên và dẫn nhiệt sang kính; chỗ sát sợi ấm trước nên nước bám bay hơi trước.', 'Electric current heats the lines by thermal effect and conducts heat to the glass; glass hugging each line warms first so mist evaporates there first.') },
          { id: 'p8jl-r3', front: q('Vì sao đứt một sợi trên kính sau thường chỉ làm mờ đúng một dải mà không tắt cả tấm kính?', 'Why does one broken line usually leave only one foggy stripe instead of shutting off the whole window?'),
            back: q('Vì mỗi sợi nối riêng từ dải bên trái sang dải bên phải; đứt một sợi chỉ làm hở mạch ở sợi đó, các sợi kia vẫn còn mạch kín.', 'Each line connects separately between the left and right side bars; one break opens only that line while the others remain closed.') },
          { id: 'p8jl-r4', front: q('Nếu biết số sợi còn lành và dòng điện mỗi sợi giống nhau, tính dòng điện tổng từ ắc quy thế nào?', 'Given the number of intact identical lines and the current in each, how do you find total battery current?'),
            back: q('Lấy tổng số sợi trừ đi số sợi bị đứt để ra số sợi còn lành, rồi nhân với cường độ dòng điện của một sợi.', 'Subtract broken lines from total lines to get intact lines, then multiply by the current of one line.') },
          { id: 'p8jl-r5', front: q('Cần nhớ quy tắc an toàn nào khi ngồi xe có kính sau kẻ sợi?', 'What safety rule must you remember when riding in a car with rear-window heater lines?'),
            back: q('Ngồi xe: cài dây an toàn, ngồi yên. Đừng cạo, đừng chọc vô mấy sợi trên kính. Kính sau hư thì để thợ sửa.', 'In a car: buckle your seat belt and sit still. Never scrape or poke the rear-window lines. Leave repairs to a technician.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
