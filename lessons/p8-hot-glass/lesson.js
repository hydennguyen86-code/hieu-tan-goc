/* Lesson: p8-hot-glass — Ly thuỷ tinh gặp nước sôi: sao nứt cái tách? /
 * Boiling water in a glass: why does it crack?
 * Bài mở rộng phần Sự nở vì nhiệt và Sự truyền nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-gc-why: p8gc-c1 p8gc-p1 p8gc-p2 p8gc-p3 p8gc-a1
 * - p8-gc-act: p8gc-c2 p8gc-p4 p8gc-p5 p8gc-p6 p8gc-a2 p8gc-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-171.md):
 * - Corning, Thermal Properties of Corning Glasses [trích]: tấm thuỷ tinh thường nhúng nước lạnh:
 *   dày 3,2 mm chịu chênh khoảng 65 °C, 6,4 mm chịu 50 °C, 12,7 mm chịu 35 °C; chịu nhiệt: 160, 130, 90 °C.
 * - Bradt và Martens, Hội Gốm sứ Hoa Kỳ [trích]: thuỷ tinh thường nở gấp khoảng 3 lần thuỷ tinh chịu nhiệt.
 * - CCPS, Appendix 4 [trích]: thuỷ tinh dẫn nhiệt kém hơn kim loại hơn mười lần; thành dày dễ hỏng hơn khi nhiệt đổi nhanh.
 * - TIENTHANH NSLBG / Thầy Vũ Tiến Thành (YouTube, id KEZDxYcdWBw) [xem, tiếng Việt]
 * - Kettle & Quark (YouTube, id vbdhxTxklVc) [xem, tiếng Anh]
 *
 * Quy ước số liệu & lưu ý: ly dày dễ nứt hơn là xu hướng chứ không chắc chắn 100%;
 * không đưa "mức an toàn" cho ly ở nhà; mọi số liệu trong tình huống câu hỏi và Phòng thử ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    HOT = '#fed7aa', COLD = '#bae6fd', SPOON = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mm|m|ly|giây|câu|lần|tuần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mm|m|glasses?|s|sentences?|times?|weeks?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || AMBER, w || 3.2); }

  function glass(cx, yTop, w, h, opts) {
    var o = opts || {}, x = cx - w / 2, bot = yTop + h;
    var wall = o.thick ? 13 : o.thin ? 5 : 8;
    var outSt = o.hotOut ? RED : BLUE;
    var inSt = o.coldIn ? BLUE : RED;
    var liq = o.ice ? COLD : HOT;
    var s = rect(x, yTop, w, h, '#e2e8f0', outSt, 2.4, 4) +
      rect(x + wall, yTop, w - wall * 2, h - wall, '#ffffff', inSt, 2.2) +
      rect(x + wall + 1, yTop + Math.round(h * 0.22), w - wall * 2 - 2, bot - wall - (yTop + Math.round(h * 0.22)), liq);
    if (o.steam) {
      s += '<path d="M' + (cx - 10) + ',' + (yTop - 4) + ' Q' + (cx - 16) + ',' + (yTop - 13) + ' ' + (cx - 8) + ',' + (yTop - 20) +
        ' M' + (cx + 10) + ',' + (yTop - 4) + ' Q' + (cx + 4) + ',' + (yTop - 13) + ' ' + (cx + 12) + ',' + (yTop - 20) + '" fill="none" stroke="' + SLATE + '" stroke-width="1.8"/>';
    }
    if (o.crack) {
      s += '<path d="M' + (x + 2) + ',' + (bot - 14) + ' L' + (cx - 8) + ',' + (bot - 9) + ' L' + (cx + 9) + ',' + (bot - 16) + ' L' + (x + w - 2) + ',' + (bot - 10) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
    }
    if (o.spoon) {
      s += '<line x1="' + (cx + 12) + '" y1="' + (yTop - 14) + '" x2="' + (cx - 4) + '" y2="' + (bot - wall - 10) + '" stroke="' + SPOON + '" stroke-width="4"/>' +
        '<ellipse cx="' + (cx - 6) + '" cy="' + (bot - wall - 8) + '" rx="9" ry="5" fill="' + SPOON + '" stroke="' + LINE + '" stroke-width="1"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    glass(200, 38, 86, 76, { steam: true, crack: true }) +
    lab(200, 148, 'không rớt, sao nứt cái tách?', 'not dropped—why crack?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figPull = card(
    glass(112, 36, 76, 74, { steam: true }) +
    go(168, 72, 228, 72, AMBER, 3) +
    glass(288, 36, 76, 74, { steam: true, crack: true }) +
    lab(106, 148, 'trong nóng nở', 'inner expands', RED, 22) +
    lab(294, 148, 'ngoài mát níu', 'outer holds back', BLUE, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Thử thuỷ tinh (Corning)', 'Corning glass test', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Dày 3,2 mm: chịu ~65 °C', '3.2 mm thick: ~65 °C', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Dày 12,7 mm: chịu ~35 °C', '12.7 mm thick: ~35 °C', AMBER, 22),
    208
  );

  var figHeatSafe = card(
    rect(34, 46, 144, 44, '#e2e8f0', RED, 2, 6) +
    rect(222, 46, 144, 44, '#e0f2fe', BLUE, 2, 6) +
    go(178, 68, 198, 68, RED, 3) +
    go(366, 68, 374, 68, BLUE, 3) +
    lab(100, 148, 'thường: ~3×', 'regular: ~3×', RED, 22) +
    lab(290, 148, 'chịu nhiệt: 1×', 'heat-safe: 1×', BLUE, 22),
    186
  );

  var figSummary = card(
    glass(110, 34, 72, 68, { steam: true }) +
    glass(290, 34, 72, 68, { steam: true, crack: true }) +
    path('M200,114 V224', '#cbd5e1', 2) +
    lab(98, 148, 'dẫn nhiệt kém', 'slow conduction', BLUE, 22) +
    lab(302, 148, 'nở lệch nhau', 'uneven stretch', RED, 22) +
    lab(98, 198, 'chịu kéo yếu', 'weak in pull', AMBER, 22) +
    lab(302, 198, 'tráng nước ấm', 'rinse warm first', GREEN, 22),
    236
  );

  var figC1 = card(
    glass(106, 36, 78, 72, { thick: true, crack: true }) +
    glass(294, 36, 78, 72, { thin: true, steam: true }) +
    lab(100, 142, 'dày 9 mm', '9 mm thick', RED, 22) +
    lab(300, 142, 'mỏng 2 mm', '2 mm thin', GREEN, 22) +
    lab(200, 194, 'vì sao ly dày nứt trước?', 'why does thick crack?', RED, 22),
    228
  );

  var figC2 = card(
    glass(106, 40, 74, 70, { spoon: true, steam: true }) +
    glass(294, 40, 74, 70, { steam: true }) +
    lab(100, 142, 'có muỗng', 'with spoon', BLUE, 22) +
    lab(300, 142, 'không muỗng', 'no spoon', AMBER, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which test is best?', RED, 22),
    228
  );

  var figP1 = card(
    glass(200, 40, 82, 72, { spoon: true, steam: true }) +
    go(206, 30, 206, 62, AMBER, 3) +
    lab(200, 142, 'rót nước nóng lên muỗng', 'pour hot water onto spoon', BLUE, 22) +
    lab(200, 194, 'sao ly đỡ nứt hơn?', 'why less likely to crack?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Nước nặng đè bể đáy ly,', 'Water weight broke it—cold', INK, 22) +
    lab(200, 102, 'nước lạnh cũng nứt y vậy!', 'water would crack it too!', BLUE, 22) +
    lab(200, 184, 'Bạn Đạt sai ở đâu?', 'Where is Dat wrong?', RED, 22),
    224
  );

  var figP3 = card(
    glass(112, 36, 74, 72, { hotOut: true, steam: true }) +
    go(172, 72, 228, 72, BLUE, 3) +
    glass(288, 36, 74, 72, { hotOut: true, coldIn: true, ice: true }) +
    lab(200, 142, 'ly nóng rẫy -> đổ nước đá', 'hot glass -> pour ice water', BLUE, 22) +
    lab(200, 194, 'chuyện gì dễ xảy ra?', 'what likely happens?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Vòng 0,2 m · 0,9 mm/100 °C', 'Ring 0.2 m · 0.9 mm/100 °C', INK, 22) +
    lab(200, 110, 'Trong +60 °C · ngoài +10', 'In +60 °C · out +10', BLUE, 22) +
    lab(200, 194, 'nở lệch bao nhiêu mm?', 'difference in mm?', RED, 22),
    236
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
      ['A', '2', '8'],
      ['B', '9', '45'],
      ['C', '3', '48'],
      ['D', '10', '12']
    ];
    var s = lab(56, 28, 'Ly', 'Glass', SLATE, 22) +
      lab(176, 28, 'Dày (mm)', 'Wall (mm)', SLATE, 22) +
      lab(318, 28, 'Nhiệt (°C)', 'Temp (°C)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-glass="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(320, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 4 mm · ≥ 40 °C: chọn?', '≤ 4 mm · ≥ 40 °C: pick?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(48, 28, 114, 82, COLD, BLUE, 1.6, 8) + glass(105, 42, 56, 56, { crack: true }) +
    glass(295, 38, 62, 66, { steam: true }) +
    lab(100, 142, 'trái: tủ mát', 'left: fridge', BLUE, 22) +
    lab(300, 142, 'phải: kệ', 'right: shelf', GREEN, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    glass(106, 36, 74, 72, { thick: true }) +
    glass(294, 36, 74, 72, { thin: true }) +
    lab(100, 142, 'ly dày', 'thick glass', AMBER, 22) +
    lab(300, 142, 'ly mỏng', 'thin glass', BLUE, 22) +
    lab(200, 194, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Ly này dày cui, chắc lắm,', 'This glass is thick and', INK, 22) +
    lab(200, 104, 'để em rót nước sôi vô cho!', 'strong—let me pour hot!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altGlass = q('Ly thuỷ tinh cắt dọc hình chữ U có mặt trong viền đỏ, mặt ngoài viền xanh dương và nước nóng cam nhạt.', 'Cross-section of a glass with red inner wall, blue outer wall, and light orange hot water.');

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
    id: 'p8-hot-glass',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Sự nở vì nhiệt & Truyền nhiệt: ly không rớt, không va chạm, sao gặp nước sôi lại nứt cái tách?',
      'Thermal expansion & heat-transfer extension: untouched and unbroken—why does boiling water crack a glass?'
    ),
    terms: [
      q('nở vì nhiệt', 'thermal expansion'),
      q('dẫn nhiệt', 'heat conduction'),
      q('chất dẫn nhiệt tốt', 'good conductor'),
      q('chất cách nhiệt', 'thermal insulator'),
      q('nhiệt độ', 'temperature'),
      q('chênh lệch nhiệt độ', 'temperature difference'),
      q('thể rắn', 'solid')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TIENTHANH NSLBG', verified: '2026-12-31', title: q('Rót nước sôi, sao ly nứt?', 'Why does boiling water crack a glass? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=KEZDxYcdWBw' },
      { kind: 'video', lang: 'en', source: 'Kettle & Quark', verified: '2026-12-31', title: q('Vì sao nước nóng làm nứt ly? (tiếng Anh)', 'Why does hot water crack glass?'), url: 'https://www.youtube.com/watch?v=vbdhxTxklVc' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng mùng một, dì Hai pha trà đãi khách. Dì rót nước vừa sôi vào cái ly thuỷ tinh lấy trong tủ ra. Nghe cái tách, một đường nứt chạy vòng đáy ly, trà rỉ ra khay. Ly không rớt, không ai đụng.',
          'On New Year’s morning, Aunt Hai makes tea for guests. She pours boiling water into a glass from the cupboard. Crack! A split runs round the base and tea leaks out. Nobody dropped or bumped it.'
        ),
        prompt: q(
          'Nước có đập mạnh gì đâu, cái gì đã làm cái ly thuỷ tinh nứt cái tách?',
          'Water barely hit the glass—what made it crack with a snap?'
        ),
        figure: { svg: figHook, alt: q('Ly thuỷ tinh rót nước nóng bốc hơi và nứt ngang đáy, hỏi không rớt sao nứt cái tách.', 'Glass with steaming hot water and a cracked base, asking why it cracked without dropping.') },
        options: [
          { text: q('Nước vừa sôi nóng quá làm lớp thuỷ tinh ở đáy chảy mềm ra như sáp rồi tự tách đôi thành hai mảnh', 'Boiling water is so hot that the glass base melts soft like wax and splits in two') },
          { text: q('Mặt trong nóng lên nở trước, mặt ngoài còn mát chưa nở nên kéo căng làm nứt ly', 'The inner face heats and expands first while the cooler outer face holds back, cracking it') },
          { text: q('Hơi nước từ ấm trà chen vào trong các khe rỗng của thuỷ tinh rồi phồng to đẩy vỡ đáy ly ra ngoài', 'Steam from the kettle squeezes into pores inside the glass and swells until the base bursts') }
        ],
        answer: 1,
        reveal: q(
          'Thuỷ tinh dẫn nhiệt kém: nước sôi làm mặt trong nóng lên và nở ra liền trong khi mặt ngoài còn mát chưa kịp nở. Hai mặt dính liền kéo căng nhau khiến ly dễ nứt.',
          'Glass conducts heat poorly: boiling water heats and expands the inner wall at once while the outer wall stays cool. Joined together, they pull hard enough to crack the glass.'
        )
      },

      explore: {
        intro: q(
          'Ly mẫu giả sử: ly thuỷ tinh thường 28 °C, rót nước 90 °C, lúc chênh nhất mặt trong nóng hơn mặt ngoài 30 °C. Đoán trước rồi xem.',
          'Supposed baseline: regular glass at 28 °C, 90 °C water poured in, peak gap between inner and outer wall is 30 °C. Guess first.'
        ),
        widget: 'p8-hot-glass/lab',
        tasks: [
          { id: 'p8gc-t1', auto: true, text: q('Mở Hai mặt ly chênh nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the gap between faces larger or smaller? Get 4 cases right on the first guess.') },
          { id: 'p8gc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8gc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào mức chênh gần như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the gap about the same, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai mặt dính liền nhưng nở lệch nhau', 'Two joined faces expanding unevenly'),
            items: [
              { svg: figPull, alt: q('Ly thuỷ tinh rót nước nóng: mặt trong viền đỏ nở trước, mặt ngoài viền xanh dương còn mát nên kéo nhau.', 'Glass with hot water: red inner wall expands first while blue outer wall stays cool and holds back.'),
                text: q('Thuỷ tinh ở **thể rắn** nóng lên thì **nở vì nhiệt**, nguội đi thì co lại.', 'Solid glass expands with heat (**thermal expansion**) and shrinks when it cools.') },
              { svg: figPull, alt: altGlass,
                text: q('Thuỷ tinh là chất **dẫn nhiệt** kém: mặt trong nóng liền, mặt ngoài còn mát vài giây.', 'Glass has poor **heat conduction**: the inner face heats fast while the outer stays cool.') },
              { svg: figPull, alt: altGlass,
                text: q('Mặt trong đòi nở, mặt ngoài chưa nở; hai mặt dính liền nên kéo căng nhau.', 'The inner face pushes outward while the cool outer face holds back, pulling the wall.') },
              { svg: figPull, alt: altGlass,
                text: q('Thuỷ tinh chịu ép giỏi nhưng chịu kéo yếu; chỗ có vết trầy nhỏ dễ nứt trước.', 'Glass resists squeezing well yet breaks easily when pulled, especially at tiny scratches.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cú đập của dòng nước làm bể ly? Không: nguyên nhân là hai mặt thành ly nở lệch nhau chứ không phải cú đập của nước.', 'Does the splash force break the glass? No: uneven wall expansion cracks it, not the impact of pouring.') },
          {
            type: 'check',
            question: mc('p8gc-c1', 'explain',
              q('Giả sử có hai ly cùng loại thuỷ tinh ở 28 °C, thợ rót cùng lượng trà 90 °C: ly đáy dày 9 mm nứt, ly mỏng 2 mm còn nguyên. Vì sao?',
                'Suppose two glasses of the same glass start at 28 °C and receive 90 °C tea: the 9 mm thick one cracks while the 2 mm thin one stays intact. Why?'),
              [
                [q('Ly mỏng 2 mm chứa được ít trà nóng hơn ly dày nhiều nên nước bên trong nguội đi ngay lập tức', 'The 2 mm thin glass holds far less hot tea than the thick one so the water cools completely at once'),
                  q('Đề đã cho rót cùng một lượng trà 90 °C — nhiệt đi qua thành dày 9 mm so với 2 mm mất bao lâu hơn?', 'Both got the same amount of 90 °C tea—how does heat travel through 9 mm versus 2 mm of glass?')],
                [q('Thành dày 9 mm truyền nhiệt ra mặt ngoài lâu hơn nên hai mặt chênh nhau nhiều và lâu hơn', 'A 9 mm wall conducts heat to the outside more slowly, keeping both faces further apart longer'),
                  q('Thành dày cản nhiệt lâu hơn làm mặt trong và mặt ngoài lệch nhiệt độ lớn hơn và kéo nhau lâu hơn.', 'Thicker glass slows heat reaching the outside, making the temperature gap larger and longer-lasting.'), true],
                [q('Thuỷ tinh dày 9 mm có pha thêm nhiều cát hơn nên giòn gấp đôi loại thuỷ tinh mỏng 2 mm', '9 mm thick glass mixes in more sand, making it twice as brittle as 2 mm thin glass'),
                  q('Đề nêu rõ hai ly làm từ cùng một loại thuỷ tinh — khác biệt duy nhất là bề dày thành ly ảnh hưởng gì?', 'Both are made of the exact same glass—how does wall thickness change heat flow across the glass?')],
                [q('Mặt ngoài ly mỏng tiếp xúc ít không khí hơn nên giữ nhiệt tốt và không bị kéo căng', 'The thin glass outer wall touches less air so it holds heat well and never gets pulled'),
                  q('Nhiệt từ trà nóng đi từ trong ra ngoài nhanh hơn ở thành mỏng hay thành dày?', 'Does heat from hot tea reach the outside faster through a thin wall or a thick wall?')]
              ],
              q('Thuỷ tinh dẫn nhiệt kém nên thành càng dày, nhiệt đi từ mặt trong ra mặt ngoài càng lâu. Vì thế ly dày 9 mm có chênh lệch nhiệt độ giữa hai mặt lớn hơn và kéo nhau lâu hơn nên dễ nứt hơn.',
                'Because glass conducts heat poorly, a thicker 9 mm wall delays heat reaching the outside. That creates a larger, longer-lasting temperature gap between the two faces.'),
              { svg: figC1, alt: q('Ly dày 9 mm bên trái bị nứt, ly mỏng 2 mm bên phải còn nguyên, hỏi vì sao ly dày nứt trước.', 'Thick 9 mm glass cracked on left vs intact 2 mm thin glass on right, asking why thick cracks.') })
          },
          {
            type: 'chain',
            title: q('Bề dày, loại thuỷ tinh và cách giảm chênh nhiệt', 'Thickness, glass type, and reducing the gap'),
            items: [
              { svg: figRealNum, alt: q('Thử nghiệm Corning với thuỷ tinh thường: tấm dày 3,2 mm chịu chênh khoảng 65 °C, tấm dày 12,7 mm chỉ khoảng 35 °C.', 'Corning regular glass test: 3.2 mm plate handles ~65 °C gap; 12.7 mm plate handles ~35 °C.'),
                text: q('Thử tấm thuỷ tinh thường: dày 3,2 mm chịu chênh ~65 °C, dày 12,7 mm chỉ ~35 °C.', 'Regular glass tests: 3.2 mm handles ~65 °C difference, while 12.7 mm handles only ~35 °C.') },
              { svg: figHeatSafe, alt: q('So sánh độ nở: thuỷ tinh thường nở gấp khoảng 3 lần thuỷ tinh chịu nhiệt khi nóng thêm như nhau.', 'Expansion comparison: regular glass expands about 3 times as much as heat-resistant glass.'),
                text: q('Cùng nóng thêm như nhau, thuỷ tinh thường nở gấp khoảng 3 lần thuỷ tinh chịu nhiệt.', 'For the same temperature rise, regular glass expands about 3 times as much as heat-resistant glass.') },
              { svg: figSummary, alt: altGlass,
                text: q('Tráng ly bằng nước ấm trước giúp giảm **chênh lệch nhiệt độ** giữa hai mặt thành ly.', 'Rinsing the glass with warm water first cuts the **temperature difference** across the wall.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Thuỷ tinh cứng nên không nở? Có nở chứ: chỉ là nó nở rất ít tới mức mắt thường không thấy, nhưng đủ làm nứt ly.', 'Too rigid to expand? It does expand—too little for your eyes to see, yet enough to crack the glass.') },
          {
            type: 'check',
            question: mc('p8gc-c2', 'real-world',
              q('Giả sử một xưởng muốn biết đặt muỗng kim loại vào ly có làm bớt nứt không. Cách kiểm nào chắc nhất?',
                'Suppose a workshop wants to test whether putting a metal spoon in a glass cuts cracking. Which test is best?'),
              [
                [q('40 ly mới cùng loại, 20 có muỗng, 20 không, cùng nhiệt độ và nước nóng, đếm số ly nứt', '40 identical new glasses, 20 with spoons, 20 without, same temperature and water, count cracks'),
                  q('Chia hai nhóm đủ đông từ cùng loại ly, giữ giống nhiệt độ và nước, chỉ khác cái muỗng mới kết luận chắc.', 'Two matched groups of 20 identical glasses differing only by the spoon give a reliable count.'), true],
                [q('Thử rót nước sôi vào đúng một cái ly có đặt muỗng kim loại, thấy không nứt là kết luận được', 'Pour boiling water into just one glass with a metal spoon and conclude immediately once it stays intact'),
                  q('Một cái ly không nứt có thể do may mắn hoặc không có vết trầy — không có nhóm đối chứng sao chắc chắn?', 'One glass surviving could be luck—without a no-spoon control group and many glasses, can you be sure?')],
                [q('Nhóm có muỗng dùng 20 ly thành mỏng, còn nhóm không muỗng dùng 20 ly thành dày để dễ thấy', 'Give the spoon group 20 thin glasses and the no-spoon group 20 thick glasses to see clearly'),
                  q('Đổi luôn bề dày thành ly giữa hai nhóm thì sao biết đỡ nứt là nhờ muỗng hay nhờ thành mỏng?', 'Changing wall thickness between groups mixes thickness effects with the spoon’s effect.')],
                [q('Đi hỏi mười người hay pha trà ở khu phố xem họ có quen bỏ muỗng vào ly trước khi rót không', 'Ask ten local tea drinkers whether they usually put a spoon in a glass before pouring'),
                  q('Thói quen truyền miệng của mười người có thay được thí nghiệm đếm số ly nứt thực tế không?', 'Does a survey of habits replace a controlled count of cracked glasses?')]
              ],
              q('Dùng 40 ly mới cùng loại chia đôi: 20 ly có muỗng và 20 ly không muỗng, giữ cùng nhiệt độ ly và cùng nước nóng rồi đếm số ly nứt ở mỗi nhóm mới đáng tin cậy.',
                'Use 40 identical new glasses—20 with spoons, 20 without—at the same glass and water temperatures, then count how many crack in each group.'),
              { svg: figC2, alt: q('Hai ly giống nhau: ly trái có muỗng kim loại, ly phải không có muỗng, hỏi cách kiểm nào chắc nhất.', 'Two identical glasses: left with metal spoon, right without, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('KHÔNG tự thử rót nước sôi; mảnh vỡ để người lớn gói giấy báo dày. Lỡ phỏng: xả nước mát 15–20 phút, không chườm đá, gọi người lớn.', 'NEVER pour boiling water or pick up shards; adults wrap shards in thick newspaper. If scalded: cool running water for 15–20 minutes, no ice, and call an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: dẫn nhiệt kém, hai mặt nở lệch nhau, thuỷ tinh chịu kéo yếu, tráng nước ấm trước.', 'Summary of four points: slow conduction, uneven stretch, weak in pull, rinse warm first.') },
        keyPoints: [
          { svg: figPull, alt: altGlass,
            text: q('Thuỷ tinh dẫn nhiệt kém nên mặt trong nóng nở trước, kéo mặt ngoài.', 'Glass conducts slowly, so the hot inner wall expands and pulls the outside.') },
          { svg: figRealNum, alt: altGlass,
            text: q('Thành dày truyền nhiệt lâu hơn nên dễ nứt hơn thành mỏng.', 'Thicker walls delay heat flow and crack more easily than thin ones.') },
          { svg: figHeatSafe, alt: altGlass,
            text: q('Thuỷ tinh thường nở gấp ~3 lần thuỷ tinh chịu nhiệt khi nóng thêm.', 'Regular glass expands ~3 times as much as heat-resistant glass.') },
          { svg: figSummary, alt: altGlass,
            text: q('Tráng ly bằng nước ấm trước giúp giảm chênh nhiệt giữa hai mặt.', 'Rinsing with warm water first reduces the temperature gap across the wall.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Nối Sự nở vì nhiệt: chất rắn nở khi nóng, co khi lạnh; hai mặt nở lệch nhau sẽ kéo căng.', 'Links to Thermal expansion: solids expand when heated and shrink when cooled; uneven stretch pulls.') },
          { lesson: 'p8-heat-transfer', note: q('Nối Sự truyền nhiệt: thuỷ tinh là chất dẫn nhiệt kém, kim loại là chất dẫn nhiệt tốt.', 'Links to Heat transfer: glass conducts heat poorly while metals conduct heat well.') }
        ]
      },

      practice: {
        questions: [
          mc('p8gc-p1', 'connect',
            q('Nối Truyền nhiệt: vì sao đặt cái muỗng kim loại trong ly rồi rót nước nóng chảy lên muỗng thì ly đỡ nứt hơn?',
              'Link to Heat transfer: why does placing a metal spoon in a glass and pouring hot water onto it reduce cracking?'),
            [
              [q('Cái muỗng nặng đè chặt đáy ly xuống mặt bàn nên ngăn không cho đáy ly bật tách lên', 'The heavy metal spoon presses the glass base firmly onto the table so it cannot lift upward and split'),
                q('Muỗng nhẹ hơn cả ly nước. Nghĩ lại: dòng nước chạm vào cái gì trước khi chạm thành ly?', 'A spoon weighs less than the water. Think again: what does the stream touch before the wall?')],
              [q('Muỗng kim loại chắn hết hơi nước bay lên nên nước trong ly không bị nóng quá mức', 'The metal spoon blocks rising steam so the water inside never gets too hot'),
                q('Hơi nước bay lên trên không làm nứt đáy ly — cái muỗng làm thay đổi nhiệt độ dòng nước đầu thế nào?', 'Rising steam does not crack the base—what does the metal spoon absorb from the first splash of hot water?')],
              [q('Kim loại dẫn nhiệt tốt, hút bớt nhiệt dòng nước đầu giúp thành ly nóng lên từ từ hơn', 'Metal conducts heat well, absorbing heat from the first splash so the glass warms more gradually'),
                q('Muỗng kim loại dẫn nhiệt nhanh, nhận bớt nhiệt từ dòng nước đầu nên mặt trong ly nóng lên dịu hơn.', 'A metal spoon conducts heat rapidly, taking heat from the first splash so the inner glass warms gently.'), true],
              [q('Muỗng kim loại làm mặt ngoài ly nóng ngay lập tức trước cả khi nước chạm vào mặt trong', 'The metal spoon heats the outer wall instantly before water even touches the inner wall'),
                q('Muỗng đặt bên trong ly chứ không chạm mặt ngoài — nó nhận nhiệt trực tiếp từ đâu?', 'The spoon sits inside the glass, not outside—what does it cool slightly first?')]
            ],
            q('Kim loại là chất dẫn nhiệt tốt. Khi nước nóng chảy lên muỗng, muỗng hút bớt một phần nhiệt của dòng nước đầu, giúp thành ly nóng lên từ từ hơn và giảm chênh lệch giữa hai mặt.',
              'Metal is a good heat conductor. Pouring onto the spoon lets it absorb heat from the first splash, so the glass wall warms more gradually with a smaller temperature gap.'),
            { svg: figP1, alt: q('Ly thuỷ tinh có muỗng kim loại và mũi tên rót nước nóng chảy lên muỗng, hỏi sao ly đỡ nứt.', 'Glass with a metal spoon and arrow pouring hot water onto it, asking why cracking is less likely.') }),
          mc('p8gc-p2', 'find-error',
            q('Bạn Đạt nói: "Ly nứt vì nước nặng đè bể đáy; rót từng ấy nước lạnh thì cũng nứt y vậy." Đạt sai ở đâu?',
              'Dat says: "The glass cracked because heavy water crushed the base; pouring the same amount of cold water would crack it too." Where is Dat wrong?'),
            [
              [q('Nước nóng nặng hơn nước lạnh rất nhiều nên chỉ nước nóng mới đè thủng nổi đáy ly', 'Hot water is far heavier than cold water so only boiling hot water can crush and break the glass base'),
                q('Cùng một lượng nước thì nặng gần như nhau. Vậy giữa hai lần rót còn điều gì khác?', 'The same amount of water weighs nearly the same. So what else differs between the two pours?')],
              [q('Nước lạnh sẽ đóng băng đáy ly lại khiến ly cứng hơn nên rót nước lạnh mới không nứt', 'Cold water freezes the glass base harder so pouring cold water cannot crack it'),
                q('Nước mát bình thường không đóng băng — vì sao rót nước mát cùng lượng vào ly thì ly vẫn nguyên vẹn?', 'Cool tap water does not freeze—why does the same weight of cool water leave the glass intact?')],
              [q('Đáy ly chịu ép kém hơn chịu kéo nên chỉ cần rót ít nước đi một nửa là hết nứt ngay', 'The glass base resists squeezing poorly so pouring half as much water prevents cracking'),
                q('Rót nửa ly nước sôi, có khi ly vẫn nứt. Vậy sức nặng có phải là thủ phạm không?', 'Half a glass of boiling water can still crack it. So is weight really the culprit?')],
              [q('Cùng lượng nước lạnh ly không nứt; ly nứt do mặt trong và ngoài nóng lệch, nở kéo nhau', 'The same amount of cold water will not crack it; uneven heating and expansion between faces does'),
                q('Ly chịu được sức nặng lượng nước đó dễ dàng; nó nứt vì mặt trong nóng nở trước kéo mặt ngoài.', 'The glass easily holds that weight of cold water; it cracks because uneven heating makes the faces pull.'), true]
            ],
            q('Rót cùng lượng nước lạnh thì ly không hề nứt vì thuỷ tinh chịu ép rất tốt. Ly nứt là do nước sôi làm mặt trong nóng lên và nở trước trong khi mặt ngoài còn mát, kéo căng thành ly.',
              'The same amount of cold water will not crack the glass because glass handles weight well. It cracks because hot water expands the inner wall while the outer wall is still cool.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Đạt bảo nước nặng đè bể đáy ly, hỏi Đạt sai ở đâu.', 'Box quoting Dat claiming heavy water crushed the glass, asking where Dat is wrong.') }),
          mc('p8gc-p3', 'what-if',
            q('Giả sử cái ly vừa đựng trà nóng, còn nóng rẫy, có người đổ ngay nước đá vào. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose a glass still scalding hot from tea suddenly has ice water poured into it. What likely happens and why?'),
            [
              [q('Ly vẫn dễ nứt vì mặt trong co lại trước khi mặt ngoài còn nở, hai mặt lại kéo nhau', 'The glass still risks cracking as the inner face shrinks first while the outer stays expanded'),
                q('Mặt trong gặp nước đá co lại liền trong khi mặt ngoài còn nóng nở, tạo lực kéo mạnh dễ làm nứt ly.', 'Ice water shrinks the inner wall at once while the hot outer wall stays expanded, pulling hard enough to crack it.'), true],
              [q('Ly hoàn toàn an toàn vì nước đá chỉ làm thuỷ tinh co lại chứ không bao giờ làm nứt ly', 'The glass stays totally safe because ice water only shrinks glass and never cracks it'),
                q('Nước đá chạm mặt nào trước? Lúc ấy mặt kia đang ra sao?', 'Which face does the ice water touch first? What state is the other face in then?')],
              [q('Nước đá làm mặt ngoài nguội trước mặt trong nên cả hai mặt co lại đều tăm tắp cùng lúc', 'Ice water cools the outer wall before the inner wall so both faces shrink evenly together'),
                q('Nước đá đổ vào bên trong ly thì chạm mặt nào trước, và thuỷ tinh dẫn nhiệt nhanh hay chậm?', 'Which face does ice water touch first, and does glass conduct heat fast or slowly?')],
              [q('Ly sẽ mềm dẻo ra hơn nhờ chuyển từ nóng sang lạnh đột ngột như cách thợ rèn tôi thép', 'The glass turns tougher and flexible from rapid cooling just like blacksmiths quench steel'),
                q('Thuỷ tinh có dẻo như kim loại hay giòn và chịu kéo kém khi hai mặt chênh nhiệt mạnh?', 'Is glass flexible like metal, or brittle and weak in tension under a sudden temperature gap?')]
            ],
            q('Ly vẫn rất dễ nứt. Nước đá làm mặt trong nguội và co lại trước trong khi mặt ngoài vẫn còn nóng và nở, khiến hai mặt dính liền kéo căng nhau mạnh.',
              'The glass still risks cracking. Ice water chills and shrinks the inner face while the outer face stays hot and expanded, pulling the joined walls apart.'),
            { svg: figP3, alt: q('Ly đang nóng rẫy bên trái được đổ nước đá vào bên phải, hỏi chuyện gì dễ xảy ra.', 'Hot glass on left receiving ice water on right, asking what likely happens.') }),
          {
            id: 'p8gc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Mỗi mét thuỷ tinh thường nóng thêm 100 °C thì dài thêm 0,9 mm. Giả sử vòng ly dài 0,2 m; mặt trong nóng thêm 60 °C, mặt ngoài 10 °C. Hai mặt nở lệch bao nhiêu milimét?',
              'Each metre of regular glass lengthens 0.9 mm per 100 °C rise. Suppose a glass ring is 0.2 m around; the inner wall warms 60 °C while the outer warms 10 °C. By how many mm do they differ?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi vòng 0,2 m, 0,9 mm/100 °C, trong +60 °C, ngoài +10 °C, hỏi nở lệch bao nhiêu mm.', 'Box showing 0.2 m ring, 0.9 mm/100 °C, inner +60 °C, outer +10 °C, asking difference in mm.') },
            answer: 0.09, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 0.108, feedback: q('0,108 mm là độ nở của riêng mặt trong (+60 °C) — con đã trừ đi phần mặt ngoài cũng nóng thêm 10 °C chưa?', '0.108 mm is the inner wall’s expansion alone (+60 °C)—did you subtract the outer wall’s +10 °C rise?') },
              { value: 0.45, feedback: q('0,45 mm là tính cho vòng dài 1 m — vòng quanh thành ly này chỉ dài 0,2 m thì phải nhân thêm mấy?', '0.45 mm is for a full 1 m ring—this glass ring is only 0.2 m around, so what should you multiply by?') },
              { value: 0.126, feedback: q('Con đang cộng 60 °C với 10 °C — muốn tìm độ nở lệch giữa hai mặt thì phải cộng hay trừ hai mức tăng nhiệt?', 'You added 60 °C and 10 °C—to find the difference between two faces, do you add or subtract their rises?') }
            ],
            wrongFeedback: q('Chưa khớp. Con ghi riêng độ nở của mặt trong và của mặt ngoài. Hai số ấy lệch nhau bao nhiêu?', 'Not matching yet. Write the expansion of each face separately. How far apart are the two numbers?'),
            hint: q('Vòng ly chỉ dài 0,2 m. Nóng thêm 100 °C thì vòng này dài thêm bao nhiêu milimét?', 'The ring is only 0.2 m long. How many millimetres would it grow for a 100 °C rise?'),
            explain: q('Độ chênh tăng nhiệt: 60 − 10 = 50 °C (bằng 0,5 lần 100 °C). Độ nở lệch nhau: 0,2 × 0,9 × 0,5 = 0,09 mm.',
              'Temperature rise gap: 60 − 10 = 50 °C (0.5 of 100 °C). Expansion difference: 0.2 × 0.9 × 0.5 = 0.09 mm.')
          },
          {
            id: 'p8gc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc rót nước sôi tới khi ly nứt cái tách.',
              'Put the 5 stages from pouring boiling water to the glass cracking in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Nước sôi chạm mặt trong ly', 'Boiling water touches the inner glass wall') },
              { text: q('Mặt trong nóng lên và đòi nở', 'The inner face heats up and tries to expand') },
              { text: q('Mặt ngoài còn mát nên bị kéo căng', 'The cooler outer face gets pulled tight') },
              { text: q('Một vết trầy nhỏ ở mặt ngoài toác ra', 'A tiny scratch on the outer face opens up') },
              { text: q('Đường nứt chạy vòng ly và nghe cái tách', 'A crack races round the glass with a snap') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: phải có chuyện gì xảy ra trước thì chặng này mới có được?', 'Not the right order yet. For each stage, ask: what must have happened before it could happen?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước sôi chạm mặt trong -> mặt trong nóng nở -> mặt ngoài còn mát bị kéo căng -> vết trầy nhỏ toác ra -> đường nứt chạy vòng ly nghe cái tách.',
              'Boiling water hits inner wall -> inner expands -> cool outer wall is pulled -> tiny scratch opens -> crack runs round with a snap.')
          },
          mc('p8gc-p6', 'real-world',
            q('Bảng bốn ly thuỷ tinh thường giả sử cho quán trà: cần thành dày không quá 4 mm và ly đã ấm ít nhất 40 °C lúc sắp rót. Chọn ly nào?',
              'Table of four supposed regular glasses for a tea shop: need wall at most 4 mm thick and glass warmed to at least 40 °C before pouring. Which glass?'),
            [
              [q('Ly A, vì thành mỏng chỉ 2 mm là mỏng nhất bảng', 'Glass A, because its 2 mm wall is the thinnest in the table'),
                q('Ly A mỏng 2 mm đạt, nhưng đang lạnh 8 °C có đạt mức ít nhất 40 °C không?', 'Glass A passes the 4 mm rule, yet does 8 °C meet at least 40 °C?')],
              [q('Ly B, vì lúc sắp rót ly đã ấm sẵn tới 45 °C', 'Glass B, because it is already warmed to 45 °C before pouring'),
                q('Ly B ấm 45 °C đạt, nhưng thành dày 9 mm có nằm trong mức không quá 4 mm không?', 'Glass B passes the 40 °C rule, yet does a 9 mm wall meet at most 4 mm?')],
              [q('Ly C, vì thành dày 3 mm đạt mức và đã ấm sẵn 48 °C', 'Glass C, because its wall is 3 mm thick and warmed to 48 °C'),
                q('Ly C đạt cả hai điều kiện: thành dày 3 mm (≤ 4 mm) và nhiệt độ 48 °C (≥ 40 °C).', 'Glass C meets both rules: 3 mm wall (≤ 4 mm) and 48 °C start (≥ 40 °C).'), true],
              [q('Ly D, vì thành dày 10 mm rất cứng cáp và mát 12 °C', 'Glass D, because its 10 mm wall feels sturdy and cool at 12 °C'),
                q('So cả 10 mm và 12 °C của Ly D với mức ≤ 4 mm và ≥ 40 °C xem có đạt mục nào không?', 'Check 10 mm and 12 °C for Glass D against ≤ 4 mm and ≥ 40 °C—does either pass?')]
            ],
            q('Chỉ Ly C đạt cả hai yêu cầu: thành dày 3 mm (≤ 4 mm) và đã ấm 48 °C (≥ 40 °C). Ly A quá lạnh (8 °C), Ly B quá dày (9 mm), Ly D không đạt cả hai.',
              'Only Glass C passes both rules: 3 mm wall (≤ 4 mm) and 48 °C start (≥ 40 °C). A is too cold (8 °C), B is too thick (9 mm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn ly giả sử: A 2 mm 8 °C; B 9 mm 45 °C; C 3 mm 48 °C; D 10 mm 12 °C.', 'Table of four supposed glasses: A 2 & 8; B 9 & 45; C 3 & 48; D 10 & 12.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử quanh chuyện ly thuỷ tinh: hai quán trà khác số ly nứt, so tốc độ ấm thành ly bằng nước ấm 40 °C và lời em nhỏ đòi rót nước sôi.',
          'Three supposed glass cases: two tea shops with different breakage, comparing wall warming with 40 °C water, and a child wanting to pour boiling water.'
        ),
        questions: [
          mc('p8gc-a1', 'real-world',
            q('Giả sử hai quán dùng cùng loại ly và trà 92 °C: quán trái cất ly trong tủ mát rồi lấy rót liền, tuần nứt 7 ly; quán phải để kệ không nứt cái nào. Nghi gì, kiểm sao?',
              'Suppose two shops use the same glasses and 92 °C tea: the left chills glasses in a fridge before pouring and cracks 7 a week; the right uses shelf glasses with zero cracks. Suspect and test?'),
            [
              [q('Nghi bàn quán trái bị nghiêng nên trà dồn một bên; chỉ cần kê lại chân bàn rồi dùng tiếp', 'Suspect the left shop’s table tilts so tea pools on one side; just level the table and continue'),
                q('Bàn nghiêng có làm ly nứt cái tách không? Đọc lại đề: trước khi rót, hai quán làm gì khác nhau?', 'Would a tilted table crack a glass? Read again: what do the shops do differently before pouring?')],
              [q('Nghi ly quá lạnh gây chênh lớn; để ly ngoài kệ một tuần, giữ nguyên thứ khác, đếm lại ly nứt', 'Suspect cold glasses widen the gap; keep them on a shelf one week, hold all else equal, recount cracks'),
                q('Chỉ đổi chỗ cất ly từ tủ mát ra kệ trong một tuần và đếm lại số ly nứt sẽ kiểm chứng rõ nguyên nhân.', 'Moving glasses from fridge to shelf for one week while keeping everything else constant directly tests the cause.'), true],
              [q('Nghi quán trái pha trà đậm hơn; đổi sang hãng trà khác và vẫn lấy ly từ tủ mát ra rót', 'Suspect the left shop brews stronger tea; switch tea brands while still chilling the glasses'),
                q('Màu hay vị trà đậm nhạt có làm đổi chênh lệch nhiệt độ giữa mặt trong và mặt ngoài ly không?', 'Does tea strength change the temperature gap between the inner and outer walls of a chilled glass?')],
              [q('Nghi lô ly quán trái bị lỗi; vứt sạch ly cũ mua ly đáy dày hơn cất vào tủ mát cho chắc', 'Suspect a faulty batch; buy thicker-bottom glasses and keep storing them in the fridge'),
                q('Đổi sang ly dày hơn mà vẫn để tủ mát sẽ làm chênh nhiệt giảm đi hay còn lớn hơn nữa?', 'Would switching to thicker glasses while still chilling them shrink or worsen the temperature gap?')]
            ],
            q('Nghi ly lấy từ tủ mát quá lạnh khiến hai mặt chênh lệch nhiệt độ quá lớn khi gặp trà 92 °C. Kiểm bằng cách để ly ngoài kệ một tuần, giữ nguyên mọi thứ khác rồi đếm lại số ly nứt.',
              'Suspect chilled glasses create too large a temperature gap with 92 °C tea. Test by storing glasses on a shelf for a week, keeping everything else unchanged, and recounting cracks.'),
            { svg: figA1, alt: q('Quán trái lấy ly từ tủ mát bị nứt, quán phải để ly ngoài kệ không nứt, hỏi nghi gì kiểm sao.', 'Left shop chilled glass cracked vs right shop shelf glass intact, asking what to suspect and test.') }),
          mc('p8gc-a2', 'real-world',
            q('Giả sử nhóm con muốn biết ly dày hay ly mỏng thì mặt ngoài ấm lên mau hơn, chỉ dùng nước ấm 40 °C. So sao cho công bằng?',
              'Suppose your group wants to test whether a thick or thin glass warms faster on the outside using only 40 °C warm water. How do you compare fairly?'),
            [
              [q('Rót nước 40 °C vào ly mỏng và nước 70 °C vào ly dày rồi sờ tay xem ly nào ấm trước', 'Pour 40 °C water into the thin glass and 70 °C into the thick one, then feel which warms first'),
                q('Đổi luôn nhiệt độ nước giữa hai ly thì sao so công bằng được tốc độ truyền nhiệt qua thành dày và mỏng?', 'Using different water temperatures ruins a fair comparison between thick and thin walls.')],
              [q('Dùng một ly thuỷ tinh dày và một ly inox mỏng, rót cùng nước 40 °C rồi đo sau một phút', 'Use one thick glass and one thin steel cup, pour 40 °C water, and check after one minute'),
                q('Khác luôn cả chất liệu (thuỷ tinh với inox) thì sao tách riêng được ảnh hưởng của bề dày thành ly?', 'Mixing glass and steel changes the material, not just wall thickness.')],
              [q('Chỉ rót nước ấm 40 °C vào cái ly dày rồi bấm đồng hồ xem mấy giây mặt ngoài ấm lên', 'Pour 40 °C water into only the thick glass and time how many seconds the outside takes to warm'),
                q('Không đo song song với cái ly mỏng ở cùng điều kiện thì lấy gì so xem cái nào nhanh hơn?', 'Without timing a thin glass under matching conditions, what can you compare against?')],
              [q('Cùng loại, cỡ, nhiệt phòng, lượng nước 40 °C; đo nhiệt kế cùng chỗ mỗi 10 giây, lặp 3 lần', 'Same glass, size, start temp, 40 °C water; read taped thermometers every 10 s, 3 trials'),
                q('Giữ giống chất liệu, cỡ ly, nhiệt phòng, lượng nước và vị trí đo, đọc đều mỗi 10 giây và lặp 3 lần mới công bằng.', 'Matching material, size, starting temp, water volume, and thermometer height over 3 trials is fair.'), true]
            ],
            q('So công bằng cần hai ly cùng loại thuỷ tinh, cùng cỡ, cùng nhiệt độ phòng, rót cùng lượng nước ấm 40 °C; dán nhiệt kế cùng độ cao mặt ngoài, đọc mỗi 10 giây và làm lặp lại 3 lần.',
              'Use the same glass type, size, room temperature, and volume of 40 °C water; tape thermometers at the same outer height, log readings every 10 s, and repeat 3 times.'),
            { svg: figA2, alt: q('Ly dày bên trái và ly mỏng bên phải cùng dùng nước ấm 40 °C, hỏi so sao cho công bằng.', 'Thick glass on left and thin glass on right both with 40 °C warm water, asking how to compare fairly.') }),
          {
            id: 'p8gc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Ly này dày cui, chắc lắm, để em rót nước sôi vô cho!" Con trả lời em thế nào?',
              'A younger child says: "This glass is super thick and strong—let me pour boiling water in!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi rót nước sôi vào ly dày, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to pour boiling water into a thick glass, asking how you reply.') },
            points: [
              q('Ly dày không phải chịu nóng giỏi hơn; thành dày dễ chênh nhiệt và nứt hơn.', 'A thick glass is not more heat-proof; thick walls crack more easily from uneven heat.'),
              q('Nước sôi rất dễ bỏng nên phải để người lớn rót, em không tự rót.', 'Boiling water scalds easily, so adults must pour it instead of children.'),
              q('Nên tráng ly bằng nước ấm trước, hoặc dùng ly sứ hay ly chịu nhiệt.', 'Rinse the glass with warm water first, or pick a ceramic or heat-resistant mug.')
            ],
            model: q(
              'Khoan đã em ơi! Ly dày không có nghĩa là chịu nóng giỏi đâu, thành dày thậm chí dễ nứt hơn khi gặp nước sôi. Nước sôi dễ bỏng nên để người lớn rót nhé; trước khi rót nhớ tráng ly bằng nước ấm, hay đổi sang ly sứ, ly chịu nhiệt cho an toàn.',
              'Hold on! Thick glass does not handle heat better—thick walls can crack even more easily with boiling water. Boiling water scalds, so let an adult pour; rinse the glass with warm water first or use a ceramic or heat-resistant cup.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: ly dày không chịu nóng giỏi hơn; nước sôi để người lớn rót tránh bỏng; tráng nước ấm trước hoặc dùng ly sứ, ly chịu nhiệt.',
              'A strong reply covers three points: thick glass is not more heat-resistant, adults must pour boiling water, and prewarming or using ceramic/heat-resistant cups is safer.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng nước sôi): cùng người lớn lấy một li sứ dày và một li nhựa hay thuỷ tinh mỏng, rót nước ấm khoảng 40 °C (sờ thấy ấm như nước tắm); áp tay ngoài thành li lúc 5, 15, 30, 60 giây, ghi li nào ấm tới tay trước; viết 2 câu nối điều đó với cái ly nứt của dì Hai.',
          'At-home task (no boiling water): with an adult, take one thick ceramic mug and one thin plastic or glass cup, pour ~40 °C warm water (bath-warm); touch the outer wall at 5, 15, 30, and 60 s, noting which warms your hand first; write 2 sentences linking this to Aunt Hai’s cracked glass.'
        )
      },

      review: {
        cards: [
          { id: 'p8gc-r1', front: q('Vì sao rót nước sôi vào ly thuỷ tinh có khi nghe cái tách rồi nứt?', 'Why can pouring boiling water into a glass make it crack?'),
            back: q('Thuỷ tinh dẫn nhiệt kém: mặt trong nóng nở trước, mặt ngoài còn mát chưa nở nên kéo căng nhau, dễ nứt ở chỗ có vết trầy.', 'Glass conducts heat poorly: the hot inner wall expands first while the cool outer wall holds back, pulling until a scratch cracks.') },
          { id: 'p8gc-r2', front: q('Vì sao ly thuỷ tinh thành dày thường dễ nứt hơn ly thành mỏng khi gặp nước nóng?', 'Why do thick glass walls tend to crack more easily than thin ones?'),
            back: q('Thành càng dày thì nhiệt truyền từ mặt trong ra mặt ngoài càng lâu, nên hai mặt chênh lệch nhiệt độ lớn hơn và kéo nhau lâu hơn.', 'Thicker walls delay heat reaching the outside, making the temperature gap between inner and outer faces larger and longer-lasting.') },
          { id: 'p8gc-r3', front: q('Thuỷ tinh chịu nhiệt khác thuỷ tinh thường ở điểm nào?', 'How does heat-resistant glass differ from regular glass?'),
            back: q('Cùng nóng thêm như nhau, thuỷ tinh chịu nhiệt nở ít hơn nhiều (chỉ bằng khoảng một phần ba thuỷ tinh thường) nên ít bị kéo lệch.', 'For the same temperature rise, heat-resistant glass expands about a third as much as regular glass, reducing pull.') },
          { id: 'p8gc-r4', front: q('Tráng ly bằng nước ấm trước khi rót trà nóng giúp ích gì?', 'How does rinsing a glass with warm water before pouring hot tea help?'),
            back: q('Làm ấm sẵn cả hai mặt thành ly giúp giảm chênh lệch nhiệt độ khi gặp nước nóng, nên hai mặt đỡ kéo nhau mạnh.', 'Prewarming both wall faces reduces the temperature gap when hot tea arrives, cutting uneven pulling.') },
          { id: 'p8gc-r5', front: q('Cần giữ quy tắc an toàn nào với nước sôi và ly thuỷ tinh bị nứt?', 'What safety rules apply to boiling water and cracked glasses?'),
            back: q('Không tự thử rót nước sôi vào ly; nước sôi và mảnh vỡ để người lớn xử lí; ly nứt hay mẻ phải gói giấy báo dày trước khi bỏ rác.', 'Never test with boiling water yourself; let adults handle boiling water and shards; wrap cracked glasses in thick newspaper before binning.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
