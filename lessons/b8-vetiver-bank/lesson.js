/* Lesson: b8-vetiver-bank — Cỏ vetiver giữ bờ kênh: sao bụi cỏ chặn được sạt lở? /
 * Vetiver on the canal bank: how does grass stop the soil sliding?
 * Bài mở rộng phần Bảo vệ môi trường (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-gd-why: b8gd-c1 b8gd-p1 b8gd-p2 b8gd-p3 b8gd-a1
 * - b8-gd-act: b8gd-c2 b8gd-p4 b8gd-p5 b8gd-p6 b8gd-a2 b8gd-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Le Van Du và Paul Truong, thử nghiệm trên đất phèn miền Nam, https://citeseerx.ist.psu.edu/viewdoc/summary?doi=10.1.1.565.5699 [trích]:
 *   trong bốn tháng, bờ trống mất 400–750 tấn đất mỗi hecta, bờ có hàng vetiver mất 50–100 tấn.
 * - Mạng lưới Vetiver, báo cáo hội thảo, https://vetiver.org/TVN_INDIA_1stWORKSHOP_PROCEEDINGS/Chapter%203-2.pdf [trích]:
 *   rễ xuống hai tới ba mét ngay năm đầu ở đất dày thoáng nước; chỗ nước ngầm cao rễ ngắn hơn (chỉ lấy số đo).
 * - Tổng quan về vetiver ở Việt Nam, https://vetiver.org/ICV4pdfs/BA03.pdf [trích]:
 *   Đại học Cần Thơ thử ở bờ sông rạch miền Tây; An Giang trồng 61 km bờ đê (2002–2005); sóng ghe máy làm bờ lở nhanh hơn.
 * - Tùng Thư official, https://www.youtube.com/watch?v=IFFRViPzaSA [xem]:
 *   bản ở Sìn Hồ, Lai Châu trồng hơn 4 000 m² vetiver; rễ sau một năm ở đó dài khoảng 40 cm; tỉ lệ sống 75–80%.
 * - The Vetiver Institute, https://www.youtube.com/watch?v=FzzB0G2_Aoc [xem]:
 *   hàng cỏ dày sát nhau; đất dồn phía trên hàng thành bậc; lá cắt cho gia súc ăn.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SOIL = '#a16207', SOIL_D = '#713f12', WATER = '#38bdf8', LEAF = '#22c55e',
    ROOT = '#fef3c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|tấn|hecta|ngày|câu|lần)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|mm|t|ha|days?|sentences?|times?)(?![a-z²])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }
  function clump(x, y, leafH, rootD) {
    var s = path('M' + x + ',' + y + ' L' + (x - 7) + ',' + (y - leafH) + ' M' + x + ',' + y + ' L' + (x - 2) + ',' + (y - leafH - 4) +
      ' M' + x + ',' + y + ' L' + (x + 3) + ',' + (y - leafH - 3) + ' M' + x + ',' + y + ' L' + (x + 7) + ',' + (y - leafH), LEAF, 2.4);
    s += path('M' + x + ',' + y + ' L' + (x - 5) + ',' + (y + rootD) + ' M' + x + ',' + y + ' L' + x + ',' + (y + rootD + 5) +
      ' M' + x + ',' + y + ' L' + (x + 5) + ',' + (y + rootD), ROOT, 1.8);
    return s;
  }
  function bank(opts) {
    opts = opts || {};
    var s = path('M40,126 L40,52 L176,52 L258,108 L360,108 L360,126 Z', SOIL_D, 1.8, SOIL) +
      path('M240,96 L360,96 L360,126 L258,126 Z', BLUE, 1.4, WATER) +
      path('M272,104 Q282,100 292,104 M312,108 Q322,104 332,108', '#ffffff', 1.5);
    if (opts.vetiver) s += clump(196, 66, 22, 42) + clump(224, 84, 20, 36);
    if (opts.rain) s += path('M92,18 L88,30 M132,16 L128,28 M172,20 L168,32 M214,18 L210,30', BLUE, 1.8);
    if (opts.mud) s += '<circle cx="272" cy="112" r="3" fill="' + SOIL_D + '"/><circle cx="298" cy="116" r="2.6" fill="' + SOIL_D + '"/><circle cx="326" cy="114" r="2.8" fill="' + SOIL_D + '"/>';
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bank({ vetiver: true }) +
    lab(200, 158, 'bụi cỏ giữ được bờ kênh?', 'how does grass hold the bank?', RED, 22) +
    same(200, 208, '?', RED, 26),
    232
  );

  var figRain = card(
    bank({ rain: true, mud: true }) +
    lab(200, 158, 'mưa đập đất trống', 'rain hits bare soil', BLUE, 22),
    202
  );

  var figRoots = card(
    rect(46, 56, 308, 72, SOIL, SOIL_D, 1.8, 8) +
    clump(120, 56, 16, 14) + clump(266, 56, 26, 56) +
    lab(120, 158, 'rễ ngắn', 'short roots', SLATE, 22) +
    lab(266, 158, 'rễ chùm sâu', 'deep roots', GREEN, 22),
    202
  );

  var figEnv = card(
    bank({ vetiver: true }) +
    lab(200, 158, 'giữ đất màu, bớt đục nước', 'keeps soil, cleaner water', GREEN, 22),
    202
  );

  var figRealNum = card(
    lab(200, 26, 'Đất mất trong bốn tháng', 'Soil lost in four months', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 86, 'Bờ trống: ~400–750 tấn/ha', 'Bare bank: ~400–750 t/ha', RED, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Có vetiver: ~50–100 tấn/ha', 'With vetiver: ~50–100 t/ha', BLUE, 22),
    208
  );

  var figSummary = card(
    bank({ vetiver: true }) +
    path('M200,130 V232', '#cbd5e1', 2) +
    lab(100, 158, 'bụi mọc sát', 'dense clumps', BLUE, 22) +
    lab(300, 158, 'rễ chùm sâu', 'deep roots', GREEN, 22) +
    lab(100, 208, 'đỡ xói mòn', 'cuts erosion', SOIL_D, 22) +
    lab(300, 208, 'bảo vệ nước', 'guards water', BLUE, 22),
    248
  );

  var figC1 = card(
    rect(26, 48, 146, 68, SOIL, SOIL_D, 1.8, 8) + clump(98, 48, 14, 12) +
    rect(228, 48, 146, 68, SOIL, SOIL_D, 1.8, 8) + clump(300, 48, 22, 54) +
    lab(99, 148, 'rễ 10 cm', '10 cm: slid', RED, 22) +
    lab(301, 148, 'rễ 2 m: giữ', '2 m: held', BLUE, 22) +
    lab(200, 202, 'vì sao khúc trái tuột mảng?', 'why did the left slab slide?', RED, 22),
    242
  );

  var figC2 = card(
    bank({ rain: true }) +
    lab(200, 156, 'trồng vetiver trên dốc trống', 'plant vetiver on bare slope', INK, 22) +
    lab(200, 206, 'trồng thế nào hợp nhất?', 'which planting fits best?', RED, 22),
    244
  );

  var figP1 = card(
    rect(26, 48, 146, 68, '#92400e', SOIL_D, 1.6, 8) +
    S.arrow(180, 82, 220, 82, BLUE, 3) +
    rect(228, 48, 146, 68, '#78716c', BLUE, 1.6, 8) +
    path('M270,112 Q278,94 272,82 M310,112 Q318,96 312,86', LEAF, 2.2) +
    lab(99, 148, 'trên: trống', 'up: bare', SOIL_D, 22) +
    lab(301, 148, 'dưới: ít rong', 'down: thin', BLUE, 22) +
    lab(200, 202, 'đất trôi hại rong cách nào?', 'how does soil harm plants?', RED, 22),
    242
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Trồng tuần trước vẫn lở,', 'Planted last week still slid,', INK, 22) +
    lab(200, 106, 'vậy vetiver vô dụng!', 'so vetiver is useless!', INK, 22) +
    lab(200, 188, 'Bạn Khang nhầm ở đâu?', 'Where is Khang wrong?', RED, 22),
    230
  );

  var figP3 = card(
    rect(82, 58, 236, 66, SOIL, SOIL_D, 1.8, 8) +
    clump(160, 58, 12, 52) + clump(240, 58, 12, 52) +
    path('M132,44 H268', RED, 1.8) +
    lab(200, 156, 'cắt lá còn 30 cm, giữ gốc rễ', 'cut leaves 30 cm, keep roots', BLUE, 22) +
    lab(200, 206, 'bờ còn giữ đất được không?', 'does it still hold soil?', RED, 22),
    244
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'trống 600 vs cỏ 75 tấn/ha', 'bare 600 vs grass 75 t/ha', INK, 22) +
    lab(200, 108, 'khúc bờ rộng 0,4 hecta', 'bank area 0.4 ha', BLUE, 22) +
    lab(200, 192, 'giữ lại được mấy tấn đất?', 'how many t of soil saved?', RED, 22),
    234
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '2,8', '20'],
      ['B', '0,3', '90'],
      ['C', '1,9', '75'],
      ['D', '1,2', '45']
    ];
    var s = lab(56, 28, 'Cây', 'Plant', SLATE, 22) +
      lab(178, 28, 'Rễ (m)', 'Root (m)', SLATE, 22) +
      lab(310, 28, 'Ngập (ngày)', 'Flood (d)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-plant="' + r[0] + '" data-root="' + r[1] + '" data-days="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(310, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 1,5 m và ≥ 60 ngày: ?', '≥ 1.5 m & ≥ 60 days: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(26, 62, 146, 54, SOIL, SOIL_D, 1.8, 8) + path('M52,50 V62', '#78350f', 6) + '<ellipse cx="74" cy="32" rx="46" ry="20" fill="#166534"/>' + clump(120, 62, 9, 18) +
    rect(228, 62, 146, 54, SOIL, SOIL_D, 1.8, 8) + clump(274, 62, 24, 42) + clump(316, 62, 24, 42) +
    lab(99, 148, 'trái: còi', 'left: thin', RED, 22) +
    lab(301, 148, 'phải: kín', 'right: dense', BLUE, 22) +
    lab(200, 202, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'khay A', 'tray A', INK, 22) +
    lab(298, 86, 'khay B', 'tray B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Trồng vetiver khắp nơi,', 'Plant vetiver everywhere,', INK, 22) +
    lab(200, 106, 'nhổ hết cây khác đi!', 'remove all other plants!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altRain = q('Mặt cắt bờ kênh đất nâu trống, mưa rơi làm hạt đất bắn rời rồi nước cuốn đục xuống kênh xanh.', 'Cross-section bare brown canal bank where rain knocks soil grains loose into the blue canal.');
  var altRoots = q('Mặt cắt đất nâu: trái cỏ rễ ngắn nông; phải cỏ vetiver có chùm rễ màu kem đâm thẳng xuống sâu.', 'Brown soil cross-section: left short shallow roots; right vetiver with deep vertical cream roots.');
  var altEnv = q('Mặt cắt bờ kênh có hàng cỏ vetiver lá dựng thẳng, rễ sâu giúp giữ đất màu và bớt đục nước.', 'Canal bank cross-section with upright vetiver hedge and deep roots keeping soil and cleaner water.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'b8-vetiver-bank',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng bảo vệ môi trường: sao mấy hàng cỏ vetiver lại giữ được bờ kênh khỏi sạt lở?',
      'Extension on protecting nature: how can rows of vetiver grass stop a canal bank sliding?'
    ),
    terms: [
      q('môi trường', 'environment'),
      q('xói mòn', 'erosion'),
      q('sạt lở', 'bank collapse'),
      q('rễ chùm', 'fibrous roots'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tùng Thư official', verified: '2026-12-31', title: q('Bản vùng cao Lai Châu trồng cỏ vetiver chống sạt lở', 'A Lai Chau village plants vetiver against landslides (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=IFFRViPzaSA' },
      { kind: 'video', lang: 'en', source: 'The Vetiver Institute', verified: '2026-12-31', title: q('Hàng cỏ vetiver giữ đất và nước ở nhiều nước (tiếng Anh)', 'Vetiver hedges saving soil and water around the world'), url: 'https://www.youtube.com/watch?v=FzzB0G2_Aoc' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con kênh trước nhà ngoại, mỗi lần ghe máy chạy qua là sóng đánh oàm oạp vào bờ, mỗi mùa mưa bờ lại lở vào một chút. Năm ngoái bà con trồng mấy hàng cỏ vetiver lá dựng đứng như chổi; mùa nước này khúc có cỏ còn nguyên mép, khúc đất trống bên cạnh đã hụt mất một bước chân.',
          'Along the canal by Grandma’s house, motorboat waves slap the bank and each rainy season eats away more soil. Last year villagers planted upright brush-like vetiver grass; this flood season the planted stretch kept its edge while the bare bank beside it lost a full step.'
        ),
        prompt: q(
          'Trông chỉ như bụi cỏ thường, vì sao hàng cỏ vetiver lại giữ được bờ kênh trước mưa và sóng?',
          'It looks like ordinary grass—how can rows of vetiver hold a canal bank against rain and waves?'
        ),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt bờ kênh đất nâu có bụi cỏ vetiver lá xanh dựng đứng, rễ sâu màu kem và nước kênh xanh, kèm dấu hỏi.', 'Canal bank cross-section with upright green vetiver clumps, deep cream roots and blue water, plus question mark.')
        },
        options: [
          { text: q('Lá cỏ tiết nhựa dính như keo dán cứng mặt đất bờ kênh thành khối đặc', 'Grass leaves ooze sticky sap that glues the canal bank into a solid crust') },
          { text: q('Bụi cỏ mọc sát và chùm rễ đâm sâu giúp cản nước, giữ đất bờ kênh', 'Tight clumps and deep vertical fibrous roots slow water and bind the soil') },
          { text: q('Bụi cỏ nặng đè chặt mặt đất xuống nên sóng không lay được bờ', 'The heavy clumps press the ground down so waves cannot shake the bank') }
        ],
        answer: 1,
        reveal: q(
          'Cỏ vetiver mọc thành bụi sát nhau cản dòng nước, còn chùm rễ gồm rất nhiều sợi mảnh đâm thẳng xuống sâu ôm chặt đất. Nhờ vậy mưa và sóng khó cuốn trôi lớp đất bờ kênh.',
          'Vetiver grows in tight clumps that slow water, while dense fibrous roots plunge straight down to bind the soil. Together they keep rain and waves from stripping the canal bank.'
        )
      },

      explore: {
        intro: q(
          'Khúc bờ mẫu giả sử: dốc vừa, một hàng vetiver một tuổi, mưa 50 mm một ngày; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline bank: medium slope, one 1-year vetiver row, 50 mm rain/day; game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-vetiver-bank/lab',
        tasks: [
          { id: 'b8gd-t1', auto: true, text: q('Mở Đất trôi nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does more soil wash away or less? Get 4 cases right on the first guess.') },
          { id: 'b8gd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8gd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi lượng đất trôi có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the soil loss have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mưa sóng bào bờ thế nào và cỏ vetiver giữ đất ra sao?', 'How rain and waves wear a bank and how vetiver holds it'),
            items: [
              { svg: figRain, alt: altRain,
                text: q('Mưa rơi thẳng xuống đất trống làm hạt đất bắn lên, rồi nước chảy cuốn đi.', 'Rain striking bare ground knocks soil grains loose for runoff to wash away.') },
              { svg: figRoots, alt: altRoots,
                text: q('Vetiver mọc thành bụi sát nhau; **rễ chùm** có nhiều sợi mảnh đâm thẳng xuống sâu.', 'Vetiver forms tight clumps with dense **fibrous roots** growing straight downward.') },
              { svg: figRoots, alt: altRoots,
                text: q('Đất dày thoáng nước, rễ có thể xuống hai tới ba mét ngay năm đầu; đất cằn ngắn hơn.', 'In deep drained soil roots reach two to three metres in year one; shorter in hard soil.') },
              { svg: figEnv, alt: altEnv,
                text: q('**Xói mòn** làm mất đất màu và đục nước kênh; giữ đất là **bảo vệ môi trường**.', '**Erosion** strips fertile soil and clouds canals; holding soil helps protect the **environment**.') },
              { svg: figRain, alt: altRain,
                text: q('Sóng ghe máy đánh vào bờ trống làm đất lở nhanh hơn nhiều.', 'Motorboat waves slapping a bare bank make the soil erode much faster.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cỏ yếu nên chỉ cây to mới giữ được đất? Không: cây to có gốc thưa, còn chùm rễ cỏ dày đặc đan kín nên giữ lớp đất bờ rất tốt.', 'Only big trees hold soil? No: big trees leave wide gaps, while dense fibrous grass roots knit bank soil tightly.') },
          {
            type: 'check',
            question: mc('b8gd-c1', 'explain',
              q('Giả sử hai khúc bờ dốc bằng nhau, đều kín cỏ xanh: khúc trái rễ sâu 10 cm, khúc phải vetiver rễ sâu 2 m; sau mưa dài khúc trái tuột nguyên mảng. Vì sao?',
                'Suppose two equal slopes are covered in green grass: left roots reach 10 cm, right vetiver reaches 2 m; after long rain, the left slides as a whole slab with grass attached. Why?'),
              [
                [q('Lá cỏ bên trái thấm quá nhiều nước mưa nên nặng gấp nhiều lần bụi vetiver bên phải', 'Left grass leaves soaked up so much rain they outweighed the right vetiver clumps'),
                  q('Độ nặng của lá cỏ có lớn bằng khối đất cả mảng bị tuột xuống không?', 'Is leaf weight the main difference, or how deep the roots anchor into the soil?')],
                [q('Rễ bên trái quá nông không neo vào lớp đất sâu, nên đất ướt tuột luôn cả mảng cỏ', 'Left roots stayed too shallow to anchor deep soil, so wet ground slid as one slab'),
                  q('Rễ chỉ sâu 10 cm không neo xuống tầng đất bền phía dưới nên cả mảng trượt theo khi đất sũng nước.', 'Roots only 10 cm deep cannot anchor into firmer subsoil, so the saturated slab slides off.'), true],
                [q('Khúc bên trái chịu mưa nhiều hơn hẳn nên nước mưa đẩy bật cỏ ra khỏi mặt đất', 'The left bank got far more rain, so the rainwater pushed the grass off the ground'),
                  q('Hai khúc nằm cạnh nhau, chịu cùng trận mưa, và cỏ vẫn dính trên mảng đất tuột. Vậy khác nhau ở đâu?', 'Both banks had the same rain, and the grass still sat on the fallen slab. So what differs?')],
                [q('Khúc bờ bên phải không hề bị ướt vì lá vetiver che kín không cho giọt mưa nào rơi', 'The right bank stayed completely dry because vetiver leaves blocked every raindrop'),
                  q('Mưa dài vẫn làm ướt đất dưới hàng cỏ — yếu tố nào giúp khúc phải không tuột mảng?', 'Long rain still wets soil under vetiver—what inside the soil stopped the right bank sliding?')]
              ],
              q('Cỏ bên trái chỉ có rễ nông 10 cm nên chỉ giữ lớp mặt mỏng mà không neo xuống lớp đất bền bên dưới; khi đất sũng nước nặng lên, cả mảng tuột xuống. Rễ vetiver ăn sâu 2 m neo chặt các tầng đất.',
                'The 10 cm shallow roots only grip the thin top layer without anchoring into firmer subsoil, so wet soil slides off as a slab. Vetiver’s 2 m roots pin layers together.'),
              { svg: figC1, alt: q('Trái: cỏ rễ 10 cm tuột mảng; phải: vetiver rễ 2 m giữ vững, hỏi vì sao khúc trái tuột.', 'Left: 10 cm roots slid; right: 2 m roots held, asking why the left slab slid.') })
          },
          {
            type: 'chain',
            title: q('Con số đo thật trên bờ kênh đất phèn miền Nam', 'Measured figures on southern acid-sulfate canal banks'),
            items: [
              { svg: figRealNum, alt: q('Trong bốn tháng, bờ kênh trống mất khoảng 400 tới 750 tấn đất mỗi hecta.', 'In four months, bare canal banks lost about 400 to 750 tonnes of soil per hectare.'),
                text: q('Trong bốn tháng, bờ trống mất chừng 400 tới 750 tấn đất mỗi hecta.', 'Over four months, bare banks lost about 400 to 750 tonnes of soil per hectare.') },
              { svg: figRealNum, alt: q('Cùng điều kiện đó, bờ trồng hàng cỏ vetiver chỉ mất chừng 50 tới 100 tấn mỗi hecta.', 'Under the same conditions, banks with vetiver hedges lost only about 50 to 100 tonnes per hectare.'),
                text: q('Cùng điều kiện, bờ có hàng vetiver chỉ mất chừng 50 tới 100 tấn mỗi hecta.', 'Under matching conditions, vetiver banks lost only about 50 to 100 tonnes per hectare.') },
              { svg: figEnv, alt: altEnv,
                text: q('Chỗ sông xói sâu dưới chân bờ vẫn có thể **sạt lở**, cỏ không thay được kè lớn.', 'Where rivers deeply undercut the bank toe, **bank collapse** still happens; grass is not magic.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bờ lở do sóng ghe máy nên trồng gì cũng vô ích? Không: hàng cỏ giảm sức đập của sóng và giảm mạnh lượng đất mất ở bờ kênh.', 'Waves mean planting is useless? No: vetiver rows cushion wave impact and sharply reduce soil loss on canal banks.') },
          {
            type: 'check',
            question: mc('b8gd-c2', 'real-world',
              q('Giả sử nhóm con được giao trồng vetiver trên một bờ dốc trống. Cách trồng nào hợp nhất?',
                'Suppose your group is asked to plant vetiver on a bare sloped canal bank. Which planting plan works best?'),
              [
                [q('Trồng từng khóm sát nhau thành hàng ngang theo mặt dốc ngay đầu mùa mưa', 'Plant clumps close in horizontal rows across the slope when the rains start'),
                  q('Hàng ngang sát nhau chắn trực tiếp dòng nước chảy xuống dốc, còn đầu mùa mưa giúp cỏ bén rễ.', 'Tight horizontal rows intercept downhill runoff, and early rains help roots establish.'), true],
                [q('Trồng thành hàng dọc thẳng đứng từ đỉnh dốc chạy xuống sát mép nước', 'Plant vertical rows running straight downhill from the top to the water edge'),
                  q('Hàng dọc tạo thành rãnh thẳng từ trên xuống — nước mưa sẽ chậm lại hay chảy xiết hơn?', 'Vertical rows leave straight channels downhill—would runoff slow down or speed up?')],
                [q('Trồng rải rác mỗi khóm cách xa nhau hai mét trên bờ cho đỡ tốn cây giống', 'Plant clumps scattered two metres apart across the slope to save on seedlings'),
                  q('Khoảng trống hai mét giữa các khóm có chặn được dòng nước và đất trôi qua giữa không?', 'With two-metre gaps between clumps, what happens to runoff flowing right between them?')],
                [q('Trồng gom một cụm thật dày trên đỉnh dốc thôi, bỏ trống toàn bộ mặt dốc', 'Cluster one dense patch at the very top and leave the entire lower slope bare'),
                  q('Mưa rơi thẳng xuống cả mặt dốc trống phía dưới thì đất ở đó có được giữ lại không?', 'Rain still hits the whole bare slope below—what happens to that exposed soil?')]
              ],
              q('Trồng khóm sát nhau thành hàng ngang theo mặt dốc giúp chắn dòng nước chảy xuống và giữ đất đều dọc bờ; trồng đầu mùa mưa giúp cỏ đủ ẩm để nhanh bén rễ.',
                'Planting clumps tightly in horizontal contour rows blocks downhill runoff across the whole bank, and starting with the rains gives moisture for roots to establish.'),
              { svg: figC2, alt: q('Bờ dốc trống dưới trời mưa, hỏi trồng cỏ vetiver thế nào hợp nhất.', 'Bare sloped bank in rain, asking which vetiver planting layout works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không đứng sát mép bờ đang nứt hay dưới chân bờ dốc khi mưa lớn; thấy vết nứt dài thì lùi xa và báo người lớn ngay.', 'Never stand near a cracked bank edge or below a steep slope in heavy rain; back away from long cracks and tell an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: bụi mọc sát, rễ chùm sâu, đỡ xói mòn, bảo vệ nước.', 'Summary of four points: dense clumps, deep roots, cuts erosion, guards water.') },
        keyPoints: [
          { svg: figRain, alt: altRain, text: q('Mưa rơi lên đất trống làm hạt đất rời và bị cuốn trôi.', 'Rain on bare ground loosens soil grains for runoff to wash away.') },
          { svg: figRoots, alt: altRoots, text: q('Vetiver mọc thành bụi sát, có rễ chùm đâm thẳng xuống sâu.', 'Vetiver grows in tight clumps with deep vertical fibrous roots.') },
          { svg: figRealNum, alt: q('Bờ có vetiver giảm mạnh lượng đất mất so với bờ trống.', 'Vetiver banks lose far less soil than bare banks.'),
            text: q('Hàng cỏ làm giảm mạnh lượng đất mất ở bờ kênh dốc.', 'Vetiver rows sharply cut soil loss along sloped canal banks.') },
          { svg: figEnv, alt: altEnv, text: q('Giữ đất giúp bảo vệ môi trường, nhưng nơi xói sâu vẫn cần kè.', 'Holding soil protects nature, yet deep undercutting still needs structures.') }
        ],
        links: [
          { lesson: 'b8-environment', note: q('Nối Môi trường: giảm xói mòn giúp giữ đất màu và hạn chế làm đục nước kênh.', 'Links to Environment: less erosion preserves soil and keeps canal water clearer.') },
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: ánh sáng, độ ẩm và độ sâu đất ảnh hưởng sự phát triển của cỏ.', 'Links to Ecological factors: sunlight, moisture and soil depth shape how grass grows.') }
        ]
      },

      practice: {
        questions: [
          mc('b8gd-p1', 'connect',
            q('Nối Môi trường: giả sử khúc kênh trên có bờ trống, sau mưa nước đục ngầu chảy xuống khúc dưới khiến rong nước ở khúc dưới thưa dần. Mất đất ở trên làm hại rong ở dưới bằng cách nào?',
              'Link to Environment: suppose a bare upper bank turns canal water muddy downstream after rain, and submerged water plants thin out. How does soil loss upstream harm plants downstream?'),
            [
              [q('Hạt đất trôi xuống làm nước kênh ấm lên thật nhiều nên rong ở khúc dưới bị nóng mà chết dần', 'Washed-down soil heats the canal water so much that the plants downstream slowly die of heat'),
                q('Nước kênh rộng, ít đất trôi vào thì có nóng lên nhiều không? Nước đục khác nước trong ở điểm nào?', 'Would some soil really heat a whole canal? How does cloudy water differ from clear water?')],
              [q('Đất từ bờ trên hút sạch khí oxygen trong nước kênh khiến rong chết ngạt ngay', 'Upstream soil sucks all oxygen out of the water so water plants suffocate immediately'),
                q('Rong nước cần yếu tố gì xuyên qua mặt nước để quang hợp tạo chất hữu cơ?', 'What must pass down through the water so submerged plants can photosynthesize?')],
              [q('Hạt đất đem theo quá nhiều chất bón nên rong ăn no quá mà ngừng lớn', 'Soil brings too much fertiliser, so the plants overfeed and stop growing'),
                q('Thêm chất bón thì cây thường lớn nhanh hay chậm? Nhìn vào nước đục, con có thấy đáy không?', 'Does extra fertiliser usually speed or slow plants? Can you see the bottom through cloudy water?')],
              [q('Hạt đất lơ lửng làm nước đục, cản ánh sáng xuống đáy nên rong thiếu sáng quang hợp', 'Suspended soil clouds the water, blocking light so underwater plants starve'),
                q('Nước đục cản ánh sáng chiếu xuống tầng nước sâu, làm rong dưới nước thiếu sáng để quang hợp.', 'Muddy water blocks light from reaching underwater leaves, starving them of photosynthesis.'), true]
            ],
            q('Hạt đất trôi từ bờ trống lơ lửng làm đục nước kênh, ngăn ánh sáng chiếu xuống tầng đáy. Thiếu ánh sáng, rong nước không quang hợp đủ nên dần thưa đi.',
              'Soil washed off the bare bank clouds the canal water and blocks sunlight from reaching the bottom. Without enough light, submerged plants cannot photosynthesize well and thin out.'),
            { svg: figP1, alt: q('Trái: bờ trống làm nước đục; phải: khúc dưới rong thưa dần, hỏi đất trôi hại rong cách nào.', 'Left: bare bank muddies water; right: thin downstream plants, asking how soil loss harms them.') }),
          mc('b8gd-p2', 'find-error',
            q('Bạn Khang nói: "Khúc bờ kia mới trồng cỏ vetiver tuần trước mà mưa hôm qua bờ vẫn lở, vậy cỏ vetiver vô dụng!". Bạn Khang nhầm ở chỗ nào?',
              'Khang says: "They planted vetiver on that bank last week and yesterday’s rain still washed it out, so vetiver is useless!" Where is Khang wrong?'),
            [
              [q('Cỏ vetiver chỉ giữ được đất khi trồng xen với đá hộc, trồng một mình nó thì không có tác dụng gì', 'Vetiver only holds soil when planted among big rocks; planted by itself it does nothing at all'),
                q('Số đo thật so bờ trống với bờ có hàng cỏ, và cỏ giữ đất tốt. Khúc bờ Khang thấy còn thiếu gì?', 'Real measurements compared bare banks with grass rows, and grass worked. What does this bank still lack?')],
              [q('Mưa hôm qua quá lớn, mà cỏ vetiver thì chỉ chịu được mưa nhỏ thôi', 'Yesterday’s rain was too heavy, and vetiver can only stand light rain'),
                q('Hàng cỏ lớn vẫn giữ đất qua cả mùa mưa. Một tuần thì khóm cỏ đã kịp có gì?', 'Grown hedges hold through whole rainy seasons. What has a clump managed to grow in one week?')],
              [q('Cỏ mới trồng một tuần chưa kịp mọc rễ sâu và kín hàng để giữ đất ngay lập tức', 'Grass planted a week ago has not had time to grow deep roots and a tight hedge'),
                q('Cỏ cần nhiều tháng để bộ rễ đâm sâu và bụi khép kín hàng trước khi giữ bờ vững.', 'Vetiver needs months to send roots deep and close into a dense hedge before holding soil.'), true],
              [q('Bờ kênh đó trồng nhầm giống, vì cỏ đúng giống thì giữ được đất ngay hôm đầu', 'That bank got the wrong variety, since the right one holds soil from day one'),
                q('Có giống cỏ nào vừa cắm xuống là bén rễ sâu ngay trong ngày không?', 'Is there any grass that roots deeply on the very day it is planted?')]
            ],
            q('Khang vội kết luận chỉ sau một tuần. Cỏ mới trồng rễ còn rất ngắn và bụi chưa khép kín; phải cần nhiều tháng tới một năm để rễ đâm sâu và hàng cỏ đủ dày mới giữ bờ tốt.',
              'Khang judged after just one week. Freshly planted grass still has short roots and gaps; it takes months to a year for roots to grow deep and clumps to form a tight hedge.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khang nói trồng tuần trước vẫn lở nên vô dụng, hỏi Khang nhầm ở đâu.', 'Frame quoting Khang saying week-old grass slid so it is useless, asking where Khang is wrong.') }),
          mc('b8gd-p3', 'what-if',
            q('Giả sử bà con cắt bớt lá vetiver chỉ chừa cao 30 cm cho bò ăn, nhưng giữ nguyên phần gốc và bộ rễ dưới đất. Bờ kênh còn giữ đất tốt không, vì sao?',
              'Suppose farmers trim vetiver leaves down to 30 cm for cattle feed while leaving the base and underground roots intact. Does the bank still hold soil well, and why?'),
            [
              [q('Hết giữ đất ngay, vì chỉ có ngọn lá cao phía trên mới tạo lực giữ cho bờ kênh', 'Stops holding soil at once, because only the tall leaf tips hold the bank together'),
                q('Phần nào nằm sâu trong đất ôm lấy các hạt đất và phần nào sát mặt đất cản dòng chảy?', 'Which part underground binds soil grains, and which part at ground level slows runoff?')],
              [q('Vẫn giữ đất tốt, vì phần gốc sát mặt đất cản nước còn rễ sâu vẫn ôm chặt lớp đất', 'Still holds soil well, since the base slows runoff and deep roots keep binding it'),
                q('Bộ rễ sâu và phần gốc dày vẫn nguyên vẹn để ôm đất và cản dòng chảy; lá còn mọc lại được.', 'Deep roots and dense stems stay intact to bind soil and slow water, and leaves regrow.'), true],
              [q('Bờ sẽ lập tức lở nặng hơn đất trống vì cắt lá làm bộ rễ dưới đất mục nát ngay', 'Erodes faster than bare soil because trimming leaves instantly rots all the roots'),
                q('Cắt bớt ngọn lá chừa 30 cm có làm gốc và rễ cỏ chết ngay không?', 'Does trimming leaves to 30 cm kill the crown and roots right away?')],
              [q('Chỉ còn giữ được một nửa, vì cắt nửa lá thì bộ rễ cũng ngắn lại còn một nửa', 'It holds only half as much, since cutting half the leaves makes the roots half as long'),
                q('Dao cắt phần lá trên mặt đất. Phần nằm dưới đất có bị cắt theo không?', 'The blade cuts leaves above ground. Does it cut what lies below?')]
            ],
            q('Bờ vẫn giữ đất tốt. Phần ôm chặt đất là bộ rễ chùm sâu dưới mặt đất và phần gốc dày sát mặt dốc cản dòng nước; cắt lá chừa 30 cm không hại gốc rễ và lá sẽ mọc lại.',
              'The bank still holds soil well. Deep fibrous roots bind the soil underground and the dense 30 cm base still slows runoff; trimming leaves does not harm the roots and leaves regrow.'),
            { svg: figP3, alt: q('Bụi vetiver bị cắt lá còn 30 cm nhưng gốc và rễ sâu vẫn nguyên, hỏi bờ còn giữ đất không.', 'Vetiver trimmed to 30 cm with intact base and deep roots, asking if it still holds soil.') }),
          {
            id: 'b8gd-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử trong bốn tháng, bờ trống mất 600 tấn đất mỗi hecta, bờ có vetiver mất 75 tấn mỗi hecta. Khúc bờ nhà con rộng 0,4 hecta. Hàng cỏ giữ lại được bao nhiêu tấn đất?',
              'Suppose in four months a bare bank loses 600 t of soil per ha, while a vetiver bank loses 75 t per ha. Your family’s bank covers 0.4 ha. How many tonnes of soil does the grass save?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi bờ trống 600 tấn/ha, có cỏ 75 tấn/ha, khúc bờ rộng 0,4 hecta, hỏi giữ lại mấy tấn.', 'Box showing bare 600 t/ha, grass 75 t/ha, bank 0.4 ha, asking tonnes of soil saved.') },
            answer: 210, tolerance: 0, unit: q('tấn', 't'),
            commonErrors: [
              { value: 525, feedback: q('Đó là số tấn đất giữ lại được cho cả 1 hecta (600 − 75); khúc bờ nhà con chỉ rộng 0,4 hecta nhé?', 'That is the soil saved per full hectare (600 − 75); remember the bank is only 0.4 ha?') },
              { value: 240, feedback: q('Con lấy 600 × 0,4 mà quên trừ phần đất vẫn bị mất ở bờ có cỏ (75 tấn/ha) rồi nhé?', 'You multiplied 600 × 0.4 without subtracting the 75 t/ha still lost on the grass bank?') },
              { value: 30, feedback: q('Đó mới là phần đất vẫn bị mất ở khúc bờ 0,4 hecta có cỏ (75 × 0,4); đề hỏi số đất giữ lại được nhé?', 'That is the soil still lost on the 0.4 ha grass bank (75 × 0.4); how much was saved?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: tìm số tấn giữ lại trên mỗi hecta (600 trừ 75) rồi nhân với diện tích 0,4 hecta nhé?', 'Recheck two steps: find tonnes saved per hectare (600 minus 75), then multiply by 0.4 ha?'),
            hint: q('Mỗi hecta hàng cỏ giữ lại được bao nhiêu tấn đất? Nhân số đó với 0,4 hecta sẽ ra đáp số nhé?', 'How many tonnes per hectare does the grass save? Multiply that by 0.4 ha?'),
            explain: q('Mỗi hecta hàng cỏ giữ lại được 600 − 75 = 525 tấn đất. Trên khúc bờ 0,4 hecta, lượng đất giữ lại là 525 × 0,4 = 210 tấn.',
              'Per hectare, the grass saves 600 − 75 = 525 t of soil. Across 0.4 ha, that saves 525 × 0.4 = 210 t.')
          },
          {
            id: 'b8gd-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm sạt lở ở một khúc bờ kênh TRỐNG không có cây cỏ.',
              'Put the 5 stages of collapse on a BARE canal bank without plants in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Hạt mưa rơi đập thẳng xuống mặt đất bờ trống', 'Raindrops strike straight onto the bare bank soil') },
              { text: q('Các hạt đất bị bật rời ra khỏi mặt bờ dốc', 'Soil grains break loose from the sloped surface') },
              { text: q('Dòng nước chảy cuốn các hạt đất xuống lòng kênh', 'Runoff washes the loose soil grains into the canal') },
              { text: q('Mép bờ bị khoét mỏng dần rồi hụt phần chân', 'The bank edge thins away and loses its lower support') },
              { text: q('Cả mảng đất nặng phía trên mất chỗ tựa sụp xuống', 'The heavy upper soil slab loses support and collapses') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mưa đập đất trống -> hạt đất rời ra -> nước cuốn đất xuống kênh -> mép bờ mỏng và hụt chân -> cả mảng đất phía trên sụp xuống.',
              'Rain hits bare soil -> grains loosen -> runoff washes soil away -> bank edge undercuts -> upper slab collapses.')
          },
          mc('b8gd-p6', 'real-world',
            q('Bảng bốn loại cây giả sử: bờ kênh cần cây có rễ sâu ít nhất 1,5 m sau một năm và chịu ngập liền ít nhất 60 ngày. Chọn cây nào?',
              'Table of four supposed plants: the canal bank needs roots at least 1.5 m deep after one year and at least 60 days of flood tolerance. Which plant fits?'),
            [
              [q('Cây A, vì rễ sâu tới 2,8 m là sâu nhất trong cả bảng bốn loại cây', 'Plant A, reaching 2.8 m root depth, the deepest in the table'),
                q('Cây A có rễ sâu 2,8 m nhưng chỉ chịu ngập 20 ngày có đạt mức ít nhất 60 ngày không?', 'Plant A reaches 2.8 m roots, yet does 20 days meet the 60-day flood limit?')],
              [q('Cây B, vì chịu ngập liền tới 90 ngày là bền nước nhất trong bảng', 'Plant B, surviving 90 flood days, the longest flood tolerance shown'),
                q('Cây B chịu ngập 90 ngày nhưng rễ chỉ sâu 0,3 m có đạt mức ít nhất 1,5 m không?', 'Plant B survives 90 days, yet does 0.3 m meet the 1.5 m root depth limit?')],
              [q('Cây C, rễ sâu 1,9 m và chịu ngập 75 ngày, đạt cả hai điều kiện', 'Plant C, 1.9 m roots and 75 flood days, meeting both bank limits'),
                q('Cây C đạt đồng thời hai điều kiện: rễ 1,9 m (≥ 1,5 m) và chịu ngập 75 ngày (≥ 60 ngày).', 'Plant C passes both: 1.9 m roots (≥ 1.5 m) and 75 flood days (≥ 60 days).'), true],
              [q('Cây D, rễ sâu 1,2 m và chịu ngập 45 ngày ở mức trung bình', 'Plant D, 1.2 m roots and 45 flood days in the middle range'),
                q('So 1,2 m với mốc 1,5 m và 45 ngày với mốc 60 ngày xem cây D có đạt điều kiện nào không?', 'Compare 1.2 m against 1.5 m and 45 days against 60 days—does Plant D meet either limit?')]
            ],
            q('Chỉ cây C đạt cả hai điều kiện: rễ sâu 1,9 m (≥ 1,5 m) và chịu ngập 75 ngày (≥ 60 ngày). Cây A chịu ngập quá ngắn (20 ngày), cây B rễ quá nông (0,3 m), cây D trượt cả hai.',
              'Only Plant C meets both limits: 1.9 m roots (≥ 1.5 m) and 75 flood days (≥ 60 days). A fails flooding (20 days), B has shallow roots (0.3 m), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại cây giả sử: A 2,8 m và 20 ngày; B 0,3 và 90; C 1,9 và 75; D 1,2 và 45.', 'Table of four supposed plants: A 2.8 m and 20 days; B 0.3 and 90; C 1.9 and 75; D 1.2 and 45.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hàng cỏ dưới tán cây, phép thử khay đất và câu nói của em nhỏ.',
          'Three supposed cases on shaded grass, a soil-tray test, and a sibling’s remark.'
        ),
        questions: [
          mc('b8gd-a1', 'real-world',
            q('Giả sử hai khúc bờ trồng vetiver cùng ngày, cùng giống, cùng dốc; một năm sau khúc phải kín hàng, khúc trái dưới tán cây to lại còi, hở và vẫn lở. Nghi gì và kiểm sao?',
              'Suppose two equal banks planted the same vetiver on the same day differ after a year: right is dense, left is sparse and still eroding under big shade trees. What to suspect and test?'),
            [
              [q('Nghi thiếu nắng dưới tán; tỉa bớt tán nửa khúc trái, nửa kia để nguyên, vài tháng sau đo độ kín', 'Suspect shade; thin tree canopy over half the left bank, leave the other half, and measure density'),
                q('Chia đôi khúc trái để tỉa tán một nửa và giữ đối chứng nửa kia giúp kiểm trực tiếp ảnh hưởng ánh sáng.', 'Thinning canopy over half while keeping the other half shaded directly tests the sunlight effect.'), true],
              [q('Nghi giống cỏ khúc trái khác loại; nhổ sạch cả hai khúc bờ rồi trồng lại hết bằng một giống mới mua', 'Suspect a different variety on the left; pull up both banks and replant everything with newly bought grass'),
                q('Đề đã nói cùng giống, cùng ngày. Nhổ hết cả hai khúc thì còn gì để so?', 'They were the same variety, planted the same day. With both pulled up, what is left to compare?')],
              [q('Nghi khúc trái thiếu nước kênh; tưới thêm mỗi ngày cho đúng một bụi, chờ một tuần rồi kết luận luôn', 'Suspect the left lacks canal water; water just one clump each day, wait a week and decide at once'),
                q('Hai khúc nằm cạnh cùng con kênh. Một bụi trong một tuần có đủ tin không?', 'Both banks sit by the same canal. Is one clump for one week enough?')],
              [q('Nghi trâu bò ăn mất cỏ khúc trái; rào kín cả hai khúc cùng lúc rồi chờ xem sang năm có hết lở không', 'Suspect cattle ate the left grass; fence both banks at the same time and wait until next year'),
                q('Rào cả hai khúc một lượt thì lấy gì mà so? Ngoài chuyện bị ăn, chỗ khúc trái còn khác gì?', 'With both banks fenced at once, what do you compare? What else is different about the left spot?')]
            ],
            q('Nên nghi hàng cỏ khúc trái bị còi do thiếu ánh sáng dưới tán cây to. Kiểm bằng cách tỉa bớt tán cây che ở một nửa khúc trái, giữ nguyên nửa kia làm đối chứng, vài tháng sau đo độ kín hàng cỏ để so.',
              'Suspect lack of sunlight under the big tree canopy stunted the left row. Thin the canopy over half of the left stretch while keeping the other half shaded as a control, then compare hedge density months later.'),
            { svg: figA1, alt: q('Trái: bờ dưới tán cây cỏ còi; phải: bờ ngoài nắng cỏ kín, hỏi nghi gì và kiểm sao.', 'Left: shaded thin grass; right: sunny dense grass, asking what to suspect and test.') }),
          mc('b8gd-a2', 'real-world',
            q('Giả sử nhóm muốn đo xem khay đất có cỏ giữ đất tốt hơn khay đất trống bao nhiêu. Bày thử sao cho công bằng?',
              'Suppose a group wants to measure how much better grassed soil holds earth than bare soil. How should they run a fair test?'),
            [
              [q('Kê khay có cỏ nằm gần phẳng rồi tưới nhẹ, còn khay đất trống kê thật dốc rồi dội mạnh từ trên cao', 'Keep the grass tray nearly flat with gentle rain, and tilt the bare tray steep with high pouring'),
                q('Đổi cùng lúc độ dốc, cách tưới và lớp cỏ thì làm sao biết đất ít trôi là nhờ có cỏ?', 'Changing slope, pouring height and grass cover together hides what reduced soil loss.')],
              [q('Cho cát mịn rời vào khay đất trống và cho đất sét cứng vào khay có cỏ rồi so màu nước chảy ra một lần', 'Fill the bare tray with loose sand and the grass tray with stiff clay, then compare water colour once'),
                q('Dùng hai loại đất khác hẳn nhau thì phép so sánh tác dụng của cỏ có còn công bằng không?', 'Using two different soil types mixes soil texture into the grass comparison.')],
              [q('Làm đúng một khay có cỏ và một khay đất trống rồi nhìn bằng mắt đoán đại xem khay nào trôi nhiều hơn', 'Build just one grass tray and one bare tray, then guess by eye which tray lost more soil'),
                q('Chỉ thử một khay mỗi kiểu và ước lượng bằng mắt dễ sai lệch; cần mấy khay và đo đất trôi sao?', 'One tray each and eyeballing is imprecise—how should you repeat and weigh eroded soil?')],
              [q('Khay cùng loại đất, cùng độ dốc, tưới cùng nước và độ cao; chỉ đổi có cỏ; nhiều khay; lắng phơi cân đất', 'Equal trays, soil, slope, water and pour height; vary only grass; repeat trays; settle, dry, weigh soil'),
                q('Giữ cố định đất, dốc, nước và độ cao tưới trên nhiều khay, rồi lắng phơi cân đất trôi là công bằng.', 'Holding soil, slope, water and height fixed across repeated trays and weighing dried sediment is fair.'), true]
            ],
            q('Cách thử công bằng là dùng các khay cùng loại đất, cùng độ dốc, tưới cùng lượng nước ở cùng độ cao; chỉ khác có cỏ hay đất trống; mỗi kiểu nhiều khay; hứng nước chảy ra, để lắng, phơi khô rồi cân đất.',
              'A fair test uses equal trays with the same soil and slope, pours equal water from the same height, varies only grass cover across multiple trays, and settles, dries, and weighs the runoff soil.'),
            { svg: figA2, alt: q('Hai khung trung tính khay A và khay B, hỏi bày thử công bằng đo đất trôi ra sao.', 'Two neutral frames tray A and tray B, asking how to run a fair soil-loss test.') }),
          {
            id: 'b8gd-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Vậy mình trồng cỏ vetiver khắp nơi, nhổ hết các cây khác đi là hết sạt lở!". Con trả lời em thế nào?',
              'A younger sibling says: "Then let’s plant vetiver everywhere and pull out all other plants to stop every landslide!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói trồng vetiver khắp nơi, nhổ hết cây khác, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying plant vetiver everywhere and remove other plants, asking how you reply.') },
            points: [
              q('Nơi sông xói sâu dưới chân bờ thì mình cỏ vetiver không đủ chặn sạt lở.', 'Where rivers deeply undercut a bank toe, vetiver alone cannot stop collapse.'),
              q('Nhổ hết cây khác chỉ trồng một loài làm giảm đa dạng loài và mất chỗ ở sinh vật.', 'Removing other plants for one species cuts diversity and wildlife habitats.'),
              q('Nên trồng kết hợp vetiver với cây bản địa phù hợp và kè khi bờ xói sâu.', 'Combine vetiver with native plants and engineered barriers where undercutting is deep.')
            ],
            model: q(
              'Không nên làm vậy đâu em: chỗ sông chảy xiết xói sâu dưới chân bờ thì hàng cỏ không chặn nổi, vẫn cần kè chắc. Hơn nữa, nhổ hết cây khác chỉ trồng một loài cỏ sẽ làm mất đa dạng loài và mất chỗ sống của chim, côn trùng; nên trồng kết hợp hài hoà nhiều loài cây phù hợp.',
              'We shouldn’t do that: where fast rivers deeply undercut a bank toe, grass alone cannot stop collapse and strong barriers are needed. Also, replacing all other plants with one grass hurts species diversity and wildlife homes; mixing suitable native plants works better.'
            ),
            explain: q('Câu trả lời cần nêu hai ý chính: nơi xói sâu dưới chân bờ cỏ không đủ chặn sạt lở, và trồng độc một loài sẽ làm giảm đa dạng loài sinh vật.',
              'A strong reply notes two points: vetiver alone cannot stop deep bank undercutting, and planting only one species harms biodiversity.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: lấy hai hộp sữa cắt bỏ một mặt, một hộp đựng đất trống, một hộp đựng đất có khóm cỏ còn rễ xin ở góc vườn; kê nghiêng như nhau, tưới cùng một ly nước, làm 3 lần; so màu nước chảy ra và viết 2 câu giải thích vì sao.',
          'At-home task: cut one side off two milk cartons—fill one with bare garden soil and one with soil holding rooted grass; tilt both equally, pour one cup of water 3 times, compare the runoff water colour, and write 2 sentences explaining why.'
        )
      },

      review: {
        cards: [
          { id: 'b8gd-r1', front: q('Vì sao hàng cỏ vetiver giúp giữ bờ kênh tốt hơn nhiều so với đất trống?', 'Why does a vetiver hedge hold a canal bank much better than bare soil?'),
            back: q('Bụi cỏ mọc sát cản dòng chảy, còn chùm rễ gồm nhiều sợi mảnh đâm thẳng xuống sâu ôm chặt các hạt đất.', 'Tight clumps slow runoff while dense fibrous roots plunge straight down to bind soil grains.') },
          { id: 'b8gd-r2', front: q('Vì sao cỏ có rễ nông 10 cm dễ tuột nguyên mảng hơn vetiver rễ sâu sau mưa dài?', 'Why can shallow 10 cm roots slide off as a slab after long rain unlike deep vetiver roots?'),
            back: q('Rễ nông chỉ giữ lớp mặt mỏng mà không neo vào tầng đất sâu bền hơn, nên đất sũng nước dễ trượt nguyên mảng.', 'Shallow roots only grip the top layer without anchoring into firmer subsoil, so wet soil slides off.') },
          { id: 'b8gd-r3', front: q('Trồng vetiver trên bờ dốc trống theo hướng hàng nào và vào lúc nào thì hợp nhất?', 'Which row direction and season work best when planting vetiver on a bare slope?'),
            back: q('Nên đặt khóm sát nhau chạy ngang sườn dốc lúc mưa mới xuống để chắn dòng nước và giúp rễ mau bén.', 'Place tight clumps across the slope as rains start so hedges break runoff and roots take hold fast.') },
          { id: 'b8gd-r4', front: q('Đất trôi từ bờ trống xuống kênh làm hại rong nước ở khúc dưới bằng cách nào?', 'How does soil eroding from a bare bank harm submerged plants downstream?'),
            back: q('Hạt đất lơ lửng làm đục nước kênh, cản ánh sáng chiếu xuống đáy khiến rong thiếu sáng để quang hợp.', 'Suspended soil clouds the water and blocks sunlight, leaving submerged plants too little light to photosynthesize.') },
          { id: 'b8gd-r5', front: q('Cỏ vetiver có chặn được mọi vụ sạt lở không và cần nhớ quy tắc an toàn nào?', 'Can vetiver stop every bank collapse, and what safety rule should you remember?'),
            back: q('Không: nơi sông xói sâu dưới chân bờ vẫn cần kè; luôn tránh xa mép bờ nứt hay chân dốc khi mưa lớn và báo người lớn.', 'No: deep undercutting still needs structures; always stay away from cracked edges or steep slopes in heavy rain and tell an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
