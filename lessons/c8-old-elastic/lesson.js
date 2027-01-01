/* Lesson: c8-old-elastic — Dây thun để lâu: sao hết co giãn, vừa kéo đã đứt? /
 * Old rubber bands: why do they stop stretching and snap?
 * Mở rộng KHTN 8 — Hoá học: Phản ứng hoá học, Tốc độ phản ứng.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu và mã DOI):
 * - Canadian Conservation Institute (canada.ca, CCI Notes: Care of Rubber and Plastic) [trích]:
 *   cao su thiên nhiên phản ứng với oxygen trong không khí; thành giòn, cứng, nứt hoặc mềm dính;
 *   nóng hơn và nhiều ánh sáng hơn thì hư nhanh hơn; kéo căng làm hư nhanh, vết nứt vuông góc với hướng kéo;
 *   nên cất chỗ mát, tối, khô.
 * - Jaffe 1967 (DOI 10.1080/00022470.1967.10468993) [trích]:
 *   nóng thêm khoảng 10 °C thì cao su bị oxi hoá nhanh khoảng gấp đôi;
 *   một khí khác có rất ít trong không khí làm nứt cao su đang căng.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Vlog Xe, https://www.youtube.com/watch?v=t9QoPd_xWqI [đọc trọn lời thoại, tiếng Việt]
 *   + The Material Limit, https://www.youtube.com/watch?v=7iTYECxdEsQ [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-old-elastic/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    bandNew = D.bandNew, bandOld = D.bandOld, rubberChain = D.rubberChain,
    o2 = D.o2, sunRays = D.sunRays, drawerBox = D.drawerBox;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', NEWBAND = '#f59e0b', OLDBAND = '#92400e',
    CHAIN = '#64748b', SUN = '#eab308', DRAWER = '#b45309', DFILL = '#fef3c7',
    SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|L|mol|cm|tháng|năm|ngày|giờ|sợi|bịch|hũ|tủ|câu|°C|%|g\/mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|L|mol|cm|months?|years?|days?|hours?|bands?|bags?|jars?|cabinets?|cases?|°C|%|g\/mol)(?![a-z²³])/g, '$1\u00a0$2');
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
    drawerBox(14, 18, 218, 152) +
    bandNew(82, 92, 26) + bandOld(168, 92, 26) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao nằm yên mà đứt?', 'why snap without use?', BLUE),
    246
  );

  var figChain = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    rubberChain(106, 86, false) + go(172, 86, 224, 86, RED, 3.5) +
    o2(198, 56) + rubberChain(296, 86, true) +
    lab(200, 192, 'oxygen cắt ngắn mạch', 'oxygen cuts rubber chains', RED),
    226
  );

  var figHeatSun = card(
    rect(14, 14, 372, 142, '#fefce8', SUN, 2, 10) +
    sunRays(86, 62) + o2(154, 72) + go(186, 86, 232, 86, AMBER, 3.5) +
    bandOld(308, 86, 32) +
    lab(200, 192, 'nắng nóng làm nhanh hư', 'heat & light speed ageing', AMBER),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'mới 500–800%; cũ < 100%', 'new 500–800%; old < 100%', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, '+10 °C: hư nhanh gấp ~2', '+10 °C: ~2× faster ageing', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    rubberChain(100, 72, false) +
    rect(216, 18, 168, 108, '#fefce8', SUN, 2, 10) +
    bandOld(300, 72, 26) + o2(252, 46) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'mạch dài cuộn', 'coiled chains', BLUE) +
    lab(298, 168, 'oxi hoá chậm', 'slow oxidation', RED) +
    lab(102, 228, 'nắng mau hư', 'light speeds it', AMBER) +
    lab(298, 228, 'tránh gần mặt', 'away from face', INK),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(30, 44, 78, 98, '#eff6ff', BLUE, 2, 8) + bandNew(69, 96, 20) +
    rect(134, 44, 78, 98, '#fff7ed', AMBER, 2, 8) + bandOld(173, 104, 20) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao bịch khui bị giòn?', 'why did open bag go brittle?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#fefce8', SUN, 2, 10) +
    sunRays(62, 54) + bandNew(72, 116, 18) +
    path('M122,30 V156', '#cbd5e1', 2) +
    rect(144, 82, 58, 52, '#cbd5e1', LINE, 2, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử ánh nắng sao chắc?', 'how test sunlight cleanly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào tạo chất mới?', 'which forms a new substance?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bandOld(122, 94, 34) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    246
  );

  var figP3 = card(
    drawerBox(16, 20, 214, 146) +
    rect(42, 62, 68, 42, '#e2e8f0', LINE, 2, 6) +
    oval(76, 83, 40, 12, 'none', NEWBAND, 4.5) +
    bandNew(174, 86, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sợi nào dễ đứt trước?', 'which band snaps first?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'đầu 400 g', 'start 400 g', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'sau 406,4 g', 'end 406.4 g', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'O₂: 32 g/mol', 'O₂ is 32 g/mol', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, '24,79 L/mol', '24.79 L/mol', INK) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'mấy lít oxygen kết hợp?', 'how many litres of O₂?', RED),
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
      ['A', '26', '5'],
      ['B', '41', '0'],
      ['C', '28', '0'],
      ['D', '35', '2']
    ];
    var s = lab(52, 28, 'Chỗ', 'Spot', INK) +
      lab(170, 28, 'Trưa (°C)', 'Noon (°C)', BLUE) +
      lab(314, 28, 'Nắng (giờ)', 'Sun (h)', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-spot="' + r[0] + '" data-temp="' + r[1] + '" data-sun="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chỗ nào đạt cả hai mức?', 'which spot meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(30, 48, 66, 98, DFILL, DRAWER, 2, 6) + path('M92,52 V142', NEWBAND, 4) +
    rect(122, 48, 66, 98, DFILL, DRAWER, 2, 6) + path('M184,52 V142', OLDBAND, 4) +
    sunRays(204, 52) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 56, 68, 86, '#eff6ff', BLUE, 2, 10) + rect(44, 46, 48, 12, SLATE, INK, 1.5, 3) + bandNew(68, 104, 16) +
    rect(134, 56, 68, 86, '#fff7ed', AMBER, 2, 10) + bandNew(168, 104, 16) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hũ kín, hở sao đều?', 'how test closed vs open?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    bandOld(92, 92, 24) + bandOld(162, 92, 24) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altChain = q('Sợi mạch cao su xám cuộn lộn xộn gặp cặp chấm đỏ oxygen rồi bị cắt ngắn thành nhiều đoạn.',
    'Tangled grey rubber chain meets red oxygen pairs and breaks into shorter pieces.');
  var altHeatSun = q('Tia nắng vàng và cặp chấm đỏ oxygen hướng tới vòng dây thun cũ màu nâu có vạch nứt đen.',
    'Yellow sun rays and red oxygen pairs pointing toward a cracked brown old rubber band.');
  var altReal = q('Hai khung số thật: dây mới kéo dài 500 tới 800%, dây cũ dưới 100%; nóng thêm 10 °C hư nhanh gấp đôi.',
    'Two real-number boxes: new bands stretch 500 to 800%, old under 100%; +10 °C doubles ageing rate.');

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
    id: 'c8-old-elastic',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học: dây thun nằm yên mấy năm trong ngăn tủ, sao vừa kéo nhẹ đã đứt?',
      'A Chemical Reactions extension: why do unused rubber bands sitting in a drawer snap at a gentle tug?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới', 'new substance'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('oxygen', 'oxygen')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vlog Xe', verified: '2027-01-01',
        title: q('Vỏ xe cũ bị chai cứng và nứt', 'An old tyre gone hard and cracked (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=t9QoPd_xWqI' },
      { kind: 'video', lang: 'en', source: 'The Material Limit', verified: '2027-01-01',
        title: q('Vì sao dây thun cũ bị đứt (tiếng Anh)', 'Why do rubber bands snap when they get old?'),
        url: 'https://www.youtube.com/watch?v=7iTYECxdEsQ' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ nhờ con cột lại bịch bánh tráng. Con lục ngăn tủ thấy bịch dây thun mua từ mấy năm trước, chưa ai xài lần nào. Lấy một sợi ra, mới kéo nhẹ là đứt, sợi khác thì dính dính vô tay.',
          'Mum asks you to tie a snack bag. You find an unused bag of rubber bands bought years ago in a drawer. One snaps at a gentle tug; another feels sticky.'),
        prompt: q('Cả bịch dây thun nằm yên một chỗ, chưa từng xài lần nào, sao lại vừa dính vừa giòn và dễ đứt như vậy?',
          'The whole bag sat untouched in a drawer—why did the bands turn sticky, brittle, and easy to snap?'),
        figure: { svg: figHook, alt: q('Ngăn tủ nâu có dây thun mới màu vàng cam và dây thun cũ màu nâu có vạch nứt cạnh dấu hỏi.', 'Brown drawer holding a smooth amber new band and a cracked brown old band beside a question mark.') },
        options: [
          { text: q('Hơi nước trong ngăn tủ bay hết làm cao su khô cạn nước nên cứng giòn lại', 'Moisture inside the drawer dried out so the rubber lost water and turned brittle') },
          { text: q('Oxygen trong không khí phản ứng chậm với cao su tạo chất mới', 'Oxygen in air slowly reacts with rubber into a new substance') },
          { text: q('Các sợi dây thun cọ xát vô nhau trong ngăn tủ lâu ngày nên bị mòn mỏng đi', 'The bands rubbed against each other in the drawer for years until they wore thin') }
        ],
        answer: 1,
        reveal: q('Oxygen trong không khí phản ứng chậm với cao su tạo ra chất mới không còn co giãn, khiến dây bị dính, giòn rồi nứt dù chưa xài lần nào.',
          'Oxygen in air slowly reacts with rubber to make a new substance that cannot stretch, leaving bands sticky, brittle, and cracked even unused.')
      },
      explore: {
        intro: q('Bịch dây thun mẫu xài tốt 24 tháng trong ngăn tủ ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample bag lasting 24 months in a drawer in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-old-elastic/lab',
        tasks: [
          { id: 'c8dt-t1', auto: true, text: q('Mở Dây thun xài được lâu hay mau? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do rubber bands last longer or less? Get 4 cases right on the first guess.') },
          { id: 'c8dt-t2', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one does this? Get 4 cases right on the first guess.') },
          { id: 'c8dt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm dây thun bền hơn, mau hư hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make bands last longer, less, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mạch cao su và phản ứng oxi hoá chậm', 'Rubber chains and slow oxidation'),
            items: [
              { svg: figChain, alt: altChain,
                text: q('Cao su có mạch phân tử dài cuộn lộn xộn; kéo thì duỗi, buông thì cuộn lại.', 'Rubber has long coiled chains; pulling straightens them and letting go coils them back.') },
              { svg: figHook, alt: altChain,
                text: q('**Oxygen** trong không khí phản ứng chậm với cao su cắt ngắn mạch dài thành **chất mới**.', '**Oxygen** in air slowly reacts with rubber, cutting long chains into a **new substance**.') },
              { svg: figHeatSun, alt: altHeatSun,
                text: q('Đó là **biến đổi hoá học** (oxi hoá chậm), không phải dây mòn; chất mới hết co giãn.', 'This is a **chemical change** (slow oxidation), not wear; the new substance loses stretch.') },
              { svg: figHeatSun, alt: altHeatSun,
                text: q('Ánh nắng và hơi nóng làm tăng **tốc độ phản ứng**, khiến dây giòn và nứt nhanh hơn.', 'Sunlight and warmth raise the **reaction rate**, making bands turn brittle and cracked sooner.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây thun hư vì xài nhiều bị mòn? Không: dây chưa xài lần nào vẫn hư, do phản ứng với oxygen.', 'Do bands fail only from wear? No: unused bands still age because they react with oxygen.') },
          {
            type: 'check',
            question: mc('c8dt-c1', 'explain',
              q('Giả sử hai bịch dây thun mua cùng ngày, đều chưa xài; bịch kín đã hút hết không khí còn dẻo, bịch đã khui kế bên bị giòn. Vì sao?',
                'Suppose two bags bought the same day sit unused; the vacuum-sealed bag stays stretchy while the open bag beside it turns brittle. Why?'),
              [
                [q('Bịch kín giữ lại hơi ẩm tốt hơn nên dây thun bên trong không bị khô cứng', 'The sealed bag traps moisture better so the bands inside do not dry out hard'),
                  q('Lúc mới mua, sợi dây thun khô ráo mà vẫn dẻo. Vậy độ dẻo có phải do nước không?', 'A new band is dry yet still stretchy. So does its stretch come from water?')],
                [q('Bịch đã khui có oxygen vô hoài nên phản ứng tiếp; bịch kín gần như không có', 'Open bag lets oxygen keep entering to react; sealed bag has almost no oxygen'),
                  q('Oxygen tiếp tục đi vào bịch khui làm phản ứng kéo dài, còn bịch hút hết khí gần như thiếu oxygen.', 'Fresh oxygen keeps entering the open bag so oxidation continues, whereas the sealed bag lacks it.'), true],
                [q('Bụi mịn ngoài phòng bay vô bịch đã khui bám dày làm mài mòn bề mặt dây thun', 'Fine room dust enters the open bag and slowly grinds down the rubber surface'),
                  q('Bịch dây thun nằm yên một chỗ không ai kéo; bụi đậu yên lên bề mặt có mài mòn dây được không?', 'The bands sit completely still—can resting dust wear rubber thin without rubbing?')],
                [q('Bịch hút chân không ép các sợi dây sát nhau hơn nên từng sợi trở nên dẻo dai hơn', 'Vacuum sealing presses the bands tightly together so each strand becomes stronger'),
                  q('Ép hai sợi dây nằm sát nhau có làm đổi cấu tạo mạch cao su bên trong không?', 'Does pressing bands side by side change the chains inside the rubber?')]
              ],
              q('Bịch đã khui cho oxygen trong không khí đi vào liên tục nên phản ứng oxi hoá chậm cứ tiếp diễn, còn bịch hút hết không khí gần như không có oxygen.',
                'Air keeps supplying oxygen to the open bag so slow oxidation continues, whereas the vacuum-sealed bag has almost no oxygen to react.'),
              { svg: figC1, alt: q('Bên trái bịch kín màu xanh có dây thun vàng cam mới; bên phải bịch hở có chấm đỏ oxygen và dây nâu nứt, cạnh dấu hỏi.', 'Left sealed blue bag with new amber band; right open bag with red oxygen dots and cracked brown band, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về độ bền dây thun', 'Two real numbers on rubber ageing'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Dây mới kéo dài thêm 500 tới 800%; dây đã hư nhiều có khi chưa tới 100% là đứt.', 'New bands stretch 500 to 800% longer; heavily aged bands can snap below 100%.') },
              { svg: figHeatSun, alt: altHeatSun,
                text: q('Theo nghiên cứu, cứ nóng thêm khoảng 10 °C thì cao su bị oxi hoá nhanh khoảng gấp đôi.', 'Studies show that roughly every 10 °C rise doubles the rate of rubber oxidation.') },
              { svg: figChain, alt: altChain,
                text: q('Vì vậy cất dây thun chỗ mát, tối và khô giúp cao su giữ được độ dẻo lâu hơn.', 'Storing rubber bands somewhere cool, dark, and dry helps them stay stretchy longer.') },
              { svg: figHook, alt: altHeatSun,
                text: q('Một khí khác có rất ít trong không khí cũng góp phần làm mặt cao su dễ nứt.', 'Another trace gas present in tiny amounts in air also helps crack rubber surfaces.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dây cũ giòn vì bị khô mất nước? Không: cao su đâu có ngậm nước; mạch cao su đã đổi thành chất khác.', 'Are old bands brittle from losing water? No: rubber holds no water; its chains became a new substance.') },
          {
            type: 'check',
            question: mc('c8dt-c2', 'real-world',
              q('Giả sử nhóm con muốn biết ánh nắng có làm dây thun mau hư hơn không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether sunlight makes rubber bands age faster. Which test is clearest?'),
              [
                [q('Để 5 sợi phơi nắng ngoài sân và 5 sợi trong tủ lạnh 30 ngày rồi so sánh hai nhóm', 'Put 5 bands in outdoor sunlight and 5 bands inside a fridge for 30 days, then compare'),
                  q('Ngoài sân vừa có nắng vừa nóng hơn tủ lạnh nhiều; vậy sao biết hư nhanh là do nắng hay do nóng?', 'Outside is both sunnier and warmer than a fridge—how tell sunlight apart from heat?')],
                [q('Lấy đúng 1 sợi để nắng và 1 sợi bọc giấy bạc 30 ngày rồi cô đo trên giá treo', 'Test just 1 band in sunlight and 1 band wrapped in foil for 30 days on a rack'),
                  q('Chỉ thử có 1 sợi mỗi nhóm thì lỡ đúng sợi đó vốn có lỗi từ nhà máy thì sao?', 'With only 1 band per group, what if that single band happened to have a flaw?')],
                [q('Phơi cả 10 sợi dây thun cùng bịch ngoài nắng suốt 30 ngày rồi nhìn màu dây mà đoán độ bền', 'Leave all 10 bands out in sunlight for 30 days and guess strength from colour alone'),
                  q('Không có nhóm che nắng đối chứng và chỉ nhìn màu thì có đo chắc được độ co giãn không?', 'Without a shaded comparison group or real measurement, can colour alone prove sunlight’s effect?')],
                [q('10 sợi cùng bịch: 5 nắng, 5 bọc giấy bạc kế bên 30 ngày, cô đo lúc đứt trên giá treo', '10 bands from one bag: 5 in sun, 5 in foil beside them, 30 days; tested on a rack'),
                  q('Cùng bịch, đặt kế bên để cùng độ nóng, 5 sợi mỗi nhóm trong 30 ngày và đo trên giá treo mới chắc.', 'Same bag, side by side for equal warmth, 5 per group over 30 days tested on a rack isolates light.'), true]
              ],
              q('Dùng 10 sợi cùng bịch: 5 sợi dưới nắng và 5 sợi bọc giấy bạc đặt kế bên để giữ cùng độ nóng suốt 30 ngày, rồi cô đo độ dài lúc đứt trên giá treo mới tách riêng được ảnh hưởng của ánh nắng.',
                'Splitting 10 bands from one bag—5 in sunlight and 5 wrapped in foil right beside them for equal warmth over 30 days—then having the teacher test break length on a rack isolates sunlight cleanly.'),
              { svg: figC2, alt: q('Bên trái dây thun dưới tia nắng vàng, bên phải hộp giấy bạc xám đặt kế bên, cạnh khung dấu hỏi.', 'Left band under yellow sun rays, right grey foil packet beside it, next to a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Dây thun cũ đứt rất bất ngờ. Không kéo căng gần mặt, không bắn vô người khác, không đốt hay hơ lửa cao su.',
            'Old rubber bands snap suddenly. Never stretch near faces, shoot at people, or burn or heat rubber.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: mạch dài cuộn, oxi hoá chậm, nắng nóng làm nhanh, tránh kéo gần mặt và không đốt.', 'Summary: coiled chains, slow oxidation, heat/light speeds it, keep away from faces.') },
        keyPoints: [
          { svg: figChain, alt: altChain, text: q('Mạch cao su dài cuộn giúp dây co giãn; oxygen cắt ngắn dần.', 'Coiled rubber chains give stretch; oxygen slowly cuts them short.') },
          { svg: figHeatSun, alt: altHeatSun, text: q('Oxi hoá là biến đổi hoá học; nắng nóng làm tăng tốc độ.', 'Oxidation is a chemical change; heat and sunlight speed it up.') },
          { svg: figRealNum, alt: altReal, text: q('Dây mới giãn 500–800%, cũ dưới 100%; +10 °C hư nhanh gấp đôi.', 'New bands stretch 500–800%, old under 100%; +10 °C doubles rate.') },
          { svg: figHook, alt: q('Dây thun cũ đứt bất ngờ; không kéo gần mặt hay đốt.', 'Old bands snap suddenly; keep away from faces and fire.'), text: q('Không kéo dây cũ gần mặt, không bắn ai, không đốt cao su.', 'Never stretch old bands near faces, shoot anyone, or burn rubber.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: cao su gặp oxygen tạo chất mới là biến đổi hoá học.', 'Links to Chemical reactions: rubber reacting with oxygen to form a new substance is chemical change.') },
          { lesson: 'c8-reaction-rate', note: q('Nối với bài Tốc độ phản ứng: nóng hơn làm phản ứng oxi hoá cao su diễn ra nhanh hơn.', 'Links to Reaction rate: higher temperature makes rubber oxidation proceed faster.') }
        ]
      },
      practice: {
        questions: [
          mc('c8dt-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: chuyện nào dưới đây cũng là chất phản ứng chậm với oxygen mà thành chất mới?',
              'Link to Chemical reactions: which everyday case is also a substance slowly reacting with oxygen into a new one?'),
            [
              [q('Chai dầu ăn mở nắp để lâu ngày trong bếp sinh mùi hôi khét rất khó chịu', 'Opened cooking oil left in the kitchen turning rancid with a sharp smell'),
                q('Dầu ăn để lâu phản ứng chậm với oxygen trong không khí tạo ra chất mới có mùi hôi khét.', 'Old cooking oil reacts slowly with oxygen in air, forming new substances with a rancid odour.'), true],
              [q('Cục nước đá lạnh bỏ vào ly nước lọc một lúc thì tan chảy thành nước lỏng', 'A cold ice cube dropped into a glass of drinking water melting into liquid water'),
                q('Nước đá tan vẫn là nước chỉ đổi thể rắn sang lỏng; có chất mới sinh ra không?', 'Melting ice is still water changing state—is any new substance formed?')],
              [q('Muỗng đường trắng khuấy đều trong ly nước ấm rồi tan biến vào dung dịch', 'A spoon of white sugar stirred into warm water until it dissolves completely'),
                q('Đường tan trong nước vẫn giữ vị ngọt của đường; đó là biến đổi vật lí hay hoá học?', 'Dissolved sugar still tastes sweet—is that a physical or chemical change?')],
              [q('Chiếc khăn mặt ướt đem phơi ngoài ban công có nắng gió rồi khô ráo hẳn', 'A wet face towel hung out on a breezy sunny balcony until it dries completely'),
                q('Nước trong khăn bay hơi thành hơi nước trong không khí; có tạo chất mới không?', 'Water evaporating from a towel stays water vapour—does it form a new substance?')]
            ],
            q('Dầu ăn để lâu phản ứng chậm với oxygen tạo ra chất mới có mùi hôi khét (biến đổi hoá học). Nước đá tan, đường tan và khăn khô chỉ là biến đổi vật lí.',
              'Cooking oil going rancid slowly reacts with oxygen to form new substances (chemical change). Melting ice, dissolving sugar, and drying cloth are physical changes.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các hiện tượng khác nhau cạnh khung dấu hỏi.', 'Two neutral frames representing different everyday changes beside a question mark.') }),
          mc('c8dt-p2', 'find-error',
            q('Bạn Khoa nói: “Dây thun cứng giòn lại là vì nguội đi, giống mỡ đông; hơ ấm lên là co giãn lại như mới.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Rubber bands stiffen from getting cold like solid fat; warming them brings back the stretch.” Where is Khoa wrong?'),
            [
              [q('Nhầm vì dây thun chỉ co giãn lại như mới khi ngâm trong nước mát suốt cả ngày', 'Wrong because rubber only regains its stretch after soaking in cool water'),
                q('Ngâm nước mát có nối lại được các mạch cao su đã biến thành chất khác không?', 'Can soaking in water rebuild rubber chains that already turned into a new substance?')],
              [q('Nhầm vì mỡ đông cũng là biến đổi hoá học nên hơ ấm mỡ cũng không chảy ra được', 'Wrong because solid fat is also a chemical change that cannot melt back when warmed'),
                q('Con từng thấy mỡ đông trong chảo ấm chưa? Nó ra sao?', 'Have you seen solid fat in a warm pan? What happens to it?')],
              [q('Nhầm vì mạch cao su đã biến đổi thành chất mới nên hơ ấm không đổi ngược lại được', 'Wrong because rubber chains became a new substance; warming cannot reverse it'),
                q('Oxi hoá là biến đổi hoá học tạo chất mới nên hơ ấm không thể làm dây thun quay lại như mới.', 'Oxidation is a chemical change creating a new substance, so warming cannot turn it back.'), true],
              [q('Nhầm vì dây thun cũ cứng lại do bị nhiễm từ trường của các đồ kim loại trong tủ', 'Wrong because old bands harden after picking up magnetism from metal tools in the drawer'),
                q('Con thử nghĩ: nam châm có hút được sợi dây thun không?', 'Think about it: does a magnet pull a rubber band?')]
            ],
            q('Mỡ đông chảy ra khi ấm là biến đổi vật lí. Còn dây thun cũ đã qua biến đổi hoá học tạo chất mới nên hơ ấm không làm nó co giãn lại như mới được.',
              'Melting fat is a physical change. Aged rubber underwent a chemical change into a new substance, so warming cannot restore its stretch.'),
            { svg: figP2, alt: q('Vòng dây thun cũ màu nâu có vạch nứt đen đặt cạnh khung dấu hỏi.', 'A cracked brown old rubber band placed beside a question mark box.') }),
          mc('c8dt-p3', 'what-if',
            q('Giả sử hai sợi dây thun như nhau nằm chung ngăn tủ: sợi 1 cột căng quanh hộp bút, sợi 2 để chùng. Sau 1 năm dễ thấy gì?',
              'Suppose two identical bands share a drawer: band 1 stretches tightly around a pencil box, band 2 lies slack. After 1 year, what is likely?'),
            [
              [q('Sợi 2 để chùng nứt và đứt trước vì không có hộp bút cứng nâng đỡ bên trong sợi dây', 'Slack band 2 cracks first because it has no solid pencil box supporting it inside'),
                q('Sợi để chùng có bị lực nào kéo suốt năm không? Còn sợi kia?', 'Is anything pulling on the slack band all year? What about the other one?')],
              [q('Sợi 1 nứt và đứt trước vì vết nứt bị kéo mở ra cho không khí vô sâu hơn', 'Tight band 1 cracks and snaps first because tension opens cracks deeper to air'),
                q('Sợi bị kéo căng mở rộng các vết nứt li ti để không khí đi vào sâu hơn nên hư nhanh hơn.', 'Stretching pulls tiny cracks open so air reaches deeper inside, ageing band 1 faster.'), true],
              [q('Cả hai sợi đứt cùng đúng một ngày vì chúng ở chung ngăn tủ tối có nhiệt độ y hệt nhau', 'Both bands snap on the exact same day because they share the same dark drawer warmth'),
                q('Hai sợi cùng chỗ, cùng độ nóng. Còn điều gì khác nhau giữa hai sợi?', 'Same place, same warmth. What is still different between the two bands?')],
              [q('Sợi 1 cột căng giữ được độ đàn hồi tốt hơn vì các mạch cao su được tập duỗi thẳng đều', 'Tight band 1 stays stretchier because its chains get regular training'),
                q('Dây thun có tập luyện như bắp thịt được không?', 'Can a rubber band train the way a muscle does?')]
            ],
            q('Sợi 1 bị kéo căng nên các vết nứt nhỏ bị kéo mở ra, cho không khí đi vào sâu hơn và phản ứng nhanh hơn, khiến sợi 1 nứt và đứt trước sợi 2.',
              'Tension on band 1 pulls tiny surface cracks open, letting air reach deeper inside so band 1 cracks and snaps sooner than slack band 2.'),
            { svg: figP3, alt: q('Trong ngăn tủ nâu: sợi 1 căng quanh hộp bút xám, sợi 2 nằm chùng bên cạnh, kế khung dấu hỏi.', 'Inside a brown drawer: band 1 stretched around a grey pencil box, band 2 slack beside it, next to a question mark.') }),
          {
            id: 'c8dt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hộp kín có 400 g dây thun; sau 1 năm cân riêng dây được 406,4 g do oxygen kết hợp. Biết O₂ là 32 g/mol, 1 mol khí chiếm 24,79 L. Mấy lít oxygen đã kết hợp?',
              'Suppose a sealed box holds 400 g of rubber bands; after 1 year they weigh 406.4 g from combined oxygen. Given O₂ is 32 g/mol and 1 mol gas is 24.79 L, how many litres of O₂ combined?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: đầu 400 g, sau 406,4 g, O₂ 32 g/mol, 24,79 L/mol, hỏi mấy lít oxygen.', 'Four tiles: start 400 g, end 406.4 g, O₂ 32 g/mol, 24.79 L/mol, asking litres of oxygen.') },
            answer: 4.958, tolerance: 0.01, unit: q('L', 'L'),
            commonErrors: [
              { value: 0.2, feedback: q('Con số này đang tính bằng mol hay bằng lít?', 'Is this number in moles or in litres?') },
              { value: 9.916, feedback: q('Một phân tử khí oxygen có mấy nguyên tử O?', 'How many O atoms are in one molecule of oxygen gas?') },
              { value: 158.656, feedback: q('Thể tích 24,79 L là của 1 gam khí hay của 1 mol khí?', 'Is 24.79 L the volume of 1 gram or of 1 mole of gas?') }
            ],
            wrongFeedback: q('Hộp dây nặng thêm là nhờ chất nào, và con đã đổi phần đó sang mol chưa?', 'Which substance made the bands heavier, and have you turned that part into moles?'),
            hint: q('Con đi ba bước: nặng thêm bao nhiêu gam, đó là mấy mol, rồi mấy mol đó chiếm bao nhiêu lít?', 'Take three steps: how many grams were gained, how many moles is that, and how many litres do they fill?'),
            explain: q('Khối lượng oxygen kết hợp: 406,4 − 400 = 6,4 g. Số mol O₂: 6,4 : 32 = 0,2 mol. Thể tích oxygen: 0,2 × 24,79 = 4,958 L.',
              'Combined oxygen mass: 406.4 − 400 = 6.4 g. Moles of O₂: 6.4 / 32 = 0.2 mol. Volume: 0.2 × 24.79 = 4.958 L.')
          },
          {
            id: 'c8dt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng dây thun hư dần theo đúng thứ tự xảy ra.',
              'Put these 5 stages of a rubber band ageing in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Dây mới nằm trong không khí', 'A new band sits in open air') },
              { text: q('Oxygen gặp mặt ngoài sợi dây', 'Oxygen meets the band’s outer surface') },
              { text: q('Mạch cao su dài bị cắt ngắn', 'Long rubber chains get cut shorter') },
              { text: q('Mặt dây hiện vết nứt nhỏ', 'Tiny cracks appear on the surface') },
              { text: q('Kéo nhẹ là dây đứt', 'A gentle tug snaps the band') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Dây mới nằm trong không khí, oxygen gặp mặt ngoài sợi dây, mạch cao su dài bị cắt ngắn, mặt dây hiện vết nứt nhỏ, rồi kéo nhẹ là dây đứt.',
              'A new band sits in air, oxygen meets its surface, long chains get cut short, tiny cracks appear, and a gentle tug snaps it.')
          },
          mc('c8dt-p6', 'real-world',
            q('Bảng bốn chỗ cất dây thun giả sử của tiệm tạp hoá: 26 tới 41 °C, nắng 0 tới 5 giờ. Tiệm cần chỗ không quá 30 °C và nắng không quá 1 giờ mỗi ngày. Chọn chỗ nào?',
              'Four supposed shop storage spots: 26 to 41 °C, sun 0 to 5 hours. The shop needs at most 30 °C and at most 1 hour of sunlight daily. Which spot?'),
            [
              [q('Chỗ A, vì nhiệt độ buổi trưa mát nhất bảng chỉ 26 °C mỗi ngày', 'Spot A, because its noon temperature is coolest at 26 °C daily'),
                q('Chỗ A mát 26 °C, nhưng nắng chiếu tới 5 giờ có đạt mức không quá 1 giờ không?', 'Spot A is cool at 26 °C, yet do 5 hours of sun stay at or below 1 hour?')],
              [q('Chỗ B, vì hoàn toàn không có ánh nắng chiếu vào (0 giờ mỗi ngày)', 'Spot B, because it gets no direct sunlight at all (0 hours daily)'),
                q('Chỗ B có 0 giờ nắng, nhưng nhiệt độ buổi trưa 41 °C có đạt không quá 30 °C không?', 'Spot B has 0 hours of sun, yet does 41 °C stay at or below 30 °C?')],
              [q('Chỗ C, vì buổi trưa 28 °C và nắng chiếu 0 giờ mỗi ngày', 'Spot C, because noon is 28 °C with 0 hours of sunlight daily'),
                q('Cả hai yêu cầu đều đạt: trưa chưa tới 30 °C và không có nắng chiếu.', 'Both needs are met: noon stays under 30 °C and no sun reaches it.'), true],
              [q('Chỗ D, vì 35 °C và 2 giờ nắng đều nằm khoảng giữa bảng số liệu', 'Spot D, since 35 °C and 2 hours of sun sit near the middle'),
                q('So 35 với 30 °C và 2 với 1 giờ nắng: chỗ D có đạt yêu cầu cột nào không?', 'Compare 35 against 30 °C and 2 against 1 hour: does Spot D pass either?')]
            ],
            q('Chỗ A quá nhiều nắng (5 giờ), chỗ B quá nóng (41 °C), chỗ D trượt cả hai (35 °C; 2 giờ). Chỉ chỗ C (28 °C; 0 giờ) đạt cả hai mức.',
              'Spot A gets too much sun (5 hours), Spot B is too hot (41 °C), and Spot D fails both (35 °C, 2 hours). Only Spot C (28 °C, 0 hours) meets both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ cất giả sử A, B, C, D với nhiệt độ buổi trưa và số giờ nắng chiếu mỗi ngày.', 'Table of four supposed storage spots A, B, C, D showing noon temperature and daily sunlight hours.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về ron tủ và cách cất dây thun, cùng một tình huống an toàn thực tế ở nhà.',
          'Two supposed scenarios on cabinet seals and storing bands, plus one real-life safety moment at home.'),
        questions: [
          mc('c8dt-a1', 'real-world',
            q('Giả sử nhà có hai tủ cùng kiểu: ron cao su tủ trái còn dẻo, ron tủ phải nứt cứng; tủ phải đặt kế cửa sổ có nắng chiều. Nghi điều gì và kiểm thế nào?',
              'Suppose two identical cabinets differ: left rubber seal stays flexible, right seal beside a sunny west window is cracked and stiff. Suspect what and test how?'),
            [
              [q('Nghi nắng chiều làm mau hư; nhờ người lớn thay ron mới giống nhau, che rèm nửa trên tủ phải, 6 tháng đếm vết nứt', 'Suspect afternoon sun; adults fit new seals, shade top half of right door, count cracks at 6 months'),
                q('Thay ron mới giống nhau, che rèm nửa trên và để nắng chiếu nửa dưới trên cùng tủ rồi đếm sau 6 tháng kiểm rất rõ.', 'Fitting matching new seals and shading only the top half of the same door isolates afternoon sunlight over 6 months.'), true],
              [q('Nghi tủ phải mở nhiều hơn; chỉ lau dầu ăn lên ron cũ tủ phải rồi chờ 6 tháng xem có mềm lại không', 'Suspect more door use; wipe cooking oil onto the old cracked right seal and wait 6 full months'),
                q('Lau dầu xong, con có biết thêm gì về chỗ tủ phải đang đứng không?', 'After wiping on oil, do you learn anything about where the right cabinet stands?')],
              [q('Nghi ron tủ phải kém chất lượng; tháo bỏ hẳn ron tủ phải để trống 6 tháng rồi so với tủ trái', 'Suspect poor seal quality; strip the seal off the right cabinet for 6 months and compare'),
                q('Sau 6 tháng, con lấy gì trên tủ phải để đem ra so?', 'After 6 months, what is left on the right cabinet to compare?')],
              [q('Nghi tường bên tủ phải ẩm; đặt thêm chậu nước cạnh tủ trái suốt 6 tháng mà giữ nguyên nắng chiều', 'Suspect a damp wall; put a water bowl beside the left cabinet for 6 months without shading sun'),
                q('Giữ nguyên nắng chiều mà đổi thêm ẩm bên tủ trái thì có kiểm tra được tác động của nắng chiều không?', 'Adding water beside the left cabinet while ignoring afternoon sun misses the real difference.')]
            ],
            q('Tủ phải nhận nắng chiều dễ làm ron cao su oxi hoá nhanh hơn. Nhờ người lớn thay ron mới giống nhau, che rèm nửa trên cửa tủ phải còn nửa dưới đón nắng, 6 tháng sau đếm vết nứt hai nửa để kiểm chứng.',
              'Afternoon sun likely speeds up seal oxidation. Having adults fit matching new seals, shading the top half of the right door while leaving the bottom sunlit, and counting cracks after 6 months tests it cleanly.'),
            { svg: figA1, alt: q('Hai tủ giống nhau: tủ trái ron vàng cam dẻo, tủ phải kế tia nắng vàng có ron nâu cứng, cạnh dấu hỏi.', 'Two identical cabinets: left has a flexible amber seal, right beside yellow sun rays has a stiff brown seal, next to a question mark.') }),
          mc('c8dt-a2', 'real-world',
            q('Giả sử lớp con muốn biết bỏ dây thun vô hũ đậy kín có giữ lâu hơn để hở không. So sao cho công bằng?',
              'Suppose your class wants to test whether storing rubber bands in a closed jar keeps them longer than an open jar. How test fairly?'),
            [
              [q('Bỏ 10 sợi mới vô hũ kín đặt trong tủ tối, bỏ 10 sợi cũ hơn vô hũ hở đặt ngoài cửa sổ 6 tháng', 'Put 10 new bands in a closed dark jar and 10 older bands in an open sunlit jar for 6 months'),
                q('Khác cả độ mới của dây lẫn chỗ đặt có nắng hay tối thì làm sao biết kết quả là do đậy nắp?', 'Different band ages and light levels mix three variables—what must stay identical?')],
              [q('Bỏ 1 sợi vô hũ kín và 1 sợi vô hũ mở nắp để cạnh nhau trong tủ 6 tháng rồi nhìn màu đoán', 'Put 1 band in a closed jar and 1 in an open jar side by side for 6 months and judge by colour'),
                q('Chỉ thử 1 sợi mỗi hũ và chỉ nhìn màu mà không đo độ dài lúc đứt thì có chắc chắn không?', 'Is 1 band per jar judged only by colour enough for a reliable comparison?')],
              [q('Bỏ 20 sợi vô hai hũ đặt cạnh nhau 6 tháng rồi tự dùng tay kéo mạnh sát người coi sợi nào đứt trước', 'Put 20 bands in two jars side by side for 6 months and pull hard by hand near yourself'),
                q('Kéo đứt dây thun cũ bằng tay vừa không đo được lực đều vừa rất nguy hiểm dễ văng vô mặt.', 'Pulling old bands by hand gives uneven force and risks snapping into your face.')],
              [q('20 sợi cùng bịch chia hai hũ giống nhau, một kín một hở, để cạnh nhau trong tủ 6 tháng, cô thử trên giá treo', '20 bands from one bag in two equal jars (closed vs open) side by side 6 months; teacher rack-tests'),
                q('Cùng bịch, hai hũ giống nhau để cạnh nhau trong tủ 6 tháng và cô đo độ dài lúc đứt trên giá treo là công bằng.', 'Same bag, matching jars side by side for 6 months, and rack testing by the teacher is fair and safe.'), true]
            ],
            q('Chia 20 sợi cùng bịch vào hai hũ giống nhau (một đậy kín, một mở nắp), để cạnh nhau trong tủ 6 tháng rồi cô thử trên giá treo đo độ dài lúc đứt từng sợi là công bằng và an toàn.',
              'Splitting 20 bands from one bag into two identical jars (one closed, one open) side by side in a drawer for 6 months, then having the teacher measure break length on a rack, is fair and safe.'),
            { svg: figA2, alt: q('Hai hũ cạnh nhau: hũ trái đậy nắp kín, hũ phải mở nắp có chấm đỏ oxygen bay vào, cạnh dấu hỏi.', 'Two jars side by side: left jar sealed with lid, right jar open with red oxygen dots entering, beside a question mark.') }),
          {
            id: 'c8dt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ lấy mấy sợi dây thun cũ kéo thật căng sát mặt để chơi bắn nhau. Con nói gì và làm gì?',
              'Your little sibling stretches some old rubber bands tight right near their face to play shooting. What do you say and do?'),
            figure: { svg: figA3, alt: q('Hai vòng dây thun cũ màu nâu có vạch nứt nằm trên nền trung tính cạnh khung dấu hỏi.', 'Two cracked brown old rubber bands on a neutral card beside a question mark box.') },
            points: [
              q('Kêu em ngừng lại ngay và thả chùng sợi dây thun xuống.', 'Ask your sibling to stop right away and let the band go slack.'),
              q('Giải thích dây thun cũ đứt bất ngờ rất dễ văng mạnh vô mắt.', 'Explain old bands snap suddenly and can flick hard into eyes.'),
              q('Gom mấy sợi dây thun cũ bỏ vô thùng rác, rủ em chơi trò khác.', 'Collect the old bands for the bin and suggest another safe game.')
            ],
            model: q('Em dừng lại, thả chùng dây ra ngay nha! Mấy sợi dây thun cũ này giòn lắm, kéo căng sát mặt nó đứt bất ngờ văng vô mắt là rất nguy hiểm đó. Để mình gom hết dây cũ bỏ thùng rác rồi tụi mình chơi trò khác vui hơn nha.',
              'Stop and let the band go slack right away! Old rubber bands are brittle and can snap suddenly right into your eyes. Let me throw all the old bands in the bin and we can play another fun game instead.'),
            explain: q('Câu trả lời tốt kêu em dừng và thả chùng dây ngay, giải thích dây cũ dễ đứt bất ngờ văng vô mắt, rồi gom dây cũ bỏ đi và rủ em chơi trò khác.',
              'A strong answer asks the sibling to stop and relax the band, explains old bands snap suddenly toward eyes, and bins the old bands before starting a safe game.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 4 sợi dây thun mới cùng bịch; 2 sợi để chùng trong ngăn tủ tối, 2 sợi để chùng trên bệ cửa sổ có nắng; 14 ngày sau đặt cả 4 sợi lên bàn, KHÔNG kéo, nhìn qua kính lúp, sờ coi sợi nào dính hay cứng hơn, kẻ bảng ghi lại; viết 2 câu: sợi nào đổi nhiều hơn và vì sao (chưa thấy khác thì ghi đúng như vậy, để thêm 14 ngày).',
          'At-home task: take 4 new bands from one bag; leave 2 slack in a dark drawer and 2 slack on a sunny windowsill; after 14 days put all 4 on a table, DO NOT stretch, inspect with a magnifier, feel which turns stickier or stiffer, and log in a table; write 2 sentences: which changed more and why (if no difference yet, record that and wait 14 more days).')
      },
      review: {
        cards: [
          { id: 'c8dt-r1', front: q('Vì sao dây thun mới kéo ra thì giãn dài, buông tay lại co về như cũ?', 'Why does a new rubber band stretch when pulled and spring back when released?'),
            back: q('Cao su gồm các mạch phân tử rất dài cuộn lộn xộn: kéo thì mạch duỗi thẳng, buông thì mạch cuộn lại.', 'Rubber is made of long tangled chains that straighten when pulled and coil back when let go.') },
          { id: 'c8dt-r2', front: q('Vì sao bịch dây thun chưa xài nằm yên trong ngăn tủ lâu năm vẫn giòn và dễ đứt?', 'Why do unused rubber bands sitting in a drawer for years still turn brittle and snap?'),
            back: q('Oxygen trong không khí phản ứng chậm với cao su (oxi hoá chậm), cắt ngắn mạch tạo chất mới hết co giãn.', 'Oxygen in air slowly reacts with rubber (slow oxidation), cutting chains into a new substance that cannot stretch.') },
          { id: 'c8dt-r3', front: q('Những yếu tố nào làm dây thun bị oxi hoá và hư nhanh hơn?', 'Which factors speed up rubber oxidation and ageing?'),
            back: q('Ánh nắng, hơi nóng (tăng khoảng 10 °C thì nhanh gấp đôi) và việc bị kéo căng mở rộng vết nứt.', 'Sunlight, heat (roughly doubling rate per 10 °C rise), and stretching that pulls cracks wider open.') },
          { id: 'c8dt-r4', front: q('Hai con số thật về độ giãn và tốc độ oxi hoá của dây thun là gì?', 'What are two real numbers about rubber stretch and oxidation rate?'),
            back: q('Dây mới kéo dài thêm 500–800%, dây hư nhiều dưới 100%; cứ nóng thêm khoảng 10 °C tốc độ oxi hoá tăng gần gấp đôi.', 'New bands stretch 500–800%, heavily aged under 100%; roughly every 10 °C rise doubles oxidation speed.') },
          { id: 'c8dt-r5', front: q('Cần cất dây thun ở đâu và giữ an toàn thế nào với dây thun cũ?', 'Where should rubber bands be stored, and what safety rule applies to old ones?'),
            back: q('Cất chỗ mát, tối, khô; dây cũ đứt bất ngờ nên không kéo căng gần mặt, không bắn ai và không đốt cao su.', 'Store cool, dark, and dry; old bands snap suddenly so never stretch near faces, shoot anyone, or burn rubber.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
