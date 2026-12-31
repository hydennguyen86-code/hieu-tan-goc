/* Lesson: c8-egg-ring — Trứng luộc có viền xanh: màu lạ ấy ở đâu ra? /
 * The green ring in a boiled egg: where does that colour come from?
 * Bài mở rộng phần Phản ứng hoá học và Tốc độ phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-gt-why: c8gt-c1 c8gt-p1 c8gt-p2 c8gt-p3 c8gt-a1
 * - c8-gt-act: c8gt-c2 c8gt-p4 c8gt-p5 c8gt-p6 c8gt-a2 c8gt-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tinkler & Soar 1920, Biochemical Journal, https://pmc.ncbi.nlm.nih.gov/articles/PMC1258902/ [trích]:
 *   lớp xanh đen là iron sulfide; đun riêng lòng đỏ 90 phút không xanh; lòng trắng đun ~3,5 phút đã có khí hydrogen sulfide;
 *   lòng đỏ chứa ~0,0085% sắt (nhiều gấp 85 lần lòng trắng); luộc 15 phút làm nguội nhanh gần như không xanh, để nguội dần hơi xanh;
 *   luộc 30 phút đậm hơn nhiều (nguội nhanh hay chậm gần như nhau); ngâm nước lạnh không xoá được màu đã có; trứng 6 tuần xanh hơn một ít.
 * - Baker và cộng sự 1967, Poultry Science, https://doi.org/10.3382/ps.0460664 [trích]:
 *   màu do iron sulfide ở ranh giới lòng đỏ và lòng trắng; đun riêng từng phần không có màu.
 * - Germs 1973, https://doi.org/10.1002/jsfa.2740240103 [trích]:
 *   khí sinh ra nhiều hơn khi nóng hơn và khi môi trường kiềm hơn.
 * - Scholtyssek & Marks 1990, https://doi.org/10.1016/s0003-9098(25)01565-6 [trích]:
 *   thử 1080 quả; trứng để lâu và luộc lâu thì lòng đỏ đổi màu nhiều hơn.
 * - Sùng Kể, https://www.youtube.com/watch?v=VMMG4u3aJp8 [xem]:
 *   luộc lâu, lưu huỳnh trong lòng trắng gặp sắt trong lòng đỏ thành iron sulfide xanh xám; trứng cũ dễ có viền hơn.
 * - The Flavor Breakdown, https://www.youtube.com/watch?v=AnBBgcom21w [xem]:
 *   cùng lời giải thích ngắn gọn; làm nguội nhanh và lửa nhẹ thì ít viền.
 * - Tỉ lệ 7 : 4 là tỉ lệ khối lượng sắt và lưu huỳnh trong iron sulfide (FeS: 56 : 32 = 7 : 4).
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', YOLK = '#facc15', RING = '#4d7c0f', BROWN = '#92400e', GAS = '#86efac';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|tuần|mg|%|quả|lần|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mins?|minutes?|hours?|weeks?|mg|%|eggs?|times|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  /* Longitudinal half boiled egg */
  function eggHalf(cx, cy, opts) {
    opts = opts || {};
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="42" ry="56" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.4"/>';
    if (!opts.whiteOnly) {
      if (opts.ring) {
        s += dot(cx, cy + 8, 25, RING);
      }
      s += dot(cx, cy + 8, 21, YOLK, '#ca8a04', 1.2);
      if (opts.iron) {
        s += dot(cx - 8, cy + 4, 2.8, BROWN) + dot(cx + 8, cy + 12, 2.8, BROWN) + dot(cx, cy + 18, 2.8, BROWN);
      }
    }
    if (opts.gas) {
      s += dot(cx - 28, cy - 18, 3.2, GAS) + dot(cx + 28, cy - 14, 3.2, GAS) + dot(cx, cy - 34, 3.2, GAS);
    }
    return s;
  }

  function iceBowl(cx, cy) {
    return rect(cx - 52, cy - 14, 104, 48, '#dbeafe', BLUE, 2, 10) +
      rect(cx - 34, cy - 4, 16, 14, '#ffffff', BLUE, 1.2, 2) +
      rect(cx + 18, cy - 4, 16, 14, '#ffffff', BLUE, 1.2, 2);
  }

  function hotPot(cx, cy) {
    return rect(cx - 52, cy - 14, 104, 48, '#fee2e2', RED, 2, 6) +
      path('M' + (cx - 18) + ',' + (cy - 20) + ' Q' + (cx - 24) + ',' + (cy - 34) + ' ' + (cx - 16) + ',' + (cy - 44), RED, 2) +
      path('M' + (cx + 18) + ',' + (cy - 20) + ' Q' + (cx + 12) + ',' + (cy - 34) + ' ' + (cx + 20) + ',' + (cy - 44), RED, 2);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    eggHalf(104, 80, {}) +
    eggHalf(296, 80, { ring: true }) +
    lab(104, 168, 'vàng ươm', 'bright yellow', BROWN, 22) +
    lab(296, 168, 'có viền xanh', 'green-grey ring', RING, 22) +
    same(200, 214, '?', RED, 26),
    236
  );

  var figGas = card(
    eggHalf(200, 76, { gas: true }) +
    go(176, 62, 186, 74, GREEN, 2.4) +
    go(224, 62, 214, 74, GREEN, 2.4) +
    lab(200, 168, 'lòng trắng nhả khí lưu huỳnh', 'white releases sulfur gas', GREEN, 22),
    214
  );

  var figIron = card(
    eggHalf(200, 76, { iron: true }) +
    lab(200, 168, 'lòng đỏ có sẵn sắt', 'yolk contains iron', BROWN, 22),
    214
  );

  var figRing = card(
    eggHalf(200, 76, { ring: true, gas: true, iron: true }) +
    lab(200, 168, 'gặp nhau tạo iron sulfide', 'react to form iron sulfide', RING, 22),
    214
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật từ năm 1920', 'Real data since 1920', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 84, 'Trắng ~3,5 phút: có khí', 'White: gas in ~3.5 min', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', BROWN, 1.8, 10) +
    lab(200, 154, 'Lòng đỏ: 0,0085% sắt (×85)', 'Yolk: 0.0085% iron (×85)', BROWN, 22),
    208
  );

  var figSummary = card(
    eggHalf(200, 68, { ring: true, gas: true, iron: true }) +
    path('M200,140 V244', '#cbd5e1', 2) +
    lab(100, 168, 'khí lưu huỳnh', 'sulfur gas', GREEN, 22) +
    lab(300, 168, 'sắt lòng đỏ', 'yolk iron', BROWN, 22) +
    lab(100, 220, 'viền xanh đen', 'iron sulfide', RING, 22) +
    lab(300, 220, 'lớp rất mỏng', 'very thin film', BLUE, 22),
    260
  );

  var figC1 = card(
    iceBowl(104, 96) + eggHalf(104, 72, {}) +
    hotPot(296, 96) + eggHalf(296, 72, { ring: true }) +
    lab(104, 170, 'nước đá', 'ice water', BLUE, 22) +
    lab(296, 170, 'nguội dần', 'slow cool', RED, 22) +
    lab(200, 230, 'cùng 15 phút: sao khác?', 'both 15 min: why differ?', RED, 22),
    268
  );

  var figC2 = card(
    eggHalf(130, 74, {}) + eggHalf(270, 74, {}) +
    lab(200, 168, '60 quả chín, vàng đẹp?', '60 cooked, bright yellow?', RED, 22),
    214
  );

  var figP1 = card(
    rect(24, 34, 152, 92, '#f8fafc', LINE, 1.8, 8) +
    dot(74, 80, 14, SLATE, INK, 1.4) + dot(126, 80, 14, YOLK, BROWN, 1.4) +
    go(182, 80, 222, 80, BLUE, 3.2) +
    eggHalf(300, 80, { ring: true }) +
    lab(100, 156, 'nung sắt + S', 'heat Fe + S', INK, 22) +
    lab(300, 156, 'viền trứng', 'egg ring', RING, 22) +
    lab(200, 216, 'điểm giống cốt lõi là gì?', 'what is the core match?', RED, 22),
    254
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Trứng luộc có viền xanh,', 'Boiled egg has a green ring,', INK, 22) +
    lab(200, 108, 'bị mốc rồi — bỏ hết đi?', 'it is mouldy — toss all?', INK, 22) +
    lab(200, 190, 'Hân nhầm ở đâu?', 'Where is Han wrong?', RED, 22),
    232
  );

  var figP3 = card(
    hotPot(200, 94) +
    dot(200, 84, 24, YOLK, BROWN, 1.8) +
    lab(200, 168, 'đun riêng lòng đỏ 90 phút', 'boil yolk alone 90 min', BROWN, 22) +
    lab(200, 226, 'có viền xanh không?', 'does a green ring form?', RED, 22),
    262
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '350 quả · 2 mg sắt · 2%', '350 eggs · 2 mg Fe · 2%', BLUE, 22) +
    lab(200, 108, 'tỉ lệ 7 mg sắt : 4 mg S', 'ratio 7 mg Fe : 4 mg S', BROWN, 22) +
    lab(200, 192, 'bao nhiêu mg iron sulfide?', 'how many mg iron sulfide?', RED, 22),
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
      ['A', '4', '0'],
      ['B', '10', '9'],
      ['C', '10', '1'],
      ['D', '8', '5']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Chín hẳn', 'Cooked', SLATE, 22) +
      lab(318, 28, 'Có viền', 'Ringed', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-cooked="' + r[1] + '" data-ring="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≥ 9 chín và ≤ 2 viền: ?', '≥ 9 cooked & ≤ 2 ring: ?', RED, 22), 366);
  })();

  var figA1 = card(
    eggHalf(104, 76, { ring: true }) +
    eggHalf(296, 76, {}) +
    lab(104, 166, 'rổ cũ (đậm)', 'old (darker)', RING, 22) +
    lab(296, 166, 'rổ mới mua', 'fresh basket', BROWN, 22) +
    lab(200, 224, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    260
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    dot(102, 78, 22, '#e2e8f0', LINE, 1.6) +
    dot(298, 78, 22, '#e2e8f0', LINE, 1.6) +
    lab(102, 162, 'mẻ A', 'batch A', INK, 22) +
    lab(298, 162, 'mẻ B', 'batch B', INK, 22) +
    lab(200, 220, 'thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Trứng lỡ có viền rồi,', 'Egg already has a ring,', INK, 22) +
    lab(200, 106, 'ngâm nước lạnh có hết?', 'will cold water erase it?', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you answer?', '#334155', 22),
    226
  );

  var altGas = q('Trứng bổ đôi có chấm xanh nhạt biểu diễn khí chứa lưu huỳnh đi từ lòng trắng vào mặt lòng đỏ.', 'Halved egg with light-green dots showing sulfur gas moving from egg white toward the yolk surface.');
  var altIron = q('Trứng bổ đôi có các chấm nâu biểu diễn sắt nằm trong lòng đỏ vàng.', 'Halved egg with brown dots representing iron inside the yellow yolk.');
  var altRing = q('Trứng bổ đôi có viền mỏng màu xanh xám nằm đúng ranh giới giữa lòng đỏ và lòng trắng.', 'Halved egg with a thin green-grey ring right at the boundary between yolk and white.');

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
    id: 'c8-egg-ring',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng hoá học: cùng rổ trứng, vì sao quả luộc xong có viền xanh xám quanh lòng đỏ?',
      'Extension on chemical reactions: from the same basket, why does a boiled egg get a green-grey ring around the yolk?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('chất mới', 'new substance'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('nhiệt độ', 'temperature'),
      q('bảo toàn khối lượng', 'conservation of mass'),
      q('môi trường kiềm', 'alkaline medium')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sùng Kể', verified: '2026-12-31', title: q('Chuyện quả trứng: vì sao lòng đỏ có viền xanh?', 'All about eggs, including the green ring (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=VMMG4u3aJp8' },
      { kind: 'video', lang: 'en', source: 'The Flavor Breakdown', verified: '2026-12-31', title: q('Vì sao trứng luộc có viền xanh? (tiếng Anh)', 'Why do hard-boiled eggs get a green ring?'), url: 'https://www.youtube.com/watch?v=AnBBgcom21w' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bữa sáng có hai quả trứng luộc lấy từ cùng một rổ. Bổ đôi ra, một quả lòng đỏ vàng ươm, quả kia có vành xanh xám ôm sát quanh lòng đỏ. Chẳng ai bỏ phẩm màu nào vào nồi.',
          'Breakfast has two boiled eggs from the same basket. Sliced open, one yolk is bright yellow while the other has a thin green-grey ring hugging its edge. Nobody added any dye.'
        ),
        prompt: q(
          'Màu xanh xám lạ ấy ở đâu ra mà chỉ ôm đúng quanh lòng đỏ?',
          'Where does that strange green-grey colour come from, and why only around the yolk?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai nửa trứng luộc bổ dọc: trái lòng đỏ vàng ươm, phải có vành mỏng màu xanh xám quanh lòng đỏ, kèm dấu hỏi.', 'Two halved boiled eggs: left bright yellow yolk, right thin green-grey ring around the yolk, with a question mark.')
        },
        options: [
          { text: q('Con gà ăn nhiều cỏ xanh nên lòng đỏ tự có sẵn vành xanh từ lúc còn sống', 'The hen ate lots of green grass so the yolk already had a green ring when raw') },
          { text: q('Lưu huỳnh từ lòng trắng gặp sắt ở mặt lòng đỏ khi đun lâu, tạo chất mới', 'Sulfur from the egg white met iron at the yolk edge during long boiling, making a new substance') },
          { text: q('Kim loại từ nồi nhôm tan vào nước sôi rồi thấm xuyên qua vỏ vào giữa trứng', 'Metal from the pot dissolved in boiling water and soaked through the shell into the yolk') }
        ],
        answer: 1,
        reveal: q(
          'Khi trứng nóng lâu, chất chứa lưu huỳnh trong lòng trắng nhả khí thấm tới mặt lòng đỏ, gặp sắt có sẵn trong lòng đỏ tạo ra chất mới màu xanh đen tên là iron sulfide.',
          'During long heating, sulfur compounds in egg white release gas that reaches the yolk surface and reacts with yolk iron to form a thin dark-green layer of iron sulfide.'
        )
      },

      explore: {
        intro: q(
          'Trứng mẫu giả sử: mua một tuần, luộc 15 phút, vớt ra để nguội dần trên đĩa, viền hơi xanh; các ca ở trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline egg: one week old, boiled 15 min, cooled on a plate, faint green ring; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'c8-egg-ring/lab',
        tasks: [
          { id: 'c8gt-t1', auto: true, text: q('Mở Viền đậm hơn hay nhạt hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the ring darker or paler? Get 4 cases right on the first guess.') },
          { id: 'c8gt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8gt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu rổ hay đổi vỏ nâu không đổi viền xanh, còn đổi số phút hay độ nóng nước lại đổi?', 'Answer for yourself, then tick: why do basket colour or brown shells change nothing while boiling time or heat level does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phản ứng gì xảy ra ở ranh giới lòng đỏ?', 'What reaction happens at the yolk boundary?'),
            items: [
              { svg: figGas, alt: altGas,
                text: q('Lòng trắng chứa lưu huỳnh; bị nóng lâu sẽ nhả khí hydrogen sulfide mùi trứng đặc trưng.', 'Egg white contains sulfur; prolonged heating releases hydrogen sulfide gas with a distinct eggy smell.') },
              { svg: figIron, alt: altIron,
                text: q('Lòng đỏ có sẵn sắt, còn trong lòng trắng gần như không có sắt.', 'The yolk contains iron, whereas egg white contains almost none.') },
              { svg: figRing, alt: altRing,
                text: q('Hai **chất phản ứng** gặp nhau ở ranh giới, tạo **chất sản phẩm** mới iron sulfide màu xanh đen.', 'Both **reactants** meet at the boundary in a **chemical reaction**, forming the **new substance** iron sulfide.') },
              { svg: figRing, alt: altRing,
                text: q('**Nhiệt độ** cao và đun lâu làm tăng **tốc độ phản ứng**; lớp tạo ra rất mỏng, trứng tốt vẫn ăn được.', 'High **temperature** and long boiling raise **reaction rate**; the film is thin, so good eggs stay edible.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Viền xanh do nồi hay nước thôi ra? Không: kể cả luộc trong nồi thuỷ tinh sạch, trứng luộc quá lâu vẫn có viền xanh.', 'Does the pot or tap water stain the yolk? No: even in a clean glass pot, overboiled eggs still form the green ring.') },
          {
            type: 'check',
            question: mc('c8gt-c1', 'explain',
              q('Giả sử hai quả trứng giống nhau luộc chung 15 phút: quả một thả ngay vào nước đá, quả hai để trong nồi nóng nguội dần. Chỉ quả hai có viền. Vì sao?',
                'Suppose two identical eggs boil together for 15 minutes: egg one goes straight into ice water, egg two cools slowly in the hot pot. Only egg two gets a ring. Why?'),
              [
                [q('Nước đá thấm xuyên qua vỏ trứng rồi rửa trôi sạch toàn bộ sắt trong lòng đỏ quả một', 'Ice water soaks through the shell and washes iron from the yolk'),
                  q('Vỏ trứng có để nước đá rửa trôi sắt nằm tận giữa lòng đỏ được không?', 'Can ice water soak through the shell and rinse iron out of the yolk?')],
                [q('Quả hai giữ nhiệt độ cao lâu hơn nên phản ứng tạo iron sulfide tiếp tục chạy thêm', 'Egg two stays hot much longer so the reaction forming iron sulfide keeps running'),
                  q('Làm nguội nhanh bằng nước đá hạ nhiệt độ sớm, còn để trong nồi nóng khiến phản ứng tiếp diễn.', 'Ice water drops the temperature early, whereas staying in hot water keeps the reaction going.'), true],
                [q('Cả hai quả đều có viền như nhau, nhưng nước đá làm màu xanh ở quả một phai hết đi', 'Both eggs formed the same ring, but the ice water made the green in egg one fade away'),
                  q('Nước lạnh có biến chất mới trở lại thành sắt và khí lúc đầu được không?', 'Can cold water turn a new substance back into the iron and gas it came from?')],
                [q('Nước đá làm vỏ quả một co kín lại nên màu xanh từ thành nồi không thể thấm vào trong', 'Ice water shrinks the shell of egg one tightly so green colour from the pot stays out'),
                  q('Màu xanh có phải từ thành nồi thấm vào không, hay sinh ra ngay ở ranh giới bên trong trứng?', 'Does the green colour come from the pot, or form inside at the yolk boundary?')]
              ],
              q('Dù cùng luộc 15 phút, quả để trong nồi nước nóng giữ nhiệt độ cao lâu hơn nên lòng trắng tiếp tục nhả khí và phản ứng với sắt tạo viền; quả thả ngay vào nước đá nguội nhanh nên phản ứng chậm lại kịp lúc.',
                'Though both boiled 15 minutes, the egg left in hot water stayed hot far longer so the reaction kept making iron sulfide; ice water cooled egg one rapidly and slowed the reaction in time.'),
              { svg: figC1, alt: q('Trái: trứng thả vào thau nước đá lòng đỏ vàng; phải: trứng để trong nồi nóng nguội dần có viền xanh, cùng 15 phút, hỏi vì sao khác.', 'Left: egg in ice bowl with yellow yolk; right: egg cooling in hot pot with green ring, both 15 min, asking why they differ.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật trong phòng thí nghiệm', 'Real lab measurements'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật từ năm 1920: lòng trắng đun nước sôi khoảng 3,5 phút đã có khí; lòng đỏ chứa khoảng 0,0085 phần trăm sắt, gấp 85 lần lòng trắng.', 'Two real-data boxes since 1920: egg white releases gas in ~3.5 min; yolk has ~0.0085 percent iron, 85 times the white.'),
                text: q('Từ năm 1920: đun lòng trắng khoảng 3,5 phút đã có khí; lòng đỏ có 0,0085% sắt, gấp 85 lần lòng trắng.', 'Since 1920: boiling white releases gas in ~3.5 min; yolk holds 0.0085% iron, 85 times more than white.') },
              { svg: figRing, alt: altRing,
                text: q('Khối lượng **chất sản phẩm** bằng tổng khối lượng sắt và lưu huỳnh tham gia theo **bảo toàn khối lượng**.', '**Product** mass equals the iron plus sulfur mass that reacted, following **conservation of mass**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Viền xanh có sẵn từ lúc trứng còn sống? Không: đập trứng sống cùng rổ sẽ thấy lòng đỏ vàng trơn, phản ứng chỉ chạy khi đun.', 'Is the ring already there in a raw egg? No: raw eggs from the same basket have plain yellow yolks; heating drives it.') },
          {
            type: 'check',
            question: mc('c8gt-c2', 'real-world',
              q('Giả sử cô bếp cần luộc 60 quả trứng chín hẳn mà lòng đỏ vẫn vàng đẹp. Cách làm nào hợp nhất?',
                'Suppose the school cook needs 60 fully cooked eggs with bright yellow yolks. Which method works best?'),
              [
                [q('Luộc vừa chín tới rồi vớt trứng ra thả ngay vào thau nước lạnh cho nguội nhanh', 'Boil until just cooked through, then transfer straight into cold water quickly'),
                  q('Luộc vừa đủ chín và làm nguội nhanh giúp hạn chế thời gian trứng giữ nhiệt cao sinh viền xanh.', 'Cooking just through and cooling fast limits the time at high temperature that drives ring formation.'), true],
                [q('Cho thật nhiều muối vào nước rồi luộc 25 phút, vì muối giữ cho lòng đỏ vàng', 'Add plenty of salt and boil for 25 minutes, because salt keeps the yolk yellow'),
                  q('Muối nằm trong nước ngoài vỏ. Lòng trắng nóng suốt 25 phút thì nhả ít khí hay nhiều khí?', 'The salt stays in the water outside. Does white kept hot for 25 minutes release little gas or a lot?')],
                [q('Tắt bếp rồi đậy kín vung ngâm cả 60 quả trứng trong nồi nước nóng suốt cả buổi', 'Turn off the stove and leave all 60 eggs covered in the hot pot all morning'),
                  q('Ngâm lâu trong nước nóng giữ trứng ở nhiệt độ cao rất lâu — viền xanh sẽ nhạt hay đậm thêm?', 'Leaving eggs hot all morning keeps the reaction running — will rings get paler or darker?')],
                [q('Luộc đủ 30 phút cho chắc chín rồi vớt cả 60 quả ra, thả vào thau nước lạnh', 'Boil a full 30 minutes to be sure, then lift all 60 out into a tub of cold water'),
                  q('Sau 30 phút sôi, sắt và khí đã kịp gặp nhau chưa? Lúc ấy làm nguội có còn kịp không?', 'After 30 minutes of boiling, have iron and gas already met? Is it still in time to cool then?')]
              ],
              q('Luộc vừa chín tới rồi vớt ngay vào nước lạnh giúp trứng chín đều mà không giữ nhiệt độ cao quá lâu, nhờ đó hạn chế tạo viền xanh (lưu ý nếu đã luộc quá lâu 30 phút thì nước lạnh cũng không ngăn nổi).',
                'Boiling just until cooked and cooling promptly in cold water avoids extra hot time so yolks stay bright yellow (note: after 30 minutes of overboiling, cold water can no longer prevent the ring).'),
              { svg: figC2, alt: q('Hai nửa trứng lòng đỏ vàng đẹp và câu hỏi luộc 60 quả chín hẳn vàng đẹp bằng cách nào.', 'Two bright-yellow halved eggs asking how to cook 60 fully cooked eggs cleanly.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước sôi và trứng nóng dễ gây bỏng nên để người lớn luộc, vớt; trứng nứt, mùi thối hoặc để quá lâu thì bỏ, đừng nếm.', 'Boiling water and hot eggs can burn—let adults boil and lift them; discard cracked, foul-smelling, or spoiled eggs without tasting.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: khí lưu huỳnh từ lòng trắng, sắt ở lòng đỏ, tạo iron sulfide, lớp rất mỏng.', 'Summary of four points: sulfur gas from white, iron in yolk, iron sulfide formed, very thin film.') },
        keyPoints: [
          { svg: figGas, alt: altGas, text: q('Lòng trắng nóng lâu nhả khí chứa lưu huỳnh.', 'Heated egg white releases sulfur-containing gas.') },
          { svg: figIron, alt: altIron, text: q('Sắt tập trung trong lòng đỏ, lòng trắng rất ít.', 'Iron sits in the yolk; the white has almost none.') },
          { svg: figRing, alt: altRing, text: q('Khí gặp sắt ở ranh giới tạo iron sulfide xanh đen.', 'Gas meets yolk iron at the edge, making iron sulfide.') },
          { svg: figRealNum, alt: q('Số đo thật: lòng đỏ có 0,0085 phần trăm sắt, gấp 85 lần lòng trắng.', 'Real data: yolk holds 0.0085 percent iron, 85 times the white.'), text: q('Đây là phản ứng hoá học, tạo lớp mỏng, không độc hại.', 'It is a chemical reaction making a thin, harmless film.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối bài Phản ứng hoá học: sắt và lưu huỳnh kết hợp tạo chất mới khác chất đầu.', 'Links to Chemical reactions: iron and sulfur combine into a new substance.') },
          { lesson: 'c8-reaction-rate', note: q('Nối bài Tốc độ phản ứng: nhiệt độ cao và thời gian dài làm phản ứng tạo viền mạnh hơn.', 'Links to Reaction rate: higher heat and longer time speed ring formation.') }
        ]
      },

      practice: {
        questions: [
          mc('c8gt-p1', 'connect',
            q('Nối Phản ứng hoá học: trong phòng thí nghiệm, cô giáo nung bột sắt với bột lưu huỳnh được chất rắn xám đen mà nam châm không hút. Điểm giống cốt lõi với viền trứng là gì?',
              'Link to Chemical reactions: in the lab, heating iron and sulfur powders makes a dark-grey solid not pulled by a magnet. What is the core similarity to the egg ring?'),
            [
              [q('Cả hai đều chỉ là trộn lẫn cơ học nên dễ dàng dùng nam châm tách riêng sắt ra lại', 'Both are plain mixtures so a magnet pulls iron back out'),
                q('Đề đã nêu nam châm không hút chất rắn xám đen nữa — đó có còn là hỗn hợp cơ học không?', 'The prompt says a magnet no longer pulls the dark solid — is it still a plain mixture?')],
              [q('Cả hai đều cần đun trong nồi nước sôi ở bếp ăn nhà trường mới xảy ra được', 'Both require boiling water in a kitchen pot before any change can happen at all'),
                q('Trong phòng thí nghiệm cô giáo nung bột khô đâu cần nước sôi — điểm giống nằm ở bản chất biến đổi nào?', 'In the lab dry powders are heated without water — what chemical change do both share?')],
              [q('Sắt kết hợp với lưu huỳnh tạo chất mới có tính chất khác hẳn các chất ban đầu', 'Iron and sulfur react to form a brand-new substance with different properties'),
                q('Cả hai đều là phản ứng hoá học giữa sắt và lưu huỳnh tạo ra iron sulfide có màu và tính chất mới.', 'Both are chemical reactions of iron with sulfur forming iron sulfide with brand-new properties.'), true],
              [q('Cả hai đều là chất cũ nóng chảy ra rồi đông lại, chỉ đổi thể chứ không có chất mới', 'In both, the old substances melt and set again, changing state with nothing new made'),
                q('Sắt chảy ra rồi đông lại thì vẫn là sắt. Vậy nam châm có còn hút không?', 'Iron that melts and sets is still iron. Would a magnet still attract it?')]
            ],
            q('Điểm giống nhau cốt lõi là cả hai đều là phản ứng hoá học: sắt kết hợp với lưu huỳnh tạo thành chất mới (iron sulfide) có màu sắc và tính chất khác hẳn chất ban đầu.',
              'The core match is that both are chemical reactions where iron combines with sulfur to form a new substance (iron sulfide) whose colour and properties differ from the starting reactants.'),
            { svg: figP1, alt: q('Trái: nung bột sắt và bột lưu huỳnh; mũi tên sang phải: viền xanh quả trứng luộc, hỏi điểm giống cốt lõi.', 'Left: heating iron and sulfur powders; arrow to boiled-egg green ring, asking the core similarity.') }),
          mc('c8gt-p2', 'find-error',
            q('Giả sử bạn Hân bổ quả trứng mới luộc kĩ thấy có viền xanh xám quanh lòng đỏ, liền nói: "Trứng bị mốc rồi, bỏ hết đi". Hân nhầm ở đâu?',
              'Suppose Han slices a freshly overboiled egg, sees a green-grey ring around the yolk, and says: "It is mouldy, throw them all away." Where is Han wrong?'),
            [
              [q('Đó là chỗ lòng đỏ chưa chín hẳn, luộc thêm mươi phút nữa là vàng trở lại', 'That part of the yolk is undercooked, and ten more minutes will turn it yellow again'),
                q('Luộc thêm thì lòng trắng nhả thêm khí hay bớt khí? Viền sẽ ra sao?', 'Does more boiling make the white release more gas or less? What happens to the ring?')],
              [q('Đó là màu của cỏ và rau gà ăn, ngấm vào lòng đỏ từ khi trứng chưa đẻ ra', 'That is colour from the grass and greens the hen ate, in the yolk before laying'),
                q('Đập một quả trứng sống cùng rổ ra bát thì có thấy vành xanh không?', 'If you crack a raw egg from the same basket into a bowl, is there a green ring?')],
              [q('Lớp xanh ấy là chất sắt nguyên chất từ nồi ăn bám vào nên trứng này càng bổ dưỡng', 'That green layer is pure iron from the pot so the egg is extra healthy to eat'),
                q('Viền xanh không phải sắt từ nồi bám vào, mà là chất gì sinh ra bên trong trứng?', 'The ring is not iron from the pot — what substance forms inside the egg itself?')],
              [q('Đó không phải mốc mà là lớp mỏng iron sulfide do luộc lâu; trứng vốn tốt vẫn ăn được', 'It is not mould but a thin film of iron sulfide from long boiling; a good egg is fine to eat'),
                q('Viền xanh xám sinh ra từ phản ứng hoá học khi luộc lâu, không phải nấm mốc; nếu trứng vốn tốt thì vẫn ăn được.', 'The ring comes from a boiling reaction, not mould; if the egg was fresh and sound, it is fine to eat.'), true]
            ],
            q('Viền xanh xám quanh lòng đỏ là lớp mỏng iron sulfide sinh ra khi luộc lâu, không phải nấm mốc. Nếu quả trứng vốn còn tốt, không nứt và không có mùi thối thì vẫn ăn được bình thường.',
              'The green-grey ring is a thin film of iron sulfide formed by long boiling, not mould. As long as the egg was fresh, uncracked, and had no foul smell, it is safe to eat.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Hân thấy trứng luộc có viền xanh liền cho là bị mốc và đòi bỏ hết, hỏi Hân nhầm ở đâu.', 'Frame quoting Han calling a boiled egg with a green ring mouldy, asking where Han is wrong.') }),
          mc('c8gt-p3', 'what-if',
            q('Giả sử tách hẳn lòng đỏ ra khỏi lòng trắng, rửa sạch mặt ngoài rồi đun riêng lòng đỏ trong nước sôi 90 phút. Có viền xanh không, vì sao?',
              'Suppose you separate a yolk from the egg white, rinse its surface clean, and boil the yolk alone for 90 minutes. Does a green ring form, and why?'),
            [
              [q('Có viền xanh rất đậm vì đun tới 90 phút đủ làm toàn bộ sắt trong lòng đỏ chuyển xanh', 'A very dark ring forms because 90 minutes turns all iron inside the yolk green'),
                q('Chỉ riêng sắt trong lòng đỏ, không có khí lưu huỳnh từ lòng trắng, có tự tạo thành iron sulfide không?', 'Can yolk iron alone form iron sulfide without sulfur gas from the egg white?')],
              [q('Không có viền xanh vì thiếu lòng trắng nên thiếu khí chứa lưu huỳnh để phản ứng với sắt', 'No green ring forms because without egg white there is no sulfur source'),
                q('Tách bỏ lòng trắng là bỏ nguồn khí chứa lưu huỳnh; chỉ có sắt trong lòng đỏ thì không tạo được iron sulfide.', 'Removing the white removes the sulfur gas source; iron alone in the yolk cannot make iron sulfide.'), true],
              [q('Có viền xanh nhẹ ở giữa lòng đỏ vì nước sôi tự cung cấp đủ lưu huỳnh cho phản ứng', 'A pale green ring forms inside because boiling water supplies plenty of sulfur'),
                q('Nước sạch có chứa chất nhả khí hydrogen sulfide như lòng trắng trứng không?', 'Does plain boiling water contain the sulfur compounds found in egg white?')],
              [q('Không có viền xanh chỉ vì 90 phút vẫn còn quá ngắn để lòng đỏ kịp nóng lên', 'No green ring forms only because 90 minutes is still too short to warm the yolk'),
                q('Đun trong nước sôi 90 phút là rất lâu rồi — thiếu nhiệt hay thiếu một chất phản ứng?', '90 minutes in boiling water is huge — is heat missing, or is one reactant missing?')]
            ],
            q('Không có viền xanh: phản ứng tạo iron sulfide cần cả sắt (ở lòng đỏ) và khí chứa lưu huỳnh (từ lòng trắng). Đun riêng lòng đỏ 90 phút thiếu lòng trắng nên không tạo ra viền xanh.',
              'No green ring forms: making iron sulfide requires both yolk iron and sulfur gas from the egg white. Boiling the yolk alone for 90 minutes lacks the sulfur source so no ring appears.'),
            { svg: figP3, alt: q('Nồi nước sôi đang đun riêng một lòng đỏ vàng 90 phút, không có lòng trắng, hỏi có viền xanh không.', 'Pot boiling a separated yolk alone for 90 minutes with no white, asking whether a green ring forms.') }),
          {
            id: 'c8gt-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử bếp luộc 350 quả trứng lâu; mỗi lòng đỏ có 2 mg sắt; 2% lượng sắt ấy thành iron sulfide; cứ 7 mg sắt kết hợp với 4 mg lưu huỳnh. Có bao nhiêu mg iron sulfide?',
              'Suppose a kitchen overboils 350 eggs; each yolk has 2 mg iron; 2% of that iron becomes iron sulfide; every 7 mg iron combines with 4 mg sulfur. How many mg of iron sulfide form?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 350 quả trứng, 2 mg sắt mỗi quả, 2 phần trăm phản ứng, tỉ lệ 7 mg sắt kết hợp 4 mg lưu huỳnh, hỏi bao nhiêu mg iron sulfide.', 'Box showing 350 eggs, 2 mg iron each, 2 percent reacting, ratio 7 mg iron to 4 mg sulfur, asking mg of iron sulfide.') },
            answer: 22, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 14, feedback: q('Đó mới là khối lượng sắt tham gia phản ứng; con đã cộng thêm khối lượng lưu huỳnh kết hợp chưa?', 'That is only the reacting iron mass; have you added the sulfur mass that combines with it?') },
              { value: 8, feedback: q('Con mới tính khối lượng lưu huỳnh thôi; theo bảo toàn khối lượng cần cộng cả sắt và lưu huỳnh nhé?', 'You only found the sulfur mass; by conservation of mass, add both iron and sulfur together?') },
              { value: 1100, feedback: q('Con đang tính như thể toàn bộ sắt đều phản ứng; đề chỉ nói 2% lượng sắt biến thành iron sulfide thôi nhé?', 'You used 100% of the iron; did the prompt say only 2% of the iron becomes iron sulfide?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: tổng sắt 350 quả -> 2% sắt phản ứng -> lượng lưu huỳnh theo tỉ lệ 7 : 4 -> cộng cả hai nhé?', 'Recheck step by step: total iron in 350 eggs -> 2% reacting -> sulfur by 7 : 4 ratio -> add both?'),
            hint: q('Tìm 350 · 2 rồi lấy 2% ra mg sắt phản ứng; từ tỉ lệ 7 mg sắt : 4 mg lưu huỳnh tìm mg lưu huỳnh rồi cộng lại nhé?', 'Find 350 · 2 then take 2% for reacting iron; use 7 mg Fe : 4 mg S to find sulfur, then add both?'),
            explain: q('Tổng sắt là 350 · 2 = 700 mg. Lượng sắt phản ứng là 700 · 2% = 14 mg. Lượng lưu huỳnh kết hợp là 14 : 7 · 4 = 8 mg. Theo bảo toàn khối lượng: 14 + 8 = 22 mg iron sulfide.',
              'Total iron is 350 · 2 = 700 mg. Reacting iron is 700 · 2% = 14 mg. Combined sulfur is 14 ÷ 7 × 4 = 8 mg. By conservation of mass: 14 + 8 = 22 mg iron sulfide.')
          },
          {
            id: 'c8gt-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng tạo nên vành xanh xám quanh lòng đỏ quả trứng luộc lâu.',
              'Put the 5 stages in order forming the green-grey ring around an overboiled yolk.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nước sôi làm quả trứng nóng dần từ ngoài vào', 'Boiling water heats the egg from outside in') },
              { text: q('Lòng trắng nóng lâu, nhả khí có lưu huỳnh', 'Heated egg white releases sulfur-containing gas') },
              { text: q('Khí thấm tới mặt lòng đỏ', 'The gas reaches the yolk surface') },
              { text: q('Khí gặp sắt, tạo chất mới màu sẫm', 'The gas meets iron and forms a dark new substance') },
              { text: q('Bổ trứng ra thấy vành xanh xám', 'Slicing the egg reveals a green-grey ring') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước sôi làm trứng nóng dần từ ngoài vào; lòng trắng nóng lâu nhả khí có lưu huỳnh; khí thấm tới mặt lòng đỏ; gặp sắt tạo chất mới màu sẫm; bổ trứng ra thấy vành xanh xám.',
              'Boiling water heats the egg; hot white releases sulfur gas; gas reaches the yolk edge; iron and gas form dark iron sulfide; slicing reveals the green-grey ring.')
          },
          mc('c8gt-p6', 'real-world',
            q('Bảng bốn cách luộc giả sử (mỗi cách thử 10 quả): bếp cần ít nhất 9 quả chín hẳn và không quá 2 quả có viền. Chọn cách nào?',
              'Table of four supposed boiling plans (10 eggs each): the kitchen needs at least 9 fully cooked eggs and at most 2 ringed eggs. Which plan fits?'),
            [
              [q('Cách A, vì không có quả nào bị viền xanh trong cả 10 quả thử nghiệm', 'Plan A, with zero ringed eggs out of all 10 eggs tested'),
                q('Cách A không có viền thật, nhưng chỉ 4 quả chín hẳn có đạt mức ít nhất 9 quả không?', 'Plan A has zero rings, yet do 4 cooked eggs meet the at-least-9 requirement?')],
              [q('Cách B, vì cả 10 quả đều chín hẳn, đạt mức chín cao nhất trong bảng', 'Plan B, with all 10 eggs fully cooked, the highest count shown'),
                q('Cách B chín đủ 10 quả thật, nhưng tới 9 quả có viền có đạt mức không quá 2 quả không?', 'Plan B cooks all 10, yet do 9 ringed eggs meet the at-most-2 limit?')],
              [q('Cách C, vì có 10 quả chín hẳn và chỉ 1 quả có viền, đạt cả hai điều kiện', 'Plan C, with 10 fully cooked eggs and just 1 ringed, meeting both limits'),
                q('Cách C đạt cả hai mốc: 10 quả chín hẳn (≥ 9) và chỉ 1 quả có viền (≤ 2).', 'Plan C satisfies both limits: 10 cooked eggs (≥ 9) and only 1 ringed (≤ 2).'), true],
              [q('Cách D, vì 8 quả chín hẳn và 5 quả có viền nằm ở mức trung bình của bảng', 'Plan D, with 8 cooked eggs and 5 ringed sitting in the middle'),
                q('So 8 với mốc ít nhất 9 và 5 với mốc không quá 2 xem cách D có đạt điều kiện nào không?', 'Compare 8 with at least 9 and 5 with at most 2 — does Plan D pass either limit?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: 10 quả chín hẳn (≥ 9) và 1 quả có viền (≤ 2). A chưa chín đủ (4), B quá nhiều viền (9), D trượt cả hai.',
              'Only Plan C meets both limits: 10 cooked eggs (≥ 9) and 1 ringed (≤ 2). A has too few cooked (4), B has too many rings (9), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách luộc giả sử A, B, C, D: A 4 chín và 0 viền; B 10 chín và 9 viền; C 10 chín và 1 viền; D 8 chín và 5 viền.', 'Table of four supposed plans: A 4 cooked and 0 ring; B 10 and 9; C 10 and 1; D 8 and 5.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về độ cũ của trứng, phép thử thời gian luộc và câu hỏi của em nhỏ.',
          'Three supposed cases on egg age, a fair test of boiling time, and a younger sibling’s question.'
        ),
        questions: [
          mc('c8gt-a1', 'real-world',
            q('Giả sử hai rổ trứng cùng cỡ luộc chung nồi, cùng phút, cùng ngâm nước lạnh; rổ trái mua đã năm tuần có viền nhiều hơn rổ phải mới mua hôm qua. Nghi gì và kiểm sao?',
              'Suppose two same-sized egg baskets boil together and cool in cold water; the left five-week basket gets far more rings than yesterday’s right basket. What to suspect and test?'),
            [
              [q('Nghi trứng để lâu làm lòng trắng kiềm hơn, nhả nhiều khí; nhờ người lớn đánh dấu hai tuổi trứng, luộc chung rồi so', 'Suspect older eggs turn more alkaline and release more gas; mark two ages, boil together and compare'),
                q('Đánh dấu vỏ trứng cùng cỡ ở hai độ tuổi, luộc chung nồi và làm nguội giống nhau giúp kiểm chứng trực tiếp.', 'Marking same-sized eggs of two ages, boiling together and cooling alike tests egg age directly.'), true],
              [q('Nghi nồi luộc bên trái nóng hơn bên phải; đổi sang nồi lớn hơn rồi luộc thật lâu cả hai rổ xem có đều không', 'Suspect the left side of the pot is hotter; switch to a larger pot and overboil both baskets to check'),
                q('Luộc quá lâu làm cả hai rổ đều đậm viền nên không kiểm chứng được ảnh hưởng của độ tuổi trứng.', 'Overboiling darkens both baskets alike and fails to test whether egg age causes the difference.')],
              [q('Nghi trứng rổ trái có vỏ mỏng hơn nên nóng nhanh hơn; đo bề dày vỏ của vài quả ở mỗi rổ rồi kết luận luôn', 'Suspect the left eggs have thinner shells and heat faster; measure a few shells per basket and conclude'),
                q('Đo vỏ xong thì biết vỏ dày hay mỏng, nhưng đã biết viền đậm là do vỏ chưa? Đề nêu hai rổ khác nhau ở điều gì?', 'Measuring tells you shell thickness, but does it show the shell causes the ring? What difference does the question state?')],
              [q('Nghi gà đẻ rổ trái ăn thức ăn khác; hỏi người bán xem hai đàn gà ăn gì rồi chọn mua đàn kia cho yên tâm', 'Suspect the left hens ate different feed; ask the seller what both flocks eat, then buy from the other one'),
                q('Hỏi thức ăn thì có thêm thông tin, nhưng cách này có so được hai rổ trong cùng một nồi luộc không?', 'Asking about feed adds information, but does it compare the two groups in one pot?')]
            ],
            q('Trứng để lâu làm lòng trắng có môi trường kiềm hơn nên khi đun dễ nhả khí chứa lưu huỳnh nhiều hơn. Người lớn chọn trứng cùng cỡ ở hai độ tuổi, đánh dấu vỏ, luộc chung một nồi, làm nguội giống nhau rồi bổ ra so.',
              'Older egg whites become more alkaline and release more sulfur gas when heated. Adults can mark same-sized eggs of two ages, boil them together, cool them identically, and slice to compare.'),
            { svg: figA1, alt: q('Hai nửa trứng cùng cỡ luộc chung nồi: trái từ rổ cũ có viền xanh, phải từ rổ mới vàng ươm, hỏi nghi gì và kiểm sao.', 'Two same-sized eggs boiled together: left from older basket has ring, right fresh is yellow, asking what to suspect and test.') }),
          mc('c8gt-a2', 'real-world',
            q('Giả sử nhóm học sinh cùng cô giáo muốn biết luộc lâu hay mau ảnh hưởng màu viền ra sao. Bày phép thử thế nào cho công bằng?',
              'Suppose students and their teacher want to test how boiling time affects ring colour. How should they design a fair test?'),
            [
              [q('Dùng trứng mới cho mẻ luộc ngắn, trứng để cả tháng cho mẻ luộc lâu rồi thả một mẻ vào nước đá, một mẻ để ngoài', 'Use fresh eggs for the short boil and month-old eggs for the long boil, ice-cooling only one batch'),
                q('Đổi cả tuổi trứng lẫn cách làm nguội thì sao biết sự khác biệt màu viền là do thời gian luộc?', 'Changing egg age and cooling method together hides whether boiling time caused the colour change.')],
              [q('Chỉ luộc đúng một quả ở mỗi mức thời gian rồi nhớ màu trong đầu để so sánh với nhau vào hôm sau', 'Boil only one egg per time level and rely on memory the next day to compare the ring colours'),
                q('Một quả dễ sai lệch ngẫu nhiên, còn nhớ màu trong đầu không khách quan bằng nhiều quả và chụp ảnh so ngay.', 'One egg is noisy and memory is unreliable compared with multiple eggs photographed side by side.')],
              [q('Luộc chung một nồi, cứ năm phút vớt vài quả; quả thì ngâm nước lạnh, quả thì để nguội trên đĩa cho đỡ mất công', 'Boil all in one pot and lift a few every five minutes; cool some in cold water and leave others on a plate'),
                q('Vớt theo từng mốc phút là ý hay. Nhưng quả ngâm lạnh, quả để đĩa thì viền khác nhau do phút luộc hay do cách làm nguội?', 'Lifting at set times is a good idea. But if cooling differs too, is the ring due to minutes or to cooling?')],
              [q('Trứng cùng ngày, cùng cỡ, cùng lửa, cùng cách làm nguội; chỉ đổi số phút, mỗi mức nhiều quả, chụp ảnh so màu', 'Same-day, same-size eggs, same heat and cooling; vary only minutes, multiple eggs per level, photo-compare'),
                q('Giữ cố định tuổi, cỡ trứng, mức lửa và cách làm nguội, chỉ đổi số phút với nhiều quả mỗi mức là phép thử công bằng.', 'Holding age, size, heat and cooling constant while varying only boiling time across multiple eggs is fair.'), true]
            ],
            q('Phép thử công bằng cần trứng cùng ngày, cùng cỡ, cùng mức lửa và cùng cách làm nguội; chỉ đổi số phút luộc; mỗi mức thử nhiều quả (có người lớn luộc, vớt) rồi chụp ảnh đặt cạnh nhau để so màu viền.',
              'A fair test uses same-day, same-size eggs, identical heat and cooling, varies only boiling time across multiple eggs per level (with adult handling), and photographs halves side by side.'),
            { svg: figA2, alt: q('Hai khung trung tính mẻ A và mẻ B, kèm dấu hỏi cách thử công bằng thời gian luộc trứng.', 'Two neutral frames batch A and batch B, asking how to run a fair test of boiling time.') }),
          {
            id: 'c8gt-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ thấy quả trứng đã luộc quá lâu bị viền xanh liền hỏi: "Trứng lỡ có viền rồi, đem ngâm nước lạnh thật lâu thì viền có hết không?". Con trả lời em thế nào?',
              'A younger sibling sees an overboiled egg with a green ring and asks: "If it already has a ring, will soaking it in cold water make the ring disappear?" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Trứng lỡ có viền rồi ngâm nước lạnh có hết không, hỏi con trả lời em sao.', 'Neutral frame quoting whether soaking an already-ringed egg in cold water erases the ring, asking how you reply.') },
            points: [
              q('Không hết: ngâm nước lạnh chỉ hạ nhiệt độ, làm phản ứng chạy chậm lại.', 'No: cold water only cools the egg and slows the reaction down.'),
              q('Chất mới iron sulfide đã tạo thành thì vẫn nằm nguyên ở ranh giới lòng đỏ.', 'Iron sulfide already formed stays put right at the yolk boundary.'),
              q('Muốn ít viền phải luộc vừa chín tới rồi làm nguội ngay từ đầu.', 'To limit the ring, boil just until cooked and cool right away next time.')
            ],
            model: q(
              'Không hết được đâu em: ngâm nước lạnh chỉ giúp hạ nhiệt độ để phản ứng tạo thêm viền chậm lại thôi. Lớp chất mới iron sulfide đã lỡ tạo ra rồi thì vẫn nằm nguyên đó, không tự mất đi. Lần sau mình luộc vừa chín tới rồi vớt vào nước lạnh ngay từ đầu nhé.',
              'No, it will not vanish: cold water only lowers the temperature so the reaction slows down. The iron sulfide that already formed stays right there on the yolk. Next time we will boil just until cooked and cool it straight away.'
            ),
            explain: q('Câu trả lời cần nói rõ ngâm nước lạnh không xoá được viền đã có vì chất mới iron sulfide đã tạo thành vẫn ở đó; nước lạnh chỉ làm phản ứng chậm lại nếu dùng kịp lúc.',
              'A complete reply explains that cold water cannot erase an existing ring because iron sulfide has already formed; cold water only slows the reaction if applied in time.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: nhờ người lớn luộc hai quả trứng cùng rổ, một quả vừa chín tới, một quả lâu gấp đôi; chờ nguội hẳn con mới bổ đôi, vẽ hai mặt cắt, tô đúng chỗ có viền rồi viết 2 câu chỉ ra chất nào gặp chất nào.',
          'At-home task: ask an adult to boil two eggs from the same basket, one just cooked and one twice as long; wait until completely cool before slicing in half, sketch both cross-sections colouring where the ring sits, and write 2 sentences naming which two substances met.'
        )
      },

      review: {
        cards: [
          { id: 'c8gt-r1', front: q('Viền xanh xám quanh lòng đỏ trứng luộc lâu là chất gì và được tạo ra từ đâu?', 'What substance forms the green-grey ring in an overboiled egg, and where does it come from?'),
            back: q('Là lớp mỏng iron sulfide, tạo thành khi khí chứa lưu huỳnh từ lòng trắng gặp sắt ở mặt ngoài lòng đỏ lúc trứng nóng lâu.', 'It is a thin film of iron sulfide, formed when sulfur gas from heated egg white meets iron at the yolk surface.') },
          { id: 'c8gt-r2', front: q('Vì sao màu xanh xám chỉ hiện đúng ở ranh giới giữa lòng đỏ và lòng trắng?', 'Why does the green-grey colour appear only right at the yolk–white boundary?'),
            back: q('Vì chất chứa lưu huỳnh ở lòng trắng còn sắt tập trung ở lòng đỏ; hai chất phản ứng chỉ gặp nhau tại bề mặt tiếp xúc.', 'Because sulfur comes from the white while iron sits in the yolk; the two reactants meet right at their boundary.') },
          { id: 'c8gt-r3', front: q('Quả trứng luộc kĩ có viền xanh xám có phải bị mốc và hỏng không?', 'Is a freshly overboiled egg with a green-grey ring mouldy or spoiled?'),
            back: q('Không: đó là lớp mỏng iron sulfide do phản ứng hoá học khi luộc lâu; nếu trứng vốn còn tốt, không nứt hay mùi thối thì vẫn ăn được.', 'No: it is a thin iron sulfide film from long boiling; if the egg was fresh, uncracked and odor-free, it is safe to eat.') },
          { id: 'c8gt-r4', front: q('Làm thế nào để luộc trứng chín hẳn mà hạn chế xuất hiện viền xanh?', 'How can you boil eggs thoroughly while limiting the green ring?'),
            back: q('Luộc lửa vừa cho vừa chín tới rồi vớt ngay vào nước lạnh để hạ nhiệt độ sớm; lưu ý nếu đã luộc quá lâu thì nước lạnh không xoá được viền.', 'Cook gently until just done and cool promptly in cold water to drop temperature early; once formed by long boiling, cold water cannot erase it.') },
          { id: 'c8gt-r5', front: q('Cần giữ quy tắc an toàn nào khi luộc và kiểm tra trứng ở nhà?', 'What safety rules matter when boiling and checking eggs at home?'),
            back: q('Nước sôi và trứng mới vớt dễ gây bỏng nên việc luộc, vớt để người lớn làm; trứng nứt, mùi thối từ khi sống hoặc để quá lâu thì bỏ, đừng nếm thử.', 'Boiling water and hot eggs burn easily so let adults boil and lift them; discard cracked, foul-smelling raw, or spoiled eggs without tasting.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
