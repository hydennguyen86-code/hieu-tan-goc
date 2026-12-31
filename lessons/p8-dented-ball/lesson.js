/* Lesson: p8-dented-ball — Bóng bàn móp: sao nhúng nước nóng lại tròn? /
 * Dented table tennis ball: why does hot water fix it?
 * Bài mở rộng phần Sự nở vì nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-mb-why: p8mb-c1 p8mb-p1 p8mb-p2 p8mb-p3 p8mb-a1
 * - p8-mb-act: p8mb-c2 p8mb-p4 p8mb-p5 p8mb-p6 p8mb-a2 p8mb-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - MadSci Network, https://www.madsci.org/posts/archives/mar99/921908145.Ch.r.html [trích]:
 *   lượng không khí trong bóng giữ nguyên; nóng lên thì áp suất tăng đủ đẩy vỏ về dáng cũ; nước nóng làm vỏ mềm hơn chút; quá nóng làm hỏng dáng.
 * - Séré 1984 (nghiên cứu với 280 học sinh Pháp), https://bibnum.publimath.fr/IGR/IGR84018.pdf [trích]:
 *   quả không thủng thì tròn lại; quả thủng chỉ sủi bọt, áp suất trong bằng ngoài.
 * - Khoa Vật lí, Đại học Quốc gia Đài Loan, https://hep1.phys.ntu.edu.tw/~listeve/lm/physics/dailylife/q19.htm [trích]:
 *   chọc một lỗ thì cách nhúng nước nóng không còn tác dụng.
 * - Wayne Breslyn, https://www.youtube.com/watch?v=7M2ih9l6eGE [trích lời mô tả]:
 *   dùng nước nóng nhưng không sôi, vì quá nóng làm hỏng bóng.
 * - Make Science Fun, https://www.youtube.com/watch?v=JTD45FWdxmY [xem, tiếng Anh]:
 *   thả bóng móp vào nước nóng, dìm xuống, chờ khoảng 5 giây.
 * - Thầy Duy dạy Lý, https://www.youtube.com/watch?v=_kIy5Af1MtE [xem, tiếng Việt]:
 *   phân tử khí chuyển động nhanh hơn, va vào vỏ mạnh hơn, áp suất tăng.
 * - Luật bóng bàn quốc tế: đường kính 40 mm, khối lượng 2,7 g.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * tình huống nhúng nước đá ngay (p3) là suy luận từ áp suất khí giảm khi lạnh, chưa có nguồn riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#ea580c',
    LINE = '#334155', SLATE = '#64748b', WATER = '#bae6fd', WATER_ST = '#0284c7',
    BOWL = '#475569', AIR = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm³|cm|mm|g|giây|phút|lần|câu|quả)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm³|cm|mm|g|s|min|times?|sentences?|balls?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function ball(cx, cy, r, opts) {
    var o = opts || {};
    var s = '';
    if (o.dented) {
      s += path('M' + (cx - r) + ',' + cy +
        ' A' + r + ',' + r + ' 0 1,0 ' + (cx + r) + ',' + cy +
        ' A' + r + ',' + r + ' 0 0,0 ' + (cx + r * 0.55) + ',' + (cy - r * 0.82) +
        ' Q' + cx + ',' + (cy - r * 0.25) + ' ' + (cx - r * 0.55) + ',' + (cy - r * 0.82) +
        ' A' + r + ',' + r + ' 0 0,0 ' + (cx - r) + ',' + cy + ' Z', SLATE, 2, o.waterFill ? WATER : '#ffffff');
    } else {
      s += circ(cx, cy, r, o.waterFill ? WATER : '#ffffff', SLATE, 2);
    }
    if (o.dots) {
      [[-6, 4], [6, 5], [0, -1], [-7, -5], [7, -4]].forEach(function (p) {
        s += circ(cx + p[0], cy + p[1], 2.2, AIR);
      });
    }
    if (o.push) {
      s += go(cx, cy, cx, cy - r + 4, RED, 2.6) +
        go(cx, cy, cx - r + 5, cy + 4, RED, 2.2) +
        go(cx, cy, cx + r - 5, cy + 4, RED, 2.2);
    }
    return s;
  }

  function bowlScene(opts) {
    var o = opts || {};
    var s = rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
      path('M102,46 L124,114 L276,114 L298,46 Z', INK, 2, BOWL) +
      path('M108,60 L126,108 L274,108 L292,60 Z', WATER_ST, 1.4, WATER);
    if (o.steam) {
      [152, 200, 248].forEach(function (x) {
        s += path('M' + x + ',46 Q' + (x - 4) + ',36 ' + x + ',26', '#94a3b8', 2);
      });
    }
    if (o.heat) {
      s += go(140, 84, 174, 84, AMBER, 2.8) + go(260, 84, 226, 84, AMBER, 2.8);
    }
    if (o.ball) {
      s += ball(200, o.float ? 62 : 84, 20, o.ball);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bowlScene({ steam: true, ball: { dented: false, dots: true } }) +
    lab(200, 150, 'không bơm gì mà sao tròn?', 'no air pumped, why round?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figShell = card(
    rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    ball(200, 68, 30, { dented: true, dots: true }) +
    lab(200, 154, 'vỏ kín chứa không khí', 'sealed shell holds air', BLUE, 22),
    194
  );

  var figHeat = card(
    bowlScene({ steam: true, heat: true, ball: { dented: true, dots: true, push: true } }) +
    lab(200, 154, 'nóng lên, khí đẩy mạnh hơn', 'warmer air pushes harder', RED, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật của bóng bàn', 'Measured ball figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, 'Rộng 40 mm; nặng 2,7 g', '40 mm wide; mass 2.7 g', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Nước nóng: ~5–10 giây bật', 'Hot water: ~5–10 s pop', BLUE, 22),
    208
  );

  var figSummary = card(
    bowlScene({ steam: true, heat: true, ball: { dented: false, dots: true, push: true } }) +
    path('M200,126 V226', '#cbd5e1', 2) +
    lab(104, 150, 'khí sẵn trong', 'air inside', BLUE, 22) +
    lab(296, 150, 'nóng: va mạnh', 'hot: hits hard', AMBER, 22) +
    lab(98, 200, 'áp suất đẩy', 'pressure push', RED, 22) +
    lab(296, 200, 'người lớn rót', 'adult pours', INK, 22),
    240
  );

  var figC1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(20, 44, 160, 56, WATER, WATER_ST, 1.2, 4) +
    rect(220, 44, 160, 56, WATER, WATER_ST, 1.2, 4) +
    ball(100, 74, 19, { dented: false, dots: true }) +
    ball(300, 74, 19, { dented: true }) +
    circ(318, 54, 4, '#ffffff', WATER_ST, 1.4) + circ(324, 40, 4.5, '#ffffff', WATER_ST, 1.4) +
    lab(100, 134, 'trái: tròn', 'left: round', BLUE, 22) +
    lab(300, 134, 'phải: sủi bọt', 'right: bubbles', RED, 22) +
    lab(200, 180, 'vì sao quả phải vẫn móp?', 'why stays dented?', RED, 22),
    220
  );

  var figC2 = card(
    bowlScene({ steam: true, ball: { dented: true, dots: true } }) +
    lab(200, 152, 'sửa 3 quả để còn đánh được', 'fix 3 balls to still play', BLUE, 22) +
    lab(200, 196, 'người lớn chọn cách nào?', 'which method works best?', RED, 22),
    234
  );

  var figP1 = card(
    rect(10, 16, 180, 86, '#ffffff', LINE, 1.6, 8) +
    rect(210, 16, 180, 86, '#ffffff', LINE, 1.6, 8) +
    ball(100, 59, 22, { dented: true, waterFill: true }) +
    ball(300, 59, 22, { dented: true, dots: true }) +
    lab(100, 128, 'đầy nước', 'water-filled', WATER_ST, 22) +
    lab(300, 128, 'chứa khí', 'air-filled', BLUE, 22) +
    lab(200, 178, '70 °C: quả nào dễ tròn?', '70 °C: which pops better?', RED, 22),
    218
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Nước nóng thấm vô trong,', 'Hot water soaked inside,', INK, 22) +
    lab(200, 104, 'nên bóng mới phồng tròn!', 'making the ball swell up!', INK, 22) +
    lab(200, 186, 'Bạn Thư nhầm ở chỗ nào?', 'Where is Thu wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(14, 16, 372, 104, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M102,46 L124,112 L276,112 L298,46 Z', INK, 2, BOWL) +
    path('M108,60 L126,106 L274,106 L292,60 Z', WATER_ST, 1.4, '#e0f2fe') +
    rect(134, 66, 16, 14, '#ffffff', WATER_ST, 1.4, 3) +
    rect(246, 66, 16, 14, '#ffffff', WATER_ST, 1.4, 3) +
    ball(200, 82, 19, { dented: false, dots: true }) +
    lab(200, 152, 'bóng còn nóng vào nước đá', 'still hot, into ice water', BLUE, 22) +
    lab(200, 198, 'chỗ móp cũ sẽ ra sao?', 'what happens to the dent?', RED, 22),
    236
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '28 lên 32 cm³; 10 °C nở 1', '28 to 32 cm³; 1 per 10 °C', INK, 22) +
    lab(200, 112, 'lúc đầu khí đang 28 °C', 'air starts at 28 °C', BLUE, 22) +
    lab(200, 196, 'cần nóng tới mấy °C?', 'what °C is needed?', RED, 22),
    238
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
      ['A', '98', '9'],
      ['B', '75', '2'],
      ['C', '78', '7'],
      ['D', '45', '5']
    ];
    var s = lab(52, 28, 'Tô', 'Bowl', SLATE, 22) +
      lab(176, 28, 'Nhiệt (°C)', 'Temp (°C)', SLATE, 22) +
      lab(320, 28, 'Sâu (cm)', 'Depth (cm)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-bowl="' + r[0] + '" data-temp="' + r[1] + '" data-depth="' + r[2] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(320, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '65–85 °C và sâu ≥ 5 cm: ?', '65–85 °C & depth ≥ 5 cm: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(20, 52, 160, 48, WATER, WATER_ST, 1.2, 4) +
    rect(220, 52, 160, 48, WATER, WATER_ST, 1.2, 4) +
    ball(100, 76, 18, { dented: false, dots: true }) +
    ball(300, 52, 18, { dented: true, dots: true }) +
    lab(100, 134, 'trái: ngập', 'left: under', BLUE, 22) +
    lab(300, 134, 'phải: nổi', 'right: floats', RED, 22) +
    lab(200, 180, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    220
  );

  var figA2 = card(
    rect(14, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    rect(214, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    lab(100, 84, 'nước ấm', 'warm water', INK, 22) +
    lab(300, 84, 'nước nóng', 'hot water', INK, 22) +
    lab(200, 182, 'bày thử sao công bằng?', 'how to test fairly?', RED, 22),
    226
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Bỏ quả bóng móp vô', 'Put the dented ball in', INK, 22) +
    lab(200, 104, 'lò vi sóng cho lẹ!', 'the microwave for speed!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altBowl = q('Tô xám đậm đựng nước nóng xanh nhạt có hơi xám và quả bóng bàn trắng chứa các chấm không khí xanh dương.', 'Dark grey bowl of light blue hot water with grey steam and a white table tennis ball containing blue air dots.');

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
    id: 'p8-dented-ball',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Sự nở vì nhiệt: chẳng ai bơm thêm hơi vào, vì sao nhúng quả bóng bàn bị móp vào tô nước nóng lại bật tròn vo?',
      'Extension on Thermal expansion: nobody pumped air in, so why does dipping a dented table tennis ball in hot water pop it round?'
    ),
    terms: [
      q('sự nở vì nhiệt', 'thermal expansion'),
      q('chất khí', 'gas'),
      q('áp suất', 'pressure'),
      q('truyền nhiệt', 'heat transfer'),
      q('phân tử', 'molecule'),
      q('chuyển động', 'motion'),
      q('thể tích', 'volume'),
      q('nhiệt độ', 'temperature')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Duy dạy Lý', verified: '2026-12-31', title: q('Vì sao bóng bàn móp phồng lại trong nước nóng?', 'Why does a dented ball pop back in hot water? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=_kIy5Af1MtE' },
      { kind: 'video', lang: 'en', source: 'Make Science Fun', verified: '2026-12-31', title: q('Sửa quả bóng bàn bị móp (tiếng Anh)', 'How to remove the dent from a table tennis ball'), url: 'https://www.youtube.com/watch?v=JTD45FWdxmY' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giờ ra chơi, bạn con giẫm trúng quả bóng bàn, móp một lỗ như đồng tiền. Cả đám tính bỏ. Thầy thể dục đem vô phòng, thả vô tô nước nóng, lấy muỗng đè cho chìm. Nghe "bụp" một tiếng nhỏ, quả bóng tròn vo. Con cầm lên ngó hoài: đâu có ai bơm gì vô trong đó đâu?',
          'At recess, a friend steps on your table tennis ball, leaving a coin-sized dent. Everyone is about to toss it. Your PE teacher drops it into a bowl of hot water and holds it under with a spoon. With a soft pop, the ball turns round again—yet nobody pumped anything inside.'
        ),
        prompt: q(
          'Không ai bơm gì thêm, vì sao nhúng vào nước nóng thì quả bóng móp lại bật tròn vo?',
          'With nothing pumped inside, why does dipping the dented ball in hot water make it pop round again?'
        ),
        figure: {
          svg: figHook,
          alt: q('Tô nước nóng có quả bóng bàn trắng chứa các chấm không khí xanh dương và dấu hỏi vì sao bóng tròn lại.', 'Bowl of hot water with a white table tennis ball holding blue air dots and a question mark asking why it popped round.')
        },
        options: [
          { text: q('Nước nóng làm nhựa mềm ra nên phần vỏ bị móp tự duỗi về lại dáng cũ', 'Hot water softens the plastic, so the dented part straightens back by itself') },
          { text: q('Không khí sẵn có trong bóng nóng lên và đẩy chỗ vỏ bị móp bật ra', 'The air already inside warms up and pushes the dented shell back out') },
          { text: q('Nước nóng ép đều lên quả bóng từ mọi phía nên nặn nó tròn trở lại', 'Hot water presses on the ball evenly from all sides and squeezes it round') }
        ],
        answer: 1,
        reveal: q(
          'Không khí sẵn có bên trong quả bóng nóng lên, tăng áp suất và đẩy chỗ vỏ bị móp bật tròn trở lại.',
          'The air already inside the ball warms up, builds pressure, and pushes the dented shell back out.'
        )
      },

      explore: {
        intro: q(
          'Lần mẫu giả sử: bóng kín, móp vừa, dìm ngập trong nước 70 °C, bật sau 10 giây. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: sealed ball, medium dent, submerged in 70 °C water, pops in 10 s. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-dented-ball/lab',
        tasks: [
          { id: 'p8mb-t1', auto: true, text: q('Mở Chỗ móp bật ra nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the dent pop back faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8mb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8mb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm chỗ móp bật nhanh hay chậm hơn có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the speed have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong quả bóng bàn xảy ra chuyện gì khi gặp nước nóng?', 'What happens inside the table tennis ball in hot water?'),
            items: [
              { svg: figShell, alt: q('Quả bóng bàn trắng bị móp có lớp vỏ mỏng dán kín, bên trong có các chấm không khí xanh dương.', 'White dented table tennis ball with a sealed thin shell containing blue air dots inside.'),
                text: q('Quả bóng bàn có lớp vỏ nhựa mỏng, bên trong chứa không khí và được dán kín.', 'A table tennis ball has a thin sealed plastic shell filled with air.') },
              { svg: figShell, alt: q('Các chấm không khí xanh dương bên trong quả bóng chuyển động va vào mặt trong vỏ.', 'Blue air dots inside the ball moving and hitting the inner shell wall.'),
                text: q('Các **phân tử** không khí **chuyển động** không ngừng, va vào mặt trong của vỏ tạo ra **áp suất**.', 'Air **molecules** stay in constant **motion**, hitting the inner wall to create **pressure**.') },
              { svg: figHeat, alt: q('Mũi tên nhiệt màu cam từ nước nóng đi qua vỏ làm khí bên trong nóng lên và mũi tên đỏ đẩy ra.', 'Orange heat arrows from hot water pass through the shell, warming the air so red arrows push outward.'),
                text: q('Nước nóng **truyền nhiệt** qua lớp vỏ mỏng làm tăng **nhiệt độ** của không khí bên trong.', 'Hot water transfers heat (**heat transfer**) through the thin shell, raising the inner air **temperature**.') },
              { svg: figHeat, alt: altBowl,
                text: q('Phân tử khí chạy nhanh hơn, va vào vỏ mạnh và nhiều lần hơn nên áp suất bên trong tăng.', 'Air molecules move faster, hitting the shell harder and more often so inner pressure rises.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhựa gặp nóng tự nhớ dáng cũ nên bật ra? Không: nhựa ấm chỉ mềm hơn chút, phải có lực đẩy từ không khí bên trong.', 'Does warm plastic remember its round shape? No: warmth softens it slightly, yet inner air must push it out.') },
          {
            type: 'check',
            question: mc('p8mb-c1', 'explain',
              q('Giả sử hai quả bóng móp như nhau thả vào tô nước 80 °C: quả trái tròn sau 8 giây, quả phải có vết nứt nhỏ, sủi bọt khí và vẫn móp. Vì sao?',
                'Suppose two equally dented balls drop into 80 °C water: the left pops round in 8 s, the right has a tiny crack, bubbles, and stays dented. Why?'),
              [
                [q('Nước lọt vào quả phải làm nó nặng thêm, nên vỏ bị kéo xuống và không bật ra được', 'Water got into the right ball and made it heavier, so its shell is dragged down'),
                  q('Có thể có chút nước lọt vào. Nhưng bọt khí đi ra liên tục thì trong bóng đang mất thứ gì?', 'A little water may get in. But as bubbles keep leaving, what is the ball losing?')],
                [q('Không khí nở ra thoát qua vết nứt nên áp suất trong bóng không tăng đủ đẩy vỏ', 'Expanding air escapes through the crack so inner pressure cannot build to push out'),
                  q('Có vết nứt làm không khí nóng thoát ra ngoài thành bọt khí, áp suất trong bóng bằng bên ngoài nên không đẩy được vỏ.', 'The crack lets warmed air escape as bubbles, keeping inner pressure equal to outside so the dent stays.'), true],
                [q('Vết nứt làm lớp vỏ quanh đó yếu đi, nên vỏ không còn đủ cứng để giữ dáng tròn', 'The crack weakens the shell around it, so it is no longer stiff enough to stay round'),
                  q('Vỏ yếu thì càng dễ bị đẩy ra chứ? Nhìn kĩ mấy bọt khí: chúng từ đâu tới?', 'Would a weak shell not be easier to push out? Look at the bubbles: where do they come from?')],
                [q('Quả phải bị móp sâu hơn quả trái, nên phải ngâm lâu hơn mới bật ra hết được', 'The dent on the right is deeper than on the left, so it needs a longer soak to pop'),
                  q('Đề cho hai quả móp như nhau. Vậy điều gì chỉ có ở quả phải?', 'The question says both dents are alike. So what is found only on the right ball?')]
              ],
              q('Khi vỏ có vết nứt, không khí nóng lên và nở ra liền thoát ra ngoài thành các bọt khí. Áp suất bên trong không tăng cao hơn bên ngoài nên không đẩy chỗ móp bật ra được.',
                'With a crack in the shell, warmed expanding air escapes outside as bubbles. Inner pressure never rises above outside pressure, so it cannot push the dent back out.'),
              { svg: figC1, alt: q('Hai quả bóng trong nước 80 độ: quả trái tròn lại, quả phải có vết nứt sủi bọt và vẫn móp, hỏi vì sao.', 'Two balls in 80 °C water: left turns round, right has a crack with bubbles and stays dented, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật và đặc điểm của chất khí', 'Measured ball figures and gas expansion'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật của bóng bàn thi đấu: đường kính 40 mm, nặng 2,7 g; nước nóng khoảng 5 đến 10 giây bật ra.', 'Measured competition ball figures: 40 mm diameter, 2.7 g mass; pops in ~5–10 s in hot water.'),
                text: q('Bóng bàn thi đấu đường kính 40 mm, nặng 2,7 g; ngâm nước nóng không sôi khoảng 5–10 giây là bật ra.', 'A competition ball is 40 mm wide and 2.7 g; hot non-boiling water pops a dent in ~5–10 s.') },
              { svg: figHeat, alt: altBowl,
                text: q('**Chất khí** tăng **thể tích** do **sự nở vì nhiệt** nhiều hơn hẳn chất rắn và chất lỏng.', 'A **gas** increases in **volume** from **thermal expansion** far more than solids or liquids.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phải có thêm khí mới từ ngoài vào bóng mới phồng? Không: lượng không khí trong bóng kín giữ nguyên, chỉ nóng lên và đẩy mạnh hơn.', 'Does extra air enter to inflate it? No: the sealed air amount stays constant, just warming to push harder.') },
          {
            type: 'check',
            question: mc('p8mb-c2', 'real-world',
              q('Giả sử có ba quả bóng móp cần sửa mà vẫn dùng đánh được. Người lớn làm cách nào hợp nhất?',
                'Suppose three dented balls need fixing so they can still be played. Which method by an adult works best?'),
              [
                [q('Dìm chìm từng quả trong nước nóng chưa sôi vài chục giây rồi vớt ra để nguội trên khăn', 'Submerge each ball in hot non-boiling water for several seconds, then cool on a towel'),
                  q('Nước nóng chưa sôi đủ làm không khí nở đẩy vỏ mà không làm hỏng dáng, dìm ngập giúp nóng đều.', 'Hot non-boiling water warms air enough to pop the dent without warping the shell, and submerging heats evenly.'), true],
                [q('Ngâm cả ba quả trong nước ấm cỡ nước tắm thật lâu, để vỏ khỏi bị nóng quá', 'Soak all three in bath-warm water for a long time, so that the shells never overheat'),
                  q('Nước ấm thì an toàn cho vỏ. Nhưng không khí bên trong có nóng lên đủ để đẩy vỏ không?', 'Warm water is kind to the shell. But does the air inside get hot enough to push?')],
                [q('Thả cả ba quả nổi trên mặt nước nóng, chỗ móp quay lên trên để dễ canh chừng', 'Float all three on hot water with the dents facing up, so they are easy to watch'),
                  q('Nếu chỗ móp nằm trên mặt nước thì phần khí và vỏ ở đó có nhận đủ nhiệt không?', 'If the dent stays above the hot water, does that side receive enough heat to pop back?')],
                [q('Chọc một lỗ kim nhỏ rồi thổi hơi vào cho bóng phồng, sau đó dán kín lỗ lại', 'Prick a tiny hole, blow air in until the ball is round, then seal the hole with tape'),
                  q('Miếng dán làm quả bóng nặng lệch một bên. Lúc đánh, nó còn nảy đều không?', 'Tape makes one side heavier. Would the ball still bounce true in play?')]
              ],
              q('Người lớn dìm ngập từng quả trong nước nóng chưa sôi vài chục giây rồi vớt ra để nguội trên khăn: đủ nóng để khí đẩy vỏ tròn lại mà không làm biến dạng bóng do quá nóng.',
                'An adult submerges each ball in hot non-boiling water for several seconds, then cools it on a towel: hot enough to pop the dent without warping the shell from boiling heat.'),
              { svg: figC2, alt: q('Tô nước nóng và bóng móp, hỏi người lớn chọn cách nào để sửa ba quả bóng còn đánh được.', 'Bowl of hot water with a dented ball, asking which adult method fixes three playable balls.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước nóng do người lớn rót, thả và vớt bóng bằng muỗng dài; không nấu bếp, bỏ lò vi sóng hay để gần lửa vì vỏ dễ cháy.', 'Adults pour hot water and dip or scoop balls with a long spoon; never boil on a stove, microwave, or heat near flames—shells ignite easily.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: khí sẵn bên trong, nóng lên va mạnh hơn, áp suất tăng đẩy vỏ và người lớn rót nước.', 'Summary of four ideas: air already inside, hotter hits harder, pressure pushes out, adult pours water.') },
        keyPoints: [
          { svg: figShell, alt: q('Quả bóng bàn có vỏ mỏng dán kín chứa sẵn không khí.', 'Table tennis ball has a sealed thin shell holding air.'),
            text: q('Bóng bàn có vỏ mỏng dán kín, bên trong chứa sẵn không khí.', 'A table tennis ball has a sealed thin shell holding air.') },
          { svg: figHeat, alt: q('Nước nóng truyền nhiệt làm phân tử khí va mạnh hơn, tăng áp suất.', 'Hot water transfers heat so air molecules hit harder, raising pressure.'),
            text: q('Nóng lên, phân tử khí va mạnh hơn, áp suất tăng đẩy vỏ.', 'Warmed air molecules hit harder, raising pressure to push the shell.') },
          { svg: figRealNum, alt: q('Bóng thi đấu 40 mm, nặng 2,7 g; nước nóng không sôi 5 đến 10 giây bật.', 'Competition ball 40 mm, 2.7 g; pops in 5–10 s in hot water.'),
            text: q('Bóng 40 mm, 2,7 g; nước nóng không sôi 5–10 giây bật.', 'Ball is 40 mm, 2.7 g; hot non-boiling water pops it in 5–10 s.') },
          { svg: figHook, alt: q('Người lớn rót nước nóng, dùng muỗng dài, tránh bếp và lửa.', 'Adults pour hot water with a long spoon, away from flames.'),
            text: q('Người lớn rót nước, dùng muỗng dài; không nấu hay gần lửa.', 'Adults pour water using a long spoon; never boil or near fire.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Nối Sự nở vì nhiệt: chất khí nở vì nhiệt nhiều hơn hẳn chất rắn và chất lỏng.', 'Links to Thermal expansion: gases expand far more than solids or liquids when warmed.') },
          { lesson: 'p8-pressure', note: q('Nối Áp suất: áp suất khí bên trong tăng đủ lớn sẽ tạo lực đẩy chỗ vỏ móp bật ra.', 'Links to Pressure: higher inner air pressure creates the force that pops the dent outward.') }
        ]
      },

      practice: {
        questions: [
          mc('p8mb-p1', 'connect',
            q('Nối Sự nở vì nhiệt: giả sử đổ đầy nước vào một quả bóng rồi hàn kín, quả kia chỉ có không khí; cả hai cùng móp, nhúng nước 70 °C. Quả nào dễ tròn hơn, vì sao?',
              'Link to Thermal expansion: suppose one sealed ball is full of water and another holds only air; both are equally dented and dipped in 70 °C water. Which pops back better, and why?'),
            [
              [q('Quả đầy nước dễ tròn hơn vì nước dẫn nhiệt tốt hơn không khí nên nóng lên đều hơn', 'The water-filled ball, because water passes heat on better than air and warms evenly'),
                q('Nước dẫn nhiệt tốt hơn thật. Nhưng khi đã cùng nóng tới 70 °C thì thứ nào phồng ra nhiều hơn?', 'Water does conduct better. But once both reach 70 °C, which one swells more?')],
              [q('Cả hai quả bật tròn nhanh như nhau vì cùng nhúng trong một tô nước nóng 70 °C', 'Both balls pop round equally fast since both sit in the same 70 °C hot water'),
                q('Cùng tăng một mức nhiệt độ, liệu chất lỏng và chất khí có nở vì nhiệt giống nhau không?', 'Given the same temperature rise, do liquids and gases expand by the same amount?')],
              [q('Quả chỉ chứa không khí dễ tròn hơn vì chất khí nở vì nhiệt nhiều hơn chất lỏng', 'The air-filled ball pops better because gases expand far more than liquids when heated'),
                q('Cùng nóng lên ở 70 °C, chất khí nở nhiều hơn chất lỏng rất nhiều nên đẩy chỗ móp bật ra dễ hơn.', 'At 70 °C, gas expands far more than liquid, pushing the dented shell out much more easily.'), true],
              [q('Không quả nào tròn được vì cả hai đã hàn kín, bên trong không thể nở thêm chút nào', 'Neither ball, because both are sealed, so nothing inside them has any room to expand'),
                q('Hàn kín thì thứ bên trong vẫn nóng lên. Vậy nó sẽ đẩy vào đâu?', 'Sealed or not, what is inside still warms up. So what does it push against?')]
            ],
            q('Quả chỉ chứa không khí dễ tròn lại hơn. Khi cùng tăng nhiệt độ, chất khí nở vì nhiệt nhiều hơn chất lỏng rất nhiều nên tạo lực đẩy lên chỗ móp lớn hơn hẳn.',
              'The air-filled ball pops back much more easily. For the same temperature rise, gases expand far more than liquids, creating a stronger push on the dent.'),
            { svg: figP1, alt: q('Hai quả bóng móp: trái chứa đầy nước, phải chứa không khí, cùng nhúng 70 độ, hỏi quả nào dễ tròn hơn.', 'Two dented balls: left filled with water, right with air, both in 70 °C water, asking which pops better.') }),
          mc('p8mb-p2', 'find-error',
            q('Bạn Thư nói: "Bóng phồng lại là do nước nóng thấm vô trong, bằng chứng là nó nằm dưới nước mà". Bạn Thư nhầm chỗ nào?',
              'Thu says: "The ball swells back because hot water soaks inside—the proof is that it sits under water!" Where is Thu wrong?'),
            [
              [q('Nước không thấm được, chỉ có hơi nước nóng là đủ nhỏ để chui qua vỏ vào trong bóng', 'Water cannot get in, but hot steam is fine enough to slip through the shell and inside'),
                q('Vỏ quả bóng bàn lành có lỗ hở nào cho nước hay hơi nước chui vào bên trong không?', 'Does an intact table tennis ball have holes for liquid water or steam to enter?')],
              [q('Nước có thấm vào nhưng không đáng kể, bóng tròn lại chủ yếu nhờ nước ép từ bên ngoài', 'A little water does soak in, but the ball gets round mostly as water presses from outside'),
                q('Ép từ ngoài vào thì chỗ móp lồi ra hay lõm thêm? Lắc quả bóng lành có nghe tiếng nước không?', 'Would pressing from outside push a dent out or in? Shake a sound ball: can you hear water?')],
              [q('Nước chỉ thấm được vào đúng chỗ bị móp, vì ở đó lớp vỏ đã bị ép cho mỏng đi rồi', 'Water soaks in only at the dent itself, because the shell there has been pressed thinner'),
                q('Sau khi tròn lại, lắc bên tai có nghe nước lọc xọc không? Nếu không thì cái gì đã đi qua vỏ?', 'After it pops, does it slosh when you shake it? If not, what did pass through the shell?')],
              [q('Vỏ kín nên nước không vào được; chỉ có nhiệt truyền làm khí bên trong nở', 'A sealed shell blocks water; only heat enters to expand the air inside'),
                q('Vỏ kín chặn nước lại, chỉ truyền nhiệt vào làm không khí sẵn có bên trong tăng áp suất đẩy vỏ.', 'The sealed shell keeps water out and only transfers heat so the air already inside pushes the shell out.'), true]
            ],
            q('Bạn Thư nhầm vì quả bóng bàn lành có vỏ kín, nước nóng không thấm vào trong được. Chỉ có nhiệt truyền qua lớp vỏ mỏng làm không khí sẵn có bên trong nóng lên và đẩy vỏ ra.',
              'Thu is wrong because an intact ball is sealed, so hot water cannot soak inside. Only heat crosses the thin shell to warm the air already inside and push the dent out.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Thư nói nước nóng thấm vô trong làm bóng phồng, hỏi bạn Thư nhầm chỗ nào.', 'Frame quoting Thu saying hot water soaked inside to swell the ball, asking where Thu is wrong.') }),
          mc('p8mb-p3', 'what-if',
            q('Giả sử quả bóng vừa bật tròn lại, đang còn nóng, đem bỏ ngay vào tô nước đá lạnh. Chỗ móp cũ có thể ra sao, vì sao?',
              'Suppose a ball that just popped round is still hot and dropped straight into ice water. What could happen to the old dent, and why?'),
            [
              [q('Quả bóng phồng căng hơn vì gặp lạnh lớp vỏ co lại, ép không khí bên trong', 'The ball gets tighter, since the cold shell shrinks and squeezes the air inside'),
                q('Vỏ co lại chỉ chút xíu thôi. Còn không khí bên trong lạnh đi thì đẩy mạnh hơn hay yếu hơn?', 'The shell shrinks only a hair. As the air inside cools, does it push harder or weaker?')],
              [q('Chỗ móp cũ dễ bị lõm lại vì không khí bên trong lạnh đi, áp suất giảm so với bên ngoài', 'The old dent may cave back in as inner air cools and its pressure drops below outside'),
                q('Không khí bên trong lạnh đi làm phân tử chuyển động chậm hơn, áp suất giảm khiến không khí bên ngoài ép lõm chỗ vỏ yếu.', 'Cooling air slows molecules and lowers inner pressure, so outside air can press the weakened spot back in.'), true],
              [q('Chỗ móp cũ vẫn tròn như vậy vì nhựa gặp lạnh thì cứng lại ngay, giữ nguyên dáng', 'The old dent stays round, because cold plastic goes stiff at once and holds its shape'),
                q('Nhựa có cứng lại chút. Nhưng chỗ từng bị gập có chắc như chỗ khác không, khi khí bên trong lạnh đi?', 'Plastic does stiffen a bit. But is the once-folded spot as strong as the rest when the air cools?')],
              [q('Quả bóng nứt ra vì đang nóng mà gặp lạnh đột ngột, giống như li thuỷ tinh dày', 'The ball cracks because it is hot and suddenly chilled, just like a thick glass cup'),
                q('Nhựa mỏng và dẻo, đâu giòn như thuỷ tinh. Thử nghĩ xem không khí bên trong thay đổi ra sao?', 'Thin plastic bends; it is not brittle like glass. What happens to the air inside?')]
            ],
            q('Khi bỏ bóng còn nóng vào nước đá, không khí bên trong nguội nhanh làm áp suất giảm xuống thấp hơn bên ngoài. Không khí bên ngoài ép vào chỗ vỏ từng bị gập yếu nên chỗ móp dễ lõm lại.',
              'Dropping a hot ball into ice water cools the inner air rapidly, dropping its pressure below outside air. Outside pressure then presses on the weakened crease, so the dent may cave back in.'),
            { svg: figP3, alt: q('Tô nước đá có quả bóng bàn còn nóng vừa thả vào, hỏi chỗ móp cũ sẽ ra sao.', 'Bowl of ice water with a still-hot table tennis ball dropped in, asking what happens to the old dent.') }),
          {
            id: 'p8mb-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử bóng tròn chứa 32 cm³ khí, bị móp còn 28 cm³. Cứ nóng thêm 10 °C, khí nở thêm 1 cm³. Khí đang 28 °C; cần nóng tới mấy °C để tròn lại?',
              'Suppose a round ball holds 32 cm³ of air and a dented one holds 28 cm³. Each 10 °C rise expands that air by 1 cm³. Starting at 28 °C, what °C fills the dent?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 28 cm³ lên 32 cm³, mỗi 10 độ tăng 1 cm³, lúc đầu 28 độ C, hỏi cần nóng tới mấy độ C.', 'Box showing 28 cm³ to 32 cm³, +1 cm³ per 10 °C, starting at 28 °C, asking what °C is needed.') },
            answer: 68, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 40, feedback: q('40 °C mới là phần nhiệt độ cần tăng thêm; cộng với 28 °C lúc đầu thì thành bao nhiêu?', '40 °C is only the temperature increase—what do you get after adding the starting 28 °C?') },
              { value: 32, feedback: q('Con lấy 28 °C cộng thẳng 4 cm³ rồi: mỗi 1 cm³ cần tăng tới 10 °C thì 4 cm³ cần tăng bao nhiêu độ?', 'You added 4 cm³ straight to 28 °C—if each 1 cm³ needs 10 °C, how many degrees do 4 cm³ need?') },
              { value: 348, feedback: q('Không phải cả 32 cm³ đều bị thiếu: chỉ cần nở thêm phần chênh giữa 32 cm³ và 28 cm³ là mấy cm³?', 'You do not need to expand all 32 cm³—how many cm³ is just the difference between 32 cm³ and 28 cm³?') }
            ],
            wrongFeedback: q('Tính ba bước: cần nở thêm mấy cm³, cần tăng thêm mấy °C, rồi cộng với 28 °C lúc đầu ra bao nhiêu?', 'Try three steps: how many cm³ to gain, how many °C to add, then add to the starting 28 °C?'),
            hint: q('Lấy 32 trừ 28 ra số cm³ thiếu, nhân 10 ra số độ tăng thêm, rồi cộng 28 °C ban đầu là bao nhiêu?', 'Subtract 28 from 32, multiply by 10 for degrees to add, then add to 28 °C—what do you get?'),
            explain: q('Phần thể tích cần nở thêm: 32 − 28 = 4 cm³. Nhiệt độ cần tăng thêm: 4 × 10 = 40 °C. Nhiệt độ cần đạt: 28 + 40 = 68 °C.',
              'Volume to gain: 32 − 28 = 4 cm³. Temperature rise needed: 4 × 10 = 40 °C. Target temperature: 28 + 40 = 68 °C.')
          },
          {
            id: 'p8mb-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm chỗ móp trên quả bóng bàn bật tròn trở lại.',
              'Put the 5 stages that pop a dented table tennis ball round again in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Bóng móp được dìm vào nước nóng', 'The dented ball is submerged in hot water') },
              { text: q('Nhiệt truyền qua lớp vỏ mỏng', 'Heat transfers through the thin shell') },
              { text: q('Các phân tử không khí bên trong chuyển động nhanh hơn', 'Air molecules inside move faster') },
              { text: q('Áp suất trong bóng tăng dần', 'Pressure inside the ball rises steadily') },
              { text: q('Chỗ móp bị đẩy bật ra ngoài', 'The dented spot is pushed back out') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Dìm bóng vào nước nóng -> nhiệt truyền qua vỏ -> phân tử khí chuyển động nhanh hơn -> áp suất tăng dần -> chỗ móp bật ra ngoài.',
              'Submerge in hot water -> heat crosses the shell -> air molecules move faster -> inner pressure rises -> dent pops out.')
          },
          mc('p8mb-p6', 'real-world',
            q('Bảng bốn tô nước giả sử: thầy cần nước từ 65 tới 85 °C để vỏ không biến dạng và sâu ít nhất 5 cm để bóng ngập hết. Chọn tô nào?',
              'Table of four supposed bowls: the teacher needs water from 65 to 85 °C so the shell will not warp, and depth at least 5 cm to submerge the ball. Which bowl?'),
            [
              [q('Tô A, vì mực nước sâu 9 cm là sâu nhất trong cả bốn tô', 'Bowl A, since 9 cm is the deepest water of all four bowls'),
                q('Tô A đủ sâu 9 cm nhưng nhiệt độ 98 °C có nằm trong khoảng 65 tới 85 °C không?', 'Bowl A is deep enough at 9 cm, yet is 98 °C within 65 to 85 °C?')],
              [q('Tô B, vì nước 75 °C nằm ngay giữa khoảng nhiệt độ thầy cần', 'Bowl B, since 75 °C sits right inside the teacher’s heat range'),
                q('Tô B đạt nhiệt độ 75 °C nhưng mực nước chỉ sâu 2 cm có đạt ít nhất 5 cm không?', 'Bowl B fits 75 °C, yet does 2 cm depth meet the 5 cm minimum?')],
              [q('Tô C, vì nước 78 °C và sâu 7 cm, đạt đồng thời cả hai mức', 'Bowl C, with 78 °C water and 7 cm depth, meeting both limits'),
                q('Tô C đạt cả hai điều kiện: 78 °C nằm trong 65–85 °C và sâu 7 cm (≥ 5 cm).', 'Bowl C meets both rules: 78 °C is in 65–85 °C and 7 cm is at least 5 cm.'), true],
              [q('Tô D, vì sâu đúng 5 cm và nước 45 °C rất an toàn cho tay', 'Bowl D, with 5 cm depth and 45 °C water that feels very mild'),
                q('So 45 °C với khoảng 65 tới 85 °C xem tô D có đủ nóng để sửa bóng không?', 'Compare 45 °C with 65 to 85 °C—is Bowl D hot enough to fix the ball?')]
            ],
            q('Chỉ tô C đạt cả hai điều kiện: nhiệt độ 78 °C (trong khoảng 65–85 °C) và sâu 7 cm (≥ 5 cm). Tô A quá nóng (98 °C), tô B quá cạn (2 cm), tô D quá nguội (45 °C).',
              'Only Bowl C satisfies both limits: 78 °C (within 65–85 °C) and 7 cm deep (≥ 5 cm). Bowl A is too hot (98 °C), B too shallow (2 cm), and D too cool (45 °C).'),
            { svg: figP6, alt: q('Bảng bốn tô nước giả sử: A 98 độ sâu 9 cm; B 75 và 2; C 78 và 7; D 45 và 5.', 'Table of four supposed bowls: A 98 °C and 9 cm; B 75 and 2; C 78 and 7; D 45 and 5.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai quả bóng cùng tô nước, cách thử xem nước nóng hơn có bật nhanh hơn không và lời em nhỏ đòi bỏ bóng vào lò vi sóng.',
          'Three supposed cases on two balls in one bowl, testing whether hotter water pops dents faster, and a sibling wanting to microwave a ball.'
        ),
        questions: [
          mc('p8mb-a1', 'real-world',
            q('Giả sử hai quả móp như nhau, cùng tô nước nóng 20 giây: quả trái tròn, quả phải không sủi bọt, chỉ nhích chút; quả phải nổi, nửa móp trên nước. Nghi gì, kiểm sao?',
              'Suppose two identical dented balls spend 20 s in one hot bowl: the left pops round, the right barely moves with no bubbles; the right floated with its dent above water. Suspect and test?'),
            [
              [q('Nghi bóng nổi nóng ít hơn; người lớn dùng muỗng dìm ngập cùng số giây ở cùng nhiệt độ', 'Suspect floating kept it cooler; an adult holds it under for the same time and heat'),
                q('Dìm ngập quả phải bằng muỗng trong cùng thời gian và nhiệt độ sẽ kiểm chứng trực tiếp giả thuyết do bóng nổi.', 'Holding the right ball under with a spoon at the same time and heat directly tests whether floating caused it.'), true],
              [q('Nghi quả phải bị nứt rất nhỏ; đem dìm vào nước nguội rồi bóp nhẹ xem có bọt khí chui ra không', 'Suspect a hairline crack; sink the ball in cool water and squeeze gently to look for bubbles'),
                q('Cách kiểm hay đó. Nhưng đề đã nói không thấy bọt khí; còn điều gì khác nhau lúc hai quả nằm trong tô?', 'A good check. But no bubbles were seen; what else differed as the two balls sat in the bowl?')],
              [q('Nghi quả phải là loại vỏ dày hơn; cân hai quả rồi so xem quả nào nặng hơn, sau đó nhúng thử lại', 'Suspect a thicker shell; weigh both balls, compare which is heavier, and then dip them again'),
                q('Cân là phép đo tốt. Nhưng nhìn lại cảnh trong tô: hai quả nằm giống nhau không?', 'Weighing is a fine measurement. But look at the bowl again: do both balls sit the same way?')],
              [q('Nghi tô nước đã nguội bớt lúc nhúng quả phải; người lớn đo lại nhiệt độ rồi thay nước nóng mới', 'Suspect the water had cooled for the right ball; an adult measures it and changes the hot water'),
                q('Hai quả nhúng cùng lúc trong một tô thì nước có khác nhau nhiều không? Còn cách chúng nằm thì sao?', 'Both were dipped together in one bowl, so was the water so different? And how did each ball sit?')]
            ],
            q('Không có bọt khí chứng tỏ bóng không nứt; do quả phải nổi nên phần móp và khí bên trong nóng ít hơn. Người lớn dùng muỗng dìm ngập quả phải trong cùng 20 giây ở nước cùng nhiệt độ để kiểm chứng.',
              'No bubbles rules out a crack; floating kept the dent and inner air cooler. An adult can hold it submerged with a spoon for 20 s at the same water temperature to verify.'),
            { svg: figA1, alt: q('Hai quả bóng trong tô nước nóng: trái ngập và tròn lại, phải nổi nửa trên mặt nước còn móp, hỏi nghi gì và kiểm sao.', 'Two balls in hot water: left submerged and round, right floating half out and still dented, asking what to suspect and test.') }),
          mc('p8mb-a2', 'real-world',
            q('Giả sử một nhóm muốn biết nước nóng hơn có làm chỗ móp bật ra nhanh hơn không; người lớn rót nước. Bày thử sao cho công bằng?',
              'Suppose a group tests whether hotter water pops a dent faster, with an adult pouring water. How should they set up a fair test?'),
            [
              [q('Dùng quả móp nhẹ cho tô nước nóng và quả móp sâu cho tô nước ấm rồi bấm giờ so sánh', 'Use a lightly dented ball in hot water and a deeply dented ball in warm water, then time them'),
                q('Đổi cả độ móp lẫn nhiệt độ nước thì làm sao biết nhanh hơn là do nước nóng hay do móp nhẹ?', 'Changing both dent depth and temperature hides which one caused the faster pop.')],
              [q('Thử mỗi mức nhiệt độ đúng 1 quả, một quả để nổi và một quả dìm ngập cho đỡ mất công', 'Test just 1 ball per temperature, letting one float while holding the other under'),
                q('Một quả nổi, một quả ngập đã đổi thêm điều kiện truyền nhiệt rồi — cần giữ giống nhau những gì?', 'One floating and one submerged changes heat transfer—which factors must stay identical?')],
              [q('Đổ thật đầy tô nước nóng và chỉ đổ ít nước ở tô nước ấm rồi chờ tới khi cả hai nguội hẳn', 'Fill the hot bowl full and put very little water in the warm bowl, then wait until both cool'),
                q('Khác lượng nước sẽ làm tốc độ nguội khác nhau — cần giữ cố định những yếu tố nào?', 'Different water amounts cool at different rates—what should be held fixed for a fair test?')],
              [q('Cùng loại bóng, độ móp, lượng nước, đều dìm ngập; chỉ đổi nhiệt độ, thử vài quả mỗi mức', 'Same ball, dent, water, all submerged; vary only temperature, timing several balls'),
                q('Giữ cố định loại bóng, vết móp, lượng nước, cách dìm và lặp lại vài quả mỗi mức mới tách riêng được ảnh hưởng của nhiệt độ.', 'Holding ball type, dent, water amount, and submersion fixed across several balls per level isolates temperature fairly.'), true]
            ],
            q('Để thử công bằng, cần giữ giống nhau loại bóng, độ móp, lượng nước và cùng dìm ngập; chỉ thay đổi nhiệt độ nước (do người lớn rót), bấm giờ và thử vài quả ở mỗi mức nhiệt độ.',
              'For a fair test, keep ball type, dent size, water volume, and full submersion fixed; vary only water temperature (poured by an adult), time each, and repeat with several balls per level.'),
            { svg: figA2, alt: q('Hai khung trung tính nước ấm và nước nóng, hỏi cách bày thử công bằng để so tốc độ bật móp.', 'Two neutral frames for warm water and hot water, asking how to set up a fair test of popping speed.') }),
          {
            id: 'p8mb-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Vậy bỏ quả bóng móp vô lò vi sóng quay cho lẹ!". Con trả lời em thế nào?',
              'A younger sibling says: "Then let’s put the dented ball in the microwave to fix it fast!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi bỏ bóng móp vào lò vi sóng cho lẹ, hỏi con trả lời sao.', 'Neutral frame quoting a sibling wanting to microwave the dented ball for speed, asking how you reply.') },
            points: [
              q('Ngăn ngay: không bỏ quả bóng bàn vào lò vi sóng.', 'Stop immediately: do not put a table tennis ball in a microwave.'),
              q('Giải thích ngắn: vỏ bóng mỏng dễ nóng quá mức, méo hỏng hoặc bén lửa cháy nguy hiểm.', 'Explain briefly: the thin shell overheats, warps, or catches fire dangerously.'),
              q('Đề xuất cách đúng: nhờ người lớn rót tô nước nóng chưa sôi rồi dùng muỗng dìm bóng.', 'Suggest the safe way: ask an adult to pour hot non-boiling water and dip it with a spoon.')
            ],
            model: q(
              'Đừng bỏ vô lò vi sóng em ơi, nguy hiểm lắm! Vỏ bóng bàn rất mỏng và dễ cháy, quay trong lò dễ nóng quá mức làm méo hỏng hoặc bốc lửa. Muốn sửa thì mình nhờ ba mẹ rót tô nước nóng chưa sôi rồi lấy muỗng dài dìm xuống vài giây là tròn lại ngay.',
              'Don’t put it in the microwave—that’s dangerous! The thin shell catches fire easily and can overheat, warp, or ignite inside. Instead, let’s ask our parents to pour hot non-boiling water in a bowl and hold the ball under with a long spoon for a few seconds.'
            ),
            explain: q('Câu trả lời tốt ngăn ngay việc bỏ bóng vào lò vi sóng, nêu rõ nguy cơ quá nhiệt gây hỏng hoặc cháy vỏ bóng, và đề xuất nhờ người lớn dùng nước nóng chưa sôi với muỗng dài.',
              'A strong reply stops the microwave idea right away, explains the overheating and fire hazard of the thin shell, and suggests asking an adult to use hot non-boiling water with a long spoon.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (KHÔNG dùng nước nóng): lấy một chai nhựa rỗng, úp miệng một bong bóng xẹp vào miệng chai, để chai trong nhà 5 phút rồi đem phơi chỗ nắng 10 phút; ghi bong bóng đứng lên hay nằm xuống; đem vào chỗ mát 10 phút, ghi lại; làm 2 lần; viết 2 câu nói vì sao.',
          'At-home task (NO hot water): stretch a deflated balloon over the mouth of an empty plastic bottle, leave it indoors for 5 min, then place it in sunlight for 10 min; log whether the balloon stands up or droops; move it to shade for 10 min and log again; repeat 2 times; write 2 sentences explaining why.'
        )
      },

      review: {
        cards: [
          { id: 'p8mb-r1', front: q('Bên trong quả bóng bàn lành có gì và các phân tử đó làm gì?', 'What is inside an intact table tennis ball and what do its molecules do?'),
            back: q('Bên trong vỏ dán kín có chứa không khí; các phân tử không khí chuyển động không ngừng, va vào mặt trong vỏ tạo ra áp suất.', 'The sealed shell holds air; its molecules move constantly and collide with the inner wall, creating pressure.') },
          { id: 'p8mb-r2', front: q('Vì sao nhúng bóng bàn móp vào nước nóng lại làm chỗ móp bật tròn trở lại?', 'Why does dipping a dented table tennis ball in hot water pop it round again?'),
            back: q('Nước nóng truyền nhiệt qua vỏ làm không khí bên trong nóng lên, phân tử va mạnh hơn nên áp suất tăng và đẩy chỗ móp bật ra.', 'Hot water transfers heat through the shell so inner air warms, molecules hit harder, and rising pressure pushes the dent out.') },
          { id: 'p8mb-r3', front: q('Vì sao quả bóng có vết nứt nhỏ lại không tròn lại được khi nhúng nước nóng?', 'Why does a ball with a tiny crack fail to pop round in hot water?'),
            back: q('Không khí nóng lên và nở ra thoát qua vết nứt thành bọt khí nên áp suất bên trong không tăng đủ lớn để đẩy vỏ.', 'Warmed expanding air escapes through the crack as bubbles, so inner pressure cannot rise enough to push the shell out.') },
          { id: 'p8mb-r4', front: q('Bóng bàn thi đấu có số đo thật ra sao và ngâm nước nóng không sôi khoảng bao lâu?', 'What are the measured competition ball figures and typical hot-water time?'),
            back: q('Đường kính 40 mm, khối lượng 2,7 g; ngâm trong nước nóng không sôi khoảng 5 đến 10 giây thì chỗ móp bật ra.', 'Diameter 40 mm and mass 2.7 g; submerging in hot non-boiling water pops the dent in about 5 to 10 s.') },
          { id: 'p8mb-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi sửa bóng bàn móp bằng nước nóng?', 'What safety rules apply when fixing a dented ball with hot water?'),
            back: q('Người lớn rót nước nóng chưa sôi và dùng muỗng dài thả, vớt bóng; không nấu trên bếp, không bỏ lò vi sóng, không để gần lửa.', 'Adults pour hot non-boiling water and use a long spoon; never boil on a stove, microwave, or bring the ball near fire.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
