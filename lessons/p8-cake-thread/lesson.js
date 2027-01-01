/* Lesson: p8-cake-thread — Cắt bánh tét bằng sợi chỉ: sao gọn hơn dao? /
 * Slicing rice cake with thread: why neater than a knife?
 * Bài mở rộng phần Áp suất (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-bx-why: p8bx-c1 p8bx-p1 p8bx-p2 p8bx-p3 p8bx-a1
 * - p8-bx-act: p8bx-c2 p8bx-p4 p8bx-p5 p8bx-p6 p8bx-a2 p8bx-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Goh, Charalambides, Williams (2004), Engineering Fracture Mechanics, https://doi.org/10.1016/j.engfracmech.2004.07.015 [trích]:
 *   cắt phô mai bằng dây kim loại rộng 0,25 tới 2 mm; dây làm lún bề mặt trước, sau đó lực cắt giữ gần như không đổi.
 * - Kamyab, Chakrabarti, Williams (1998), Journal of Materials Science, https://doi.org/10.1023/a:1017517332112
 *   [trích lại qua bài tổng quan https://arxiv.org/abs/2409.02665]: dây càng to thì lực cắt càng lớn.
 * - Witt và cộng sự (2019), https://doi.org/10.1155/2019/5429093 [trích]:
 *   cắt bằng dây hay dùng cho món mà ma sát tăng nhanh khi mặt chạm rộng ra.
 * - EmyeuKH, https://www.youtube.com/watch?v=r98yOgwqXHU [xem]:
 *   dao sắc và dao cùn cùng một lực tay; áp lực vuông góc với mặt bị ép; áp suất bằng F chia S.
 * - Learn with AthuTeerthu, https://www.youtube.com/watch?v=V6_xQMgPQ0M [xem]:
 *   áp suất bằng lực chia diện tích; lưỡi dao mỏng nên cắt dễ.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo cắt phô mai 0,25–2 mm có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện nếp để tủ lạnh cứng lại (a1) và nhúng nước cho dao bớt dính (trò 2) là kinh nghiệm bếp, chưa có nguồn đo riêng trên bánh tét. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', LEAF = '#22c55e', RICE = '#fef3c7', BEAN = '#facc15',
    WOOD = '#92400e', ORANGE = '#ea580c', BLADE = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|mm|cm|m²|m|N|ngày|khoanh|vòng|câu|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|mm|cm|m²|m|N|days?|slices?|loops?|sentences?|boxes?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || ORANGE, w || 3.4); }

  function cakeRoll(x, y, withThread) {
    var s = rect(x, y, 86, 56, LEAF, GREEN, 1.5, 8) +
      rect(x + 86, y, 92, 56, RICE, '#d97706', 1.5, 8) +
      dot(x + 178, y + 28, 28, RICE, '#d97706') +
      dot(x + 178, y + 28, 14, BEAN, '#ca8a04');
    if (withThread) {
      s += path('M' + (x + 132) + ',' + (y - 16) + ' V' + (y + 72), RED, 2.6) +
        go(x + 132, y - 22, x + 132, y - 2, ORANGE, 2.6);
    }
    return s;
  }

  function knifeBar(x, y) {
    return rect(x, y, 86, 18, BLADE, LINE, 1.5, 3) +
      rect(x + 86, y + 2, 36, 14, WOOD, INK, 1.4, 3);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    cakeRoll(52, 42, true) +
    dot(324, 70, 26, RICE, '#d97706') +
    dot(324, 70, 12, BEAN, '#ca8a04') +
    lab(200, 152, 'sao sợi chỉ cắt gọn hơn?', 'why does thread slice neater?', RED, 22) +
    same(200, 198, '?', RED, 26),
    224
  );

  var figSoft = card(
    cakeRoll(98, 42, false) +
    go(228, 18, 228, 40, ORANGE, 3.2) +
    lab(200, 144, 'nếp mềm, dẻo, dễ bám dính', 'rice is soft, chewy, sticky', INK, 22),
    188
  );

  var figPressure = card(
    rect(68, 54, 264, 52, RICE, '#d97706', 1.6, 8) +
    path('M200,26 V112', RED, 2.8) +
    go(200, 14, 200, 50, ORANGE, 3.4) +
    lab(200, 148, 'áp suất = áp lực / diện tích', 'pressure = force / area', BLUE, 22),
    190
  );

  var figWire = card(
    rect(34, 46, 120, 56, '#fde68a', '#ca8a04', 1.6, 6) +
    path('M94,30 V114', RED, 2.4) +
    rect(244, 46, 120, 56, '#d6a373', WOOD, 1.6, 6) +
    path('M232,102 H376', RED, 2.4) +
    lab(94, 142, 'phô mai', 'cheese', INK, 22) +
    lab(304, 142, 'đất sét', 'clay', INK, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Thử cắt phô mai ở London', 'Cheese-wire test in London', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Dây kim loại dày 0,25–2 mm', 'Metal wire 0.25–2 mm wide', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Dây lún trước khi tách', 'Wire indents before slicing', RED, 22),
    208
  );

  var figSummary = card(
    cakeRoll(52, 26, true) +
    dot(324, 54, 24, RICE, '#d97706') +
    dot(324, 54, 11, BEAN, '#ca8a04') +
    path('M200,118 V226', '#cbd5e1', 2) +
    lab(100, 144, 'dải ép hẹp', 'tiny strip', INK, 22) +
    lab(300, 144, 'áp suất lớn', 'high pressure', BLUE, 22) +
    lab(100, 196, 'ôm sát bánh', 'hugs cake', GREEN, 22) +
    lab(300, 196, 'chỉ sạch, êm', 'clean & safe', RED, 22),
    240
  );

  var figC1 = card(
    rect(24, 24, 152, 92, '#ffffff', LINE, 1.6, 8) +
    dot(100, 70, 28, RICE, '#d97706') + dot(100, 70, 13, BEAN, '#ca8a04') +
    path('M100,34 V106', RED, 2.4) +
    rect(224, 24, 152, 92, '#ffffff', LINE, 1.6, 8) +
    knifeBar(240, 62) +
    lab(100, 146, 'trái: sợi chỉ', 'left: thread', RED, 22) +
    lab(300, 146, 'phải: dao bén', 'right: knife', INK, 22) +
    lab(200, 198, 'vì sao dao kéo méo bánh?', 'why does knife distort cake?', RED, 22),
    236
  );

  var figC2 = card(
    cakeRoll(98, 34, true) +
    lab(200, 146, 'muốn khoanh tròn, không bẹp', 'want round, unsquished slice', INK, 22) +
    lab(200, 196, 'cách dùng chỉ nào hợp nhất?', 'which thread method fits?', RED, 22),
    234
  );

  var figP1 = card(
    rect(18, 26, 168, 92, '#ffffff', LINE, 1.6, 8) +
    path('M44,72 H160', RED, 2.4) +
    rect(214, 26, 168, 92, '#ffffff', LINE, 1.6, 8) +
    rect(236, 48, 18, 48, WOOD, INK, 1.4, 4) +
    rect(342, 48, 18, 48, WOOD, INK, 1.4, 4) +
    path('M254,72 H342', RED, 2.4) +
    lab(102, 146, 'chỉ trần', 'bare thread', RED, 22) +
    lab(298, 146, 'cột que tre', 'tied to sticks', BLUE, 22) +
    lab(200, 198, 'cùng lực, sao que tre êm?', 'same pull, why comfy?', RED, 22),
    236
  );

  var figP2 = card(
    rect(12, 18, 376, 126, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Chỉ mềm xèo sao cắt được;', 'Soft thread cannot cut;', INK, 22) +
    lab(200, 102, 'vật cắt phải cứng hơn!', 'cutter must be harder!', INK, 22) +
    lab(200, 184, 'Bạn Quân nhầm ở đâu?', 'Where is Quan wrong?', RED, 22),
    224
  );

  var figP3 = card(
    cakeRoll(98, 36, false) +
    rect(222, 18, 20, 92, '#fb7185', RED, 1.4, 3) +
    lab(200, 146, 'dải vải rộng 1 cm', '1 cm wide fabric ribbon', RED, 22) +
    lab(200, 196, 'đòn bánh sẽ ra sao?', 'what happens to the cake?', RED, 22),
    234
  );

  var figP4 = card(
    rect(10, 16, 380, 146, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Dài 5 cm · rộng 0,4 mm', '5 cm long · 0.4 mm wide', INK, 22) +
    lab(200, 110, 'Áp lực ép xuống 6 N', 'Normal force 6 N', BLUE, 22) +
    lab(200, 194, 'Áp suất bao nhiêu kPa?', 'Pressure in kPa?', RED, 22),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += S.arrow(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '0,2', '12'],
      ['B', '1,5', '90'],
      ['C', '0,4', '45'],
      ['D', '0,8', '25']
    ];
    var s = lab(56, 28, 'Loại', 'Type', SLATE, 22) +
      lab(176, 28, 'Rộng (mm)', 'Width (mm)', SLATE, 22) +
      lab(314, 28, 'Chịu (N)', 'Max (N)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-type="' + r[0] + '" data-w="' + r[1] + '" data-f="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(176, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 0,5 mm và ≥ 30 N: ?', '≤ 0.5 mm & ≥ 30 N: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(14, 24, 172, 92, '#ffffff', LINE, 1.6, 8) +
    rect(214, 24, 172, 92, '#ffffff', LINE, 1.6, 8) +
    lab(100, 68, 'trái: bếp', 'left: kitchen', INK, 22) +
    lab(300, 68, 'phải: lạnh', 'right: fridge', BLUE, 22) +
    lab(200, 148, 'đòn phải đứt chỉ giữa chừng', 'right snaps the thread', RED, 22) +
    lab(200, 198, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    236
  );

  var figA2 = card(
    rect(24, 24, 156, 106, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 106, '#ffffff', LINE, 1.8, 8) +
    lab(102, 84, 'chỉ nhỏ', 'thin thread', INK, 22) +
    lab(298, 84, 'chỉ to', 'thick cord', INK, 22) +
    lab(200, 182, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    224
  );

  var figA3 = card(
    rect(20, 18, 360, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Cắt chỉ mất công quá,', 'Thread takes too long,', INK, 22) +
    lab(200, 104, 'lấy dao phay chặt cho lẹ!', 'chop with a cleaver!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altCake = q('Đòn bánh tét nằm ngang có nửa vỏ lá xanh, nửa lột lộ nếp màu kem và nhân vàng ở mặt cắt, kèm sợi chỉ đỏ.', 'Horizontal rice cake with green leaf wrap, peeled cream sticky rice, yellow filling, and thin red thread.');
  var altPress = q('Sợi chỉ đỏ mảnh ép vuông góc xuống mặt nếp kèm mũi tên lực cam và công thức áp suất bằng áp lực chia diện tích.', 'Thin red thread pressing down onto sticky rice with orange force arrow and pressure formula.');
  var altWire = q('Khối phô mai vàng và khối đất sét nâu đều được cắt bằng sợi dây đỏ kéo căng.', 'Yellow cheese block and brown clay block both sliced with a taut red wire.');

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
    id: 'p8-cake-thread',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Áp suất: vì sao sợi chỉ mềm lại cắt khoanh bánh tét gọn gàng hơn con dao?',
      'Extension on Pressure: why does a soft thread slice rice cake neater than a knife?'
    ),
    terms: [
      q('áp lực', 'normal force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'contact area'),
      q('lực kéo', 'pulling force'),
      q('lực ma sát', 'friction'),
      q('lực kế', 'spring scale')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'EmyeuKH', verified: '2026-12-31', title: q('Áp suất: vì sao dao sắc cắt dễ hơn dao cùn?', 'Pressure: why a sharp knife cuts more easily (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=r98yOgwqXHU' },
      { kind: 'video', lang: 'en', source: 'Learn with AthuTeerthu', verified: '2026-12-31', title: q('Lực và áp suất (tiếng Anh)', 'Force and pressure explained'), url: 'https://www.youtube.com/watch?v=V6_xQMgPQ0M' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mùng hai Tết, bà nội lột nửa đòn bánh tét rồi kêu con lấy giùm cuộn chỉ. Con tưởng bà đi vá áo. Ai dè bà luồn sợi chỉ xuống dưới đòn bánh, bắt chéo hai đầu rồi kéo một cái, khoanh bánh rớt xuống dĩa tròn vo, nhân ở giữa còn nguyên. Ba lấy dao cắt khoanh kế bên thì nếp dính tùm lum, méo xẹo.',
          'On Tet morning, Grandma peels half a sticky rice cake and asks for a spool of thread. You expect sewing, yet she slips the thread under the cake, crosses both ends, and pulls—a round slice drops cleanly onto the plate. Dad tries a knife on the next slice and gets sticky, squished rice.'
        ),
        prompt: q(
          'Vì sao một sợi chỉ mềm lại cắt đòn bánh tét gọn gàng và ít bị méo hơn con dao?',
          'Why can a soft thread slice a sticky rice cake more neatly than a kitchen knife?'
        ),
        figure: {
          svg: figHook,
          alt: q('Đòn bánh tét có sợi chỉ đỏ quấn ngang và khoanh bánh tròn đều bên cạnh kèm dấu hỏi.', 'Sticky rice cake with red thread and a neat round slice beside a question mark.')
        },
        options: [
          { text: q('Sợi chỉ nhẹ hơn dao nhiều nên không đè nặng lên bánh, khoanh bánh vì vậy còn tròn', 'Thread is much lighter than a knife, so it does not weigh down on the cake and the slice stays round') },
          { text: q('Sợi chỉ kéo căng dồn lực vào một dải rất hẹp nên nếp đứt gọn ngay ở dải đó', 'Taut thread focuses the pull on a very narrow strip, so the rice parts neatly right there') },
          { text: q('Sợi chỉ kéo qua lại cọ vào nếp làm nóng lên, nếp chảy mềm ra nên dễ đứt', 'The moving thread rubs the rice and warms it, so the rice softens and parts more easily') }
        ],
        answer: 1,
        reveal: q('Sợi chỉ kéo căng ôm sát mặt bánh và dồn lực kéo lên một dải rất hẹp. Áp suất ở dải ấy đủ lớn để nếp tách ra. Còn vì sao dao mỏng vẫn làm méo bánh thì lát nữa con tự tìm.', 'Taut thread hugs the cake and focuses the pull on a very narrow strip. The pressure there is high enough to part the rice. Why even a thin knife squashes the cake is for you to find out soon.')
      },

      explore: {
        intro: q(
          'Lần cắt mẫu giả sử: chỉ rộng 0,4 mm, bánh nguội, phải kéo 10 N. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline cut: 0.4 mm thread, cooled cake, 10 N pull. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-cake-thread/lab',
        tasks: [
          { id: 'p8bx-t1', auto: true, text: q('Mở Phải kéo mạnh hơn hay nhẹ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or lighter pull? Get 4 cases right on the first guess.') },
          { id: 'p8bx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8bx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi lực kéo có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the pull have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao sợi chỉ mảnh lại tách được nếp dẻo?', 'How does a thin thread part sticky rice?'),
            items: [
              { svg: figSoft, alt: altCake,
                text: q('Nếp nấu chín mềm và dẻo, lại có sức bám dính rất mạnh lên bề mặt chạm vào nó.', 'Cooked sticky rice is soft, chewy, and clings strongly to surfaces touching it.') },
              { svg: figPressure, alt: altPress,
                text: q('Muốn tách một miếng ra, phải ép đủ mạnh lên một dải hẹp cho nếp đứt ngay chỗ đó.', 'To separate a piece, you must press hard enough along a narrow strip to part the rice.') },
              { svg: figPressure, alt: altPress,
                text: q('**Áp suất** bằng **áp lực** chia cho **diện tích bị ép** (p = F/S).', '**Pressure** equals **normal force** divided by **contact area** (p = F/S).') },
              { svg: figSoft, alt: altCake,
                text: q('Khi có **lực kéo** làm căng sợi chỉ, chỉ ôm sát mặt bánh và dồn áp lực lên dải rất hẹp.', 'When **pulling force** tightens the thread, it hugs the cake and focuses force on a tiny strip.') },
              { svg: figPressure, alt: altPress,
                text: q('Diện tích bị ép càng hẹp thì cùng lực kéo tạo áp suất càng lớn.', 'The narrower the pressed strip, the higher the pressure from the same pull.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kéo càng mạnh thì cái gì cũng đứt gọn? Không: còn tuỳ lực ấy dồn lên chỗ rộng hay hẹp.', 'Pull harder and anything cuts neatly? No: it depends on whether force lands on a wide or narrow area.') },
          {
            type: 'check',
            question: mc('p8bx-c1', 'explain',
              q('Giả sử lưỡi dao mài mỏng đúng bằng sợi chỉ, cùng cắt một đòn bánh: khoanh chỉ tròn đẹp, khoanh dao lại bám nếp và méo. Vì sao?',
                'Suppose a knife edge is honed as thin as the thread on one cake: the thread slice is round while the knife slice sticks and distorts. Why?'),
              [
                [q('Dao nặng hơn sợi chỉ nên vừa đặt lên là sức nặng của dao đã đè bẹp khoanh bánh xuống', 'The knife is heavier than thread, so its weight squashes the slice as soon as it touches'),
                  q('Nếu chỉ do nặng thì bánh bẹp thôi. Vậy nếp bám trên dao từ đâu mà có?', 'Weight alone would only flatten the cake. So why is rice stuck to the knife?')],
                [q('Dao còn hai mặt bên rộng cọ và dính vào nếp suốt đường cắt, còn sợi chỉ hầu như không có', 'The knife still has two wide faces that rub and stick to rice all the way; thread has almost none'),
                  q('Hai mặt bên rộng của lưỡi dao tạo ma sát và bám dính kéo méo nếp, trong khi sợi chỉ hầu như không có mặt bên.', 'The blade’s two wide sides create friction and sticking that drag the rice out of shape, unlike thread.'), true],
                [q('Dao cắt từ trên xuống còn chỉ siết từ dưới lên, mà cắt từ trên xuống thì bánh nào cũng phải méo', 'A knife cuts downwards while thread tightens from below, and any downward cut must squash the cake'),
                  q('Cắt đậu hũ từ trên xuống có bị méo vậy không? Phần nào của dao chạm nếp khi lưỡi đã đi sâu?', 'Does tofu get squashed when cut downwards? Which part of the knife touches rice once the edge is deep?')],
                [q('Sợi chỉ bằng vải thấm bớt nước ở mặt cắt nên nếp ở đó khô đi, không còn dính như chỗ dao cắt', 'Cotton thread soaks up water at the cut, so the rice there dries and is less sticky than at the knife cut'),
                  q('Sợi chỉ đi qua trong chớp mắt, thấm được bao nhiêu nước? Thử so chỗ chạm nếp của chỉ và của dao.', 'The thread passes in a blink, so how much water could it soak up? Compare where thread and knife touch rice.')]
              ],
              q('Dù mép lưỡi dao mỏng bằng sợi chỉ, con dao vẫn có hai mặt bên rất rộng cọ xát và dính chặt vào nếp suốt đường cắt nên kéo méo bánh. Sợi chỉ mảnh hầu như không có mặt bên ấy.',
                'Even with an edge as thin as thread, a knife has two wide flat sides that rub and stick to rice throughout the cut, dragging it out of shape. Thread has almost no side area.'),
              { svg: figC1, alt: q('Bên trái sợi chỉ đỏ cắt khoanh bánh tròn, bên phải con dao xám cán nâu, hỏi vì sao dao kéo méo bánh.', 'Left shows red thread slicing a round piece, right shows gray knife with brown handle, asking why knife distorts cake.') })
          },
          {
            type: 'chain',
            title: q('Dây căng cắt phô mai, đất sét và số đo thật', 'Taut wires on cheese, clay, and measured data'),
            items: [
              { svg: figWire, alt: altWire,
                text: q('Người bán phô mai và thợ gốm cắt đất sét cũng dùng dây căng thay cho dao.', 'Cheesemongers and potters cutting clay also use taut wires instead of knives.') },
              { svg: figRealNum, alt: q('Thử nghiệm ở London: cắt phô mai bằng dây kim loại dày từ 0,25 tới 2 mm.', 'London test: slicing cheese with metal wires from 0.25 to 2 mm thick.'),
                text: q('Các nhà nghiên cứu ở London đã cắt phô mai bằng dây kim loại dày từ 0,25 tới 2 mm.', 'Researchers in London sliced cheese with metal wires from 0.25 to 2 mm wide.') },
              { svg: figRealNum, alt: q('Dây lún xuống mặt phô mai một chút rồi phô mai mới bắt đầu tách ra.', 'The wire indents the cheese surface slightly before separation begins.'),
                text: q('Họ thấy dây lún xuống mặt phô mai một chút rồi phô mai mới bắt đầu tách ra.', 'They observed the wire indenting the cheese slightly before the slice began to separate.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dao cùn hay bén cũng như nhau nếu tay khoẻ? Không: lưỡi mỏng dồn lực vào dải hẹp hơn nhiều.', 'Dull or sharp knife works the same if hands are strong? No: a thin edge focuses force on a much narrower strip.') },
          {
            type: 'check',
            question: mc('p8bx-c2', 'real-world',
              q('Giả sử con giữ một sợi chỉ sạch, muốn cắt khoanh bánh tròn đều và không bị bẹp. Cách nào hợp nhất?',
                'Suppose you hold a clean thread and want a round, unsquished slice. Which method works best?'),
              [
                [q('Luồn chỉ dưới đòn bánh, quấn đúng một vòng, bắt chéo rồi kéo hai đầu ra hai phía', 'Slip thread under the cake, wrap one neat loop, cross ends, and pull outward'),
                  q('Quấn đúng một vòng rồi bắt chéo kéo ra hai phía giúp sợi chỉ ôm sát và ép đều quanh chu vi khoanh bánh.', 'Wrapping one loop, crossing, and pulling outward squeezes evenly all around the slice.'), true],
                [q('Đặt sợi chỉ nằm ngang trên lưng đòn bánh rồi hai tay kéo căng, ấn thẳng xuống bàn', 'Lay the thread across the top of the cake, hold it taut and press straight down to the table'),
                  q('Ấn như vậy thì lực dồn vào bánh từ mấy phía? Bánh mềm nằm trên bàn sẽ ra sao?', 'From how many sides does that press the cake? What happens to soft cake on a table?')],
                [q('Chập tám sợi chỉ lại thành một bó thật dày cho chắc rồi mới quấn quanh đòn bánh kéo', 'Bundle eight threads into one thick cord for strength before wrapping and pulling'),
                  q('Tám sợi chập lại thì bề rộng ép lên bánh thành ra thế nào?', 'What happens to the width pressing on the cake with eight strands together?')],
                [q('Quấn sợi chỉ thành nhiều vòng nằm cách xa nhau dọc đòn bánh rồi kéo mạnh cùng một lượt', 'Wrap several spaced-out loops along the cake and pull them all at once'),
                  q('Cùng một lực kéo mà phải chia cho mấy vòng thì mỗi vòng còn được bao nhiêu?', 'If one pull is shared among several loops, how much is left for each loop?')]
              ],
              q('Luồn chỉ dưới đòn bánh, quấn đúng một vòng gọn, bắt chéo rồi kéo hai đầu ra hai phía. Sợi chỉ mảnh ép đều từ mọi phía quanh đòn bánh nên khoanh bánh rời ra tròn đều mà không bị bẹp.',
                'Slip the thread under the cake, wrap one loop, cross the ends, and pull outward. Even pressure from all around parts the rice cleanly without flattening the slice.'),
              { svg: figC2, alt: q('Đòn bánh tét với sợi chỉ đỏ, hỏi cách dùng chỉ nào giúp khoanh bánh tròn đều không bẹp.', 'Rice cake with red thread, asking which method gives a round, unsquished slice.') })
          },
          { type: 'callout', kind: 'warning', text: q('Dùng chỉ sạch, không quấn chỉ quanh ngón tay hay quanh cổ; bánh mới vớt rất nóng, chờ nguội hẳn; dao để người lớn cầm.', 'Use clean thread; never wrap thread around fingers or neck; freshly boiled cake is very hot, wait until cool; let adults handle knives.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: dải ép rất hẹp, áp suất lớn, ôm sát bánh, chỉ sạch an toàn.', 'Summary of four points: tiny strip, high pressure, hugs cake, clean and safe.') },
        keyPoints: [
          { svg: figPressure, alt: altPress, text: q('Áp suất bằng áp lực chia diện tích bị ép.', 'Pressure equals normal force divided by contact area.') },
          { svg: figSoft, alt: altCake, text: q('Sợi chỉ mảnh dồn lực vào dải hẹp nên áp suất lớn.', 'Thin thread focuses force on a narrow strip for high pressure.') },
          { svg: figWire, alt: altWire, text: q('Dây căng ít mặt tiếp xúc nên cắt gọn phô mai, đất sét.', 'Taut wires have tiny side contact, slicing cheese and clay neatly.') },
          { svg: figRealNum, alt: q('Thử nghiệm London cắt phô mai bằng dây 0,25–2 mm; luôn giữ an toàn.', 'London test sliced cheese with 0.25–2 mm wire; stay safe.'),
            text: q('Chỉ sạch, không quấn ngón tay hay cổ, chờ bánh nguội hẳn.', 'Clean thread, never wrap fingers or neck, wait until cake cools.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối Áp suất: diện tích bị ép càng nhỏ thì cùng áp lực tạo áp suất càng lớn.', 'Links to Pressure: smaller contact area means higher pressure for the same force.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối Áp suất chất lỏng: phân biệt áp suất mặt ép ở vật rắn với áp suất chất lỏng.', 'Links to Fluid pressure: contrast solid contact pressure with pressure inside liquids.') }
        ]
      },

      practice: {
        questions: [
          mc('p8bx-p1', 'connect',
            q('Nối Áp suất: giả sử kéo chỉ bằng ngón tay thì tay hằn đỏ, cột hai đầu chỉ vào hai que tre rồi nắm que kéo (cùng lực kéo) thì êm hẳn. Vì sao?',
              'Link to Pressure: suppose bare fingers get red marks pulling thread, while tying both ends to bamboo sticks feels comfy at the same pull. Why?'),
            [
              [q('Que tre cứng nên gánh bớt một phần lực kéo, tay chỉ còn chịu phần còn lại', 'The stiff sticks take over part of the pull, so the hands bear only the rest'),
                q('Đề nói lực kéo có đổi không? Vậy chỗ tay cầm khác nhau ở điểm nào?', 'Does the question say the pull changed? So what is different where the hands hold on?')],
              [q('Cột vào que thì sợi chỉ căng hơn, cắt bánh nhanh hơn nên tay đỡ phải kéo lâu', 'Tied to sticks the thread is tighter and cuts faster, so the hands pull for less time'),
                q('Mới kéo một cái, tay cầm chỉ trần đã hằn đỏ rồi. Vậy có phải do kéo lâu không?', 'One pull with bare thread already marks the skin. So is it about time?')],
              [q('Que tre tăng diện tích bị ép lên bàn tay nên cùng lực kéo nhưng áp suất lên da giảm hẳn', 'The sticks widen the area pressed on the hand, so the same pull makes less pressure'),
                q('Cùng lực kéo nhưng diện tích que tre tì vào tay lớn hơn sợi chỉ rất nhiều nên áp suất lên da tay nhỏ đi hẳn.', 'At the same force, bamboo sticks spread contact over a much wider area on your hand, sharply lowering skin pressure.'), true],
              [q('Que tre nhẵn hơn sợi chỉ nên ít cọ vào da, mà da hằn đỏ là do bị cọ xát', 'Bamboo is smoother than thread and rubs less, and the red marks come from rubbing'),
                q('Nắm chặt sợi chỉ, kéo mà không cho nó trượt thì tay có hằn không?', 'If you grip the thread and pull without letting it slip, would it still leave a mark?')]
            ],
            q('Cột hai đầu chỉ vào que tre làm diện tích bị ép lên bàn tay lớn hơn gấp nhiều lần so với sợi chỉ mảnh. Cùng một lực kéo nhưng áp suất tác dụng lên da tay giảm mạnh nên cầm rất êm.',
              'Tying the thread ends to bamboo sticks multiplies the contact area against your hands. With the same pulling force spread over a wider area, pressure on your skin drops sharply.'),
            { svg: figP1, alt: q('Bên trái sợi chỉ trần màu đỏ, bên phải sợi chỉ cột hai que tre nâu, hỏi vì sao cùng lực mà que tre êm.', 'Left shows bare red thread, right shows thread tied to two brown sticks, asking why sticks feel comfy.') }),
          mc('p8bx-p2', 'find-error',
            q('Bạn Quân nói: "Chỉ mềm xèo thì làm sao cắt được bánh; muốn cắt thì vật cắt phải cứng hơn vật bị cắt!". Vì sao bạn Quân nhầm?',
              'Quan says: "Soft thread cannot cut rice cake; a cutter must be harder than what it cuts!" Why is Quan wrong?'),
            [
              [q('Chỉ cứng hơn bánh thật, tại mình sờ thấy mềm thôi; vậy là câu của Quân vẫn đúng', 'Thread really is harder than cake, it only feels soft; so what Quan said still holds'),
                q('Để sợi chỉ chùng rồi đẩy vào bánh thì có cắt được không? Vậy còn thiếu điều gì?', 'Can slack thread cut the cake when you push it? So what is missing?')],
              [q('Bánh tét mềm quá nên vật nào chạm vào cũng cắt được, cứng hay mềm, to hay nhỏ gì cũng vậy', 'Rice cake is so soft that anything can cut it, hard or soft, thick or thin alike'),
                q('Lấy ngón tay ấn vào đòn bánh thì nó đứt gọn hay chỉ lõm xuống?', 'If you press a finger on the cake, does it slice neatly or just dent?')],
              [q('Quân nói đúng với mọi vật, chỉ riêng nếp là khác vì nó dính nên bị sợi chỉ kéo đứt ra', 'Quan is right about everything else; only sticky rice differs, as thread pulls it apart'),
                q('Phô mai và đất sét đâu dính như nếp, sao người ta vẫn cắt được bằng dây?', 'Cheese and clay are not sticky like rice, so why can wire still cut them?')],
              [q('Không cần vật cắt cứng hơn; chỉ kéo căng và mảnh tạo áp suất đủ lớn lên dải hẹp vẫn cắt được', 'The cutter need not be harder; taut, thin thread puts enough pressure on a narrow strip'),
                q('Muốn tách nếp chỉ cần áp suất đủ lớn trên dải hẹp; sợi chỉ mềm kéo căng vẫn đạt được điều đó.', 'Parting soft rice only needs enough pressure on a narrow strip, which a taut thin thread achieves.'), true]
            ],
            q('Để cắt vật mềm như bánh tét, không nhất thiết vật cắt phải cứng hơn. Chỉ cần sợi chỉ chịu được lực kéo khi căng và đủ mảnh để tạo áp suất lớn trên dải tiếp xúc hẹp là nếp sẽ tách ra.',
              'Slicing soft rice cake does not require a harder tool. As long as the thin thread holds tension without snapping, it generates enough pressure on a narrow strip to part the rice.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Quân nói vật cắt phải cứng hơn bánh, hỏi bạn Quân nhầm ở đâu.', 'Frame quoting Quan saying a cutter must be harder than cake, asking where Quan is wrong.') }),
          mc('p8bx-p3', 'what-if',
            q('Giả sử thay sợi chỉ bằng dải ruy băng vải bản rộng 1 cm, vẫn quấn một vòng và kéo mạnh như cũ. Đòn bánh sẽ ra sao và vì sao?',
              'Suppose you swap thread for a 1 cm wide fabric ribbon, wrap one loop, and pull just as hard. What happens to the cake, and why?'),
            [
              [q('Khoanh bánh đứt ngọt và nhanh hơn vì dải vải tiếp xúc nhiều nếp hơn cùng một lúc', 'The slice parts faster because the wider ribbon touches more rice at once'),
                q('Chạm nhiều nếp hơn thì mỗi chỗ nhận lực nhiều hơn hay ít hơn?', 'When it touches more rice, does each spot get more force or less?')],
              [q('Đòn bánh bị bóp méo mà khó đứt vì diện tích bị ép lớn hơn nhiều làm áp suất giảm hẳn', 'Cake squishes and resists cutting because wider area drops pressure sharply'),
                q('Cùng lực kéo nhưng dải rộng 1 cm trải lực ra diện tích quá lớn nên áp suất nhỏ, làm bẹp bánh thay vì tách gọn.', 'At the same pull, a 1 cm ribbon spreads force over too much area, lowering pressure and squishing the cake.'), true],
              [q('Khoanh bánh vẫn tròn đẹp như cắt bằng chỉ, vì lực kéo của hai tay vẫn như cũ', 'The slice stays as round as with thread, because both hands pull just as hard'),
                q('Cùng một lực mà trải ra chỗ rộng hơn thì mỗi chỗ nhỏ nhận được nhiều hay ít?', 'When the same force is spread over a wider patch, does each small spot get more or less?')],
              [q('Khoanh bánh đứt được nhưng dày hơn 1 cm, vì dải vải cắt mất một khúc bằng bề rộng của nó', 'The cake is cut but loses a 1 cm piece, since the ribbon removes a strip as wide as itself'),
                q('Muốn lấy mất một khúc bánh thì dải vải phải lún được vào nếp. Nó có lún nổi không?', 'To remove a strip the ribbon must first sink into the rice. Can it?')]
            ],
            q('Đòn bánh sẽ bị bóp méo và khó tách rời. Dải ruy băng rộng 1 cm có diện tích bị ép lớn gấp nhiều lần sợi chỉ mảnh, nên cùng lực kéo nhưng áp suất giảm hẳn không đủ lún sắc vào nếp.',
              'The cake gets squished instead of slicing cleanly. A 1 cm ribbon has far larger contact area than thin thread, so the same pulling force produces much lower pressure.'),
            { svg: figP3, alt: q('Đòn bánh tét quấn dải ruy băng đỏ rộng 1 cm, hỏi đòn bánh sẽ ra sao.', 'Rice cake wrapped with a wide 1 cm red ribbon, asking what happens to the cake.') }),
          {
            id: 'p8bx-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một đoạn chỉ dài 5 cm, rộng 0,4 mm ép lên mặt bánh với áp lực 6 N. Áp suất chỗ ấy là bao nhiêu kPa (biết 1 kPa = 1 000 Pa)?',
              'Suppose a thread segment 5 cm long and 0.4 mm wide presses on the cake with 6 N normal force. What is the pressure in kPa (1 kPa = 1 000 Pa)?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi đoạn chỉ dài 5 cm, rộng 0,4 mm, áp lực 6 N, hỏi áp suất bao nhiêu kPa.', 'Box showing 5 cm length, 0.4 mm width, 6 N normal force, asking pressure in kPa.') },
            answer: 300, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 300000, feedback: q('Con tính đúng 300 000 Pa rồi; đề hỏi đổi sang kPa (1 kPa bằng mấy Pa)?', 'You found 300 000 Pa; remember the question asks for kPa (how many Pa make 1 kPa)?') },
              { value: 0.3, feedback: q('Con quên đổi 0,4 mm ra mét trước khi nhân tính diện tích m² nhé?', 'Did you forget to convert 0.4 mm into metres before multiplying for area in m²?') },
              { value: 30, feedback: q('Kiểm lại bước đổi 0,4 mm sang mét: 1 m bằng 1 000 mm thì 0,4 mm bằng mấy mét?', 'Recheck converting 0.4 mm to metres: with 1 000 mm in 1 m, what is 0.4 mm in metres?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: đổi 5 cm và 0,4 mm ra mét, nhân ra diện tích m², chia 6 N cho diện tích rồi đổi Pa sang kPa nhé?', 'Recheck step by step: convert 5 cm and 0.4 mm to metres, multiply for m², divide 6 N by area, then convert Pa to kPa?'),
            hint: q('5 cm bằng mấy mét và 0,4 mm bằng mấy mét? Lấy áp lực 6 N chia diện tích rồi chia 1 000 được mấy?', 'What are 5 cm and 0.4 mm in metres? Divide 6 N by that area, then divide by 1 000?'),
            explain: q('Đổi: 5 cm = 0,05 m; 0,4 mm = 0,0004 m. Diện tích bị ép là 0,05 × 0,0004 = 0,00002 m². Áp suất là 6 : 0,00002 = 300 000 Pa = 300 kPa.',
              'Convert: 5 cm = 0.05 m and 0.4 mm = 0.0004 m. Contact area is 0.05 × 0.0004 = 0.00002 m². Pressure is 6 / 0.00002 = 300 000 Pa = 300 kPa.')
          },
          {
            id: 'p8bx-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng khi cắt một khoanh bánh tét bằng sợi chỉ sạch.',
              'Put the 5 stages of slicing a rice cake with clean thread in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Lột lá tới đúng chỗ muốn cắt', 'Peel the leaf wrap to the desired cut spot') },
              { text: q('Luồn sợi chỉ xuống dưới đòn bánh', 'Slip the thread underneath the rice cake') },
              { text: q('Bắt chéo hai đầu chỉ ở phía trên', 'Cross the two thread ends on top') },
              { text: q('Sợi chỉ siết lại, lún dần vào nếp', 'The thread tightens and sinks into the rice') },
              { text: q('Khoanh bánh rời ra khỏi đòn', 'The round slice separates from the roll') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Lột lá -> luồn chỉ dưới đòn bánh -> bắt chéo hai đầu phía trên -> chỉ siết lại lún dần vào nếp -> khoanh bánh rời ra.',
              'Peel leaf -> slip thread under -> cross ends on top -> thread tightens and sinks -> slice separates.')
          },
          mc('p8bx-p6', 'real-world',
            q('Bảng bốn loại chỉ giả sử: bà cần loại rộng không quá 0,5 mm và chịu lực kéo ít nhất 30 N. Chọn loại nào?',
              'Table of four supposed threads: Grandma needs width at most 0.5 mm and breaking strength at least 30 N. Which fits?'),
            [
              [q('Loại A, vì bề rộng chỉ 0,2 mm là mảnh nhất trong bốn loại', 'Type A, with the thinnest 0.2 mm width in the table'),
                q('Loại A mảnh 0,2 mm nhưng chỉ chịu được 12 N có đạt mức ít nhất 30 N không?', 'Type A is 0.2 mm thin, yet does 12 N meet the 30 N minimum?')],
              [q('Loại B, vì chịu được tới 90 N là bền nhất bảng không sợ đứt', 'Type B, holding up to 90 N, the strongest in the table'),
                q('Loại B bền 90 N nhưng rộng tới 1,5 mm có nằm trong mức không quá 0,5 mm không?', 'Type B holds 90 N, yet is 1.5 mm within the 0.5 mm width limit?')],
              [q('Loại C, rộng 0,4 mm và chịu được 45 N, đạt cả hai yêu cầu', 'Type C: 0.4 mm wide and holds 45 N, meeting both limits'),
                q('Loại C đạt đồng thời hai điều kiện: rộng 0,4 mm (≤ 0,5 mm) và chịu 45 N (≥ 30 N).', 'Type C meets both limits: 0.4 mm (≤ 0.5 mm) and 45 N (≥ 30 N).'), true],
              [q('Loại D, rộng 0,8 mm và chịu được 25 N, nằm ở mức trung bình', 'Type D, 0.8 mm wide and holding 25 N in the middle'),
                q('So 0,8 mm với 0,5 mm và 25 N với 30 N xem loại D có đạt mức nào không?', 'Compare 0.8 mm with 0.5 mm and 25 N with 30 N—does Type D pass either?')]
            ],
            q('Chỉ loại C đạt cả hai yêu cầu: rộng 0,4 mm (≤ 0,5 mm) và chịu lực 45 N (≥ 30 N). Loại A quá yếu (12 N), loại B quá dày (1,5 mm), loại D trượt cả hai mức.',
              'Only Type C satisfies both: 0.4 mm wide (≤ 0.5 mm) and 45 N strength (≥ 30 N). A is too weak (12 N), B is too wide (1.5 mm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại chỉ giả sử: A 0,2 mm 12 N; B 1,5 và 90; C 0,4 và 45; D 0,8 và 25.', 'Table of four supposed threads: A 0.2 mm 12 N; B 1.5 and 90; C 0.4 and 45; D 0.8 and 25.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về đòn bánh để tủ lạnh, phép thử công bằng cỡ chỉ và lời em nhỏ đòi dùng dao phay.',
          'Three supposed cases on a chilled cake, a fair thread-width test, and a sibling wanting a cleaver.'
        ),
        questions: [
          mc('p8bx-a1', 'real-world',
            q('Giả sử hai đòn bánh cùng nồi, cùng chỉ và người cắt: đòn trái treo bếp cắt ngọt, đòn phải để tủ lạnh 3 ngày thì đứt chỉ. Nghi gì và kiểm sao?',
              'Suppose two cakes from one pot use the same thread and cutter: left (kitchen) slices cleanly, right (fridge 3 days) snaps thread. Suspect and test how?'),
            [
              [q('Nghi nếp để lạnh cứng lại; người lớn hấp lại nửa đòn phải, để nguội, móc lực kế kéo cắt so với nửa chưa hấp vài khoanh', 'Suspect chilled rice went hard; an adult re-steams half the right cake, cools it, then uses a force meter on both halves'),
                q('So hai nửa của cùng đòn bánh phải bằng lực kế khi một nửa được hấp lại giúp kiểm đúng nguyên nhân do nếp cứng khi lạnh.', 'Comparing both halves of the right cake with a spring scale after re-steaming one half tests cold hardening directly.'), true],
              [q('Nghi khúc chỉ dùng cho đòn phải bị mục; thay cuộn chỉ mới rồi cắt lại đòn phải, đứt nữa thì đổi sang dây to hơn hẳn', 'Suspect that piece of thread was weak; use a new reel on the right cake, and switch to a thicker cord if it snaps again'),
                q('Đổi chỉ trước cũng được, nhưng đề có nói hai đòn bánh khác nhau ở chỗ nào không?', 'Changing thread is fair enough, but does the question say how the two cakes differ?')],
              [q('Nghi đòn phải nhiều nhân đậu hơn nên cứng; cắt đôi cả hai đòn ra, nhìn xem nhân bên nào to hơn rồi kết luận', 'Suspect more bean filling on the right; halve both cakes, see which filling is bigger and decide from that'),
                q('Nhân to hơn thì có làm nếp bên ngoài đổi khác không? Ba ngày qua đòn phải nằm ở đâu?', 'Would more filling change the rice outside? Where has the right cake been for three days?')],
              [q('Nghi người cắt giật tay mạnh hơn ở đòn phải; nhờ một người khác cắt lại đòn phải xem chỉ còn đứt không', 'Suspect a jerkier pull on the right; ask someone else to cut the right cake and see if the thread still snaps'),
                q('Người khác cắt mà chỉ vẫn đứt thì mình biết thêm được gì về đòn bánh?', 'If it still snaps with someone else, what have you learnt about the cake itself?')]
            ],
            q('Nếp để lạnh 3 ngày cứng lại nên đòi lực kéo vượt sức chịu của sợi chỉ. Người lớn hấp lại nửa đòn phải, để nguội, rồi móc lực kế kéo chỉ cắt cả hai nửa (mỗi bên vài khoanh) để so sánh trực tiếp.',
              'Three days in the fridge hardens sticky rice past the thread’s strength. Adults re-steam half of the right cake, let it cool, and pull thread with a spring scale across several slices of both halves to compare.'),
            { svg: figA1, alt: q('Bên trái đòn bánh để bếp, bên phải đòn bánh để tủ lạnh làm đứt chỉ giữa chừng, hỏi nghi gì và kiểm sao.', 'Left cake in kitchen versus right cake in fridge snapping thread, asking what to suspect and test.') }),
          mc('p8bx-a2', 'real-world',
            q('Giả sử một nhóm muốn biết chỉ to có cần lực kéo lớn hơn chỉ nhỏ không. Bày thử sao cho công bằng?',
              'Suppose a group tests whether thicker thread needs more pulling force than thinner thread. How to run a fair test?'),
            [
              [q('Dùng chỉ nhỏ cắt đòn bánh mới nguội, còn chỉ to cắt đòn bánh để tủ lạnh rồi so cảm giác tay kéo', 'Use thin thread on a fresh cool cake and thick cord on a fridge cake, comparing hand feel'),
                q('Khác độ cứng của bánh và chỉ ước lượng bằng cảm giác tay thì có công bằng không?', 'Different cake firmness and bare hand feel make it impossible to isolate thread width.')],
              [q('Dùng chỉ to kéo giật thật nhanh một khoanh, còn chỉ nhỏ kéo từ từ năm khoanh rồi so thời gian', 'Yank thick cord fast for one slice and pull thin thread slowly for five slices, comparing time'),
                q('Đổi tốc độ kéo và đo thời gian thay vì đo lực kéo — cách này có trả lời câu hỏi về lực không?', 'Changing pull speed and measuring time instead of force does not answer the force question.')],
              [q('Chỉ thử một cỡ chỉ to trên ba đòn bánh khác nhau rồi đoán xem chỉ nhỏ chắc sẽ nhẹ tay hơn', 'Test only thick cord on three different cakes and guess that thin thread would feel lighter'),
                q('Không thử song song chỉ nhỏ và không đo bằng lực kế thì sao kiểm chứng được?', 'Without testing thin thread side by side and measuring with a spring scale, can you verify?')],
              [q('Cùng đòn bánh, độ nguội, kiểu quấn, kéo chậm đo lực kế; chỉ đổi bề rộng sợi, vài khoanh', 'Same cake, coolness, wrap, and slow scale pull; vary only width over several slices'),
                q('Giữ nguyên đòn bánh, độ nguội, kiểu quấn và cách kéo, chỉ đổi bề rộng sợi và đo bằng lực kế trên vài khoanh là công bằng.', 'Holding cake, temperature, wrap, and slow pull constant while varying only thread width with a spring scale is fair.'), true]
            ],
            q('Phép thử công bằng giữ nguyên một đòn bánh, cùng độ nguội, cùng kiểu quấn và kéo chậm đều; chỉ thay đổi bề rộng sợi chỉ, đo lực bằng lực kế ở vài khoanh mỗi cỡ.',
              'A fair test uses the same cake, temperature, wrap, and steady slow pull, varying only thread width and reading the force on a spring scale across several slices per size.'),
            { svg: figA2, alt: q('Hai khung trung tính chỉ nhỏ và chỉ to, hỏi bày thử công bằng so lực kéo.', 'Two neutral frames thin thread and thick cord, asking how to run a fair pull test.') }),
          {
            id: 'p8bx-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Cắt bằng chỉ mất công quá, lấy con dao phay chặt cái rụp cho lẹ!". Con trả lời em thế nào?',
              'A younger sibling says: "Thread takes too much effort—grab the cleaver and chop it fast!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi lấy dao phay chặt cho lẹ, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to chop with a cleaver, asking how you reply.') },
            points: [
              q('Dao phay nặng và sắc rất nguy hiểm với trẻ nhỏ, dao phải để người lớn cầm.', 'A heavy sharp cleaver is unsafe for kids; adults should handle knives.'),
              q('Mặt dao rộng dễ dính nếp và kéo méo khoanh bánh, chặt mạnh còn dập nhân.', 'A wide blade sticks to rice, distorts slices, and chopping squishes filling.'),
              q('Sợi chỉ sạch mảnh ép đều quanh bánh, cắt ra khoanh tròn gọn đẹp mắt.', 'Clean thin thread presses evenly around the roll for neat round slices.')
            ],
            model: q(
              'Khoan đã em ơi! Dao phay nặng và bén lắm, trẻ con không được tự cầm kẻo đứt tay, dao để người lớn dùng thôi. Với lại dao dính nếp dữ lắm, chặt cái rụp là khoanh bánh méo xẹo, dập hết nhân. Dùng sợi chỉ sạch quấn một vòng kéo nhẹ là ra khoanh tròn vo liền à!',
              'Hold on! A heavy sharp cleaver is dangerous for kids—leave knives to adults. Besides, sticky rice clings to wide blades and chopping squishes the filling. Wrapping a clean thread around once and pulling gives a neat round slice right away!'
            ),
            explain: q('Câu trả lời cần nhắc an toàn (trẻ nhỏ không tự cầm dao phay, để người lớn cầm) và giải thích vì sao sợi chỉ cắt gọn hơn dao (ít bám dính, khoanh tròn không dập nhân).',
              'A good reply stresses safety (kids do not handle cleavers; adults only) and explains why clean thread slices neater without sticking or squishing filling.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn lấy một trái chuối chín đã lột vỏ, cắt 3 khoanh bằng sợi chỉ sạch và 3 khoanh bằng cạnh cái muỗng; so xem khoanh nào méo hơn; viết 2 câu nói vì sao.',
          'At-home task: with an adult, take one peeled ripe banana, cut 3 slices with clean thread and 3 slices with a spoon edge; compare which slices squish more; write 2 sentences explaining why.'
        )
      },

      review: {
        cards: [
          { id: 'p8bx-r1', front: q('Công thức tính áp suất là gì?', 'What is the formula for pressure?'),
            back: q('Áp suất bằng áp lực chia cho diện tích bị ép (p = F/S).', 'Pressure equals normal force divided by contact area (p = F/S).') },
          { id: 'p8bx-r2', front: q('Vì sao sợi chỉ mảnh lại tạo được áp suất rất lớn lên mặt bánh?', 'Why does a thin thread create very high pressure on the cake?'),
            back: q('Vì lực kéo được dồn lên một dải tiếp xúc cực kì hẹp.', 'Because the pulling force is concentrated onto a tiny contact strip.') },
          { id: 'p8bx-r3', front: q('Vì sao cùng mép mỏng nhưng dao dễ làm méo khoanh bánh hơn sợi chỉ?', 'Why does a knife distort a rice-cake slice more than thread even with a thin edge?'),
            back: q('Vì dao còn hai mặt bên rộng cọ xát và bám dính vào nếp suốt đường cắt.', 'Because a knife has two wide flat sides that rub and stick to rice throughout the cut.') },
          { id: 'p8bx-r4', front: q('Ngoài bánh tét, người ta còn dùng dây căng để cắt những vật mềm dẻo nào?', 'Besides rice cake, what other soft materials are sliced with taut wire?'),
            back: q('Người bán phô mai và thợ gốm cắt đất sét cũng dùng dây kéo căng.', 'Cheesemongers slice cheese and potters slice clay with taut wires.') },
          { id: 'p8bx-r5', front: q('Cần nhớ quy tắc an toàn nào khi cắt bánh tét bằng chỉ ở nhà?', 'What safety rules must you follow when slicing rice cake with thread at home?'),
            back: q('Dùng chỉ sạch, không quấn chỉ quanh ngón tay hay quanh cổ, chờ bánh nguội hẳn, dao để người lớn cầm.', 'Use clean thread, never wrap it around fingers or neck, wait until the cake cools, and let adults handle knives.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
