/* Lesson: c8-salt-ice — Cà rem cây: sao rắc muối vào đá lại đông được kem? /
 * Ice pops: why does salt on ice freeze them?
 * Bài mở rộng phần Dung dịch và nồng độ (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-dk-why: c8dk-c1 c8dk-p1 c8dk-p2 c8dk-p3 c8dk-a1
 * - c8-dk-act: c8dk-c2 c8dk-p4 c8dk-p5 c8dk-p6 c8dk-a2 c8dk-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Washington, https://chem.washington.edu/lecture-demos/freezing-point-depression [trích]:
 *   nước muối 23% đông ở khoảng −21 °C; thêm muối vào nước đá thì nhiệt độ hạ.
 * - NOAA, https://www.noaa.gov/jetstream/ocean/ll_scream [trích]:
 *   muối càng nhiều, nhiệt độ đông càng thấp, tới −21,1 °C; túi không muối thì kem không đông; phải đeo găng hoặc quấn khăn vì có thể bị thương do lạnh.
 * - Science Buddies, https://www.sciencebuddies.org/science-fair-projects/project-ideas/FoodSci_p013/cooking-food-science/chemistry-of-ice-cream-making [trích]:
 *   cốc xốp đầy đá rải muối ăn, khuấy lên thì còn khoảng −10 °C.
 * - BÀI HỌC THÚ VỊ, https://www.youtube.com/watch?v=GCxwgKOWxro [xem]:
 *   học sinh cho muối vào thùng đá, nhiệt kế xuống khoảng −13 tới −14 °C, làm được kem từ nước ngọt.
 * - We Go Inside Things, https://www.youtube.com/watch?v=68xwB1iMHgY [xem]:
 *   thùng làm kem quay tay; đá thường đứng ở 0 °C, kem có đường cần lạnh hơn; đá tan lấy nhiệt; cuối video dặn không áp đá muối vào da.
 * - Street Food Thảo Vy, https://www.youtube.com/watch?v=1Dmg9JvfwoE [xem một phần]:
 *   gia đình ở Châu Thành, Bến Tre còn làm cà rem đậu xanh, đậu đỏ kiểu xưa; chỉ dùng làm cảnh, không đưa vào phần video.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện thùng rò (a1) và ống kem hở (p3) là suy luận từ phần giảng, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', LINE = '#334155',
    SLATE = '#64748b', WOOD = '#92400e', ICE = '#dbeafe', ICE_B = '#38bdf8',
    BRINE = '#60a5fa', TUBE = '#cbd5e1', BEAN = '#86efac', STICK = '#d97706',
    HEAT = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|°C|%|phút|giờ|câu|lần|mẻ|chén|cục|cốc|muỗng|thùng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|°C|%|min|minutes?|hours?|sentences?|times?|batches?|bowls?|cubes?|cups?|spoons?|buckets?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }
  function iceCube(x, y, sz) { return rect(x, y, sz, sz, ICE, ICE_B, 1.4, 4); }
  function saltDot(x, y) { return dot(x, y, 3, '#ffffff', SLATE); }
  function thermo(x, y, h, redH) {
    return rect(x - 4, y, 8, h, '#ffffff', LINE, 1.4, 4) +
      rect(x - 2, y + h - redH, 4, redH, RED, null, 0, 2) +
      dot(x, y + h + 4, 6, RED, LINE);
  }

  function bucketCross(cx, y, opts) {
    var o = opts || {};
    var x = cx - 70;
    var s = rect(x, y + 18, 140, 102, WOOD, INK, 1.8, 10) +
      rect(x + 12, y + 26, 116, 84, '#eff6ff', LINE, 1.2, 6);
    var brineH = o.brineH || 26;
    s += rect(x + 12, y + 110 - brineH, 116, brineH, BRINE, null, 0, 4);
    if (o.bigIce) {
      s += iceCube(x + 18, y + 36, 26) + iceCube(x + 18, y + 66, 26) +
        iceCube(x + 96, y + 36, 26) + iceCube(x + 96, y + 66, 26);
    } else if (o.smallIce) {
      s += iceCube(x + 18, y + 36, 12) + iceCube(x + 32, y + 40, 12) + iceCube(x + 18, y + 54, 12) + iceCube(x + 32, y + 58, 12) +
        iceCube(x + 96, y + 36, 12) + iceCube(x + 110, y + 40, 12) + iceCube(x + 96, y + 54, 12) + iceCube(x + 110, y + 58, 12);
    } else if (o.fewIce) {
      s += iceCube(x + 22, y + 40, 14) + iceCube(x + 104, y + 44, 14);
    } else {
      s += iceCube(x + 18, y + 38, 18) + iceCube(x + 20, y + 62, 18) +
        iceCube(x + 102, y + 38, 18) + iceCube(x + 100, y + 62, 18);
    }
    if (!o.noSalt) {
      s += saltDot(x + 26, y + 34) + saltDot(x + 40, y + 56) + saltDot(x + 24, y + 82) +
        saltDot(x + 104, y + 34) + saltDot(x + 116, y + 58) + saltDot(x + 102, y + 82);
    }
    if (!o.noTube) {
      s += rect(cx - 16, y + 32, 32, 72, TUBE, LINE, 1.5, 5) +
        rect(cx - 12, y + 38, 24, 60, BEAN, null, 0, 3) +
        rect(cx - 3, y + 6, 6, 40, STICK, INK, 1.1, 2);
    }
    if (o.heat) {
      s += go(cx - 16, y + 64, cx - 44, y + 64, HEAT, 3) +
        go(cx + 16, y + 64, cx + 44, y + 64, HEAT, 3);
    }
    if (o.thermo) {
      s += thermo(cx + 52, y + 12, 54, o.redH || 26);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bucketCross(200, 14, { heat: true, thermo: true, redH: 18 }) +
    lab(200, 158, 'không điện, sao kem đông?', 'no power, how do pops freeze?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figPlainIce = card(
    bucketCross(200, 12, { noSalt: true, thermo: true, redH: 40 }) +
    lab(200, 158, 'đá thường tan giữ ở 0 °C', 'plain melting ice stays 0 °C', BLUE, 22),
    198
  );

  var figBrine = card(
    bucketCross(200, 12, { smallIce: true, brineH: 34 }) +
    lab(200, 158, 'muối tan tạo dung dịch muối', 'salt forms brine solution', BLUE, 22),
    198
  );

  var figHeat = card(
    bucketCross(200, 12, { heat: true, thermo: true, redH: 16 }) +
    lab(200, 158, 'đá tan lấy nhiệt từ ống kem', 'melting ice draws tube heat', HEAT, 22),
    198
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật của đá và muối', 'Measured salt-ice figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Muối ~23%: đông ~−21 °C', '23% brine: ~−21 °C', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Cốc đá muối lớp: ~−10 °C', 'Class salt-ice cup: ~−10 °C', RED, 22),
    208
  );

  var figSummary = card(
    bucketCross(200, 10, { heat: true, thermo: true, redH: 18 }) +
    path('M200,136 V236', '#cbd5e1', 2) +
    lab(100, 160, 'đá 0 °C', 'plain ice 0 °C', BLUE, 22) +
    lab(300, 160, 'muối < 0 °C', 'salt ice < 0 °C', INK, 22) +
    lab(100, 210, 'tan lấy nhiệt', 'draws heat', HEAT, 22) +
    lab(300, 210, 'đeo găng dày', 'thick gloves', RED, 22),
    252
  );

  var figC1 = card(
    bucketCross(102, 12, { bigIce: true, noTube: true }) +
    bucketCross(298, 12, { smallIce: true, noTube: true }) +
    lab(102, 152, 'trái: cục to', 'left: big chunks', INK, 22) +
    lab(298, 152, 'phải: đá nhỏ', 'right: crushed', BLUE, 22) +
    lab(200, 204, 'vì sao thùng phải lạnh hơn?', 'why is right colder?', RED, 22),
    242
  );

  var figC2 = card(
    bucketCross(200, 12, { fewIce: true, brineH: 58, thermo: true, redH: 42 }) +
    lab(200, 154, 'ít đá, nhiều nước muối', 'little ice, lots of brine', BLUE, 22) +
    lab(200, 204, 'cách nào đông tiếp mẻ sau?', 'best step for next batch?', RED, 22),
    242
  );

  var figP1 = card(
    rect(12, 20, 176, 104, '#ffffff', LINE, 1.6, 8) +
    rect(212, 20, 176, 104, '#ffffff', LINE, 1.6, 8) +
    lab(100, 50, 'lúc đầu', 'at start', SLATE, 22) +
    same(100, 100, '24%', BLUE, 24) +
    lab(300, 50, 'sau 1 giờ', 'after 1 h', SLATE, 22) +
    same(300, 100, '15%', BLUE, 24) +
    go(190, 72, 210, 72, BLUE, 3) +
    lab(200, 160, 'không thêm nước, sao giảm?', 'no water added, why lower?', RED, 22),
    202
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Muối để hũ đâu có lạnh,', 'Salt in the jar feels warm,', INK, 22) +
    lab(200, 106, 'chắc ông Tư ướp lạnh muối!', 'he must chill the salt first!', INK, 22) +
    lab(200, 188, 'Bạn Vy nhầm ở chỗ nào?', 'Where is Vy wrong?', RED, 22),
    230
  );

  var figP3 = card(
    bucketCross(200, 12, { brineH: 40 }) +
    go(164, 44, 188, 52, BLUE, 3) +
    lab(200, 154, 'ống hở nắp, muối tràn vào', 'open lid, brine splashes in', BLUE, 22) +
    lab(200, 204, 'cây kem sẽ ra sao, vì sao?', 'what happens to the pop?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 16, 380, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '4,25 kg đá + 0,75 kg muối', '4.25 kg ice + 0.75 kg salt', INK, 22) +
    lab(200, 114, '3 kg đá tan, muối tan hết', '3 kg ice melted, all salt', BLUE, 22) +
    lab(200, 198, 'nồng độ nước muối mấy %?', 'brine concentration (%)?', RED, 22),
    242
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
      ['A', '−18', '3,5'],
      ['B', '−4', '0,5'],
      ['C', '−14', '1,6'],
      ['D', '−9', '2,4']
    ];
    var s = lab(56, 28, 'Mẻ', 'Batch', SLATE, 22) +
      lab(176, 28, 'Nhiệt (°C)', 'Temp (°C)', SLATE, 22) +
      lab(314, 28, 'Muối (kg)', 'Salt (kg)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-batch="' + r[0] + '" data-temp="' + r[1] + '" data-salt="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        lab(314, y0 + 24, r[2], r[2].replace(',', '.'), INK, 22);
    });
    return card(s + lab(200, 352, '≤ −12 °C và ≤ 2 kg: ?', '≤ −12 °C & ≤ 2 kg: ?', RED, 22), 392);
  })();

  var figA1 = card(
    bucketCross(102, 10, { brineH: 10, noTube: true }) +
    rect(34, 132, 136, 12, BRINE, BLUE, 1.2, 6) +
    bucketCross(298, 10, { brineH: 34, noTube: true }) +
    lab(102, 166, 'trái: 40 phút', 'left: 40 min', RED, 22) +
    lab(298, 166, 'phải: 20 phút', 'right: 20 min', BLUE, 22) +
    lab(200, 214, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    250
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'ít muối', 'less salt', INK, 22) +
    lab(298, 86, 'thêm muối', 'more salt', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Rắc muối lên cục đá', 'Sprinkle salt on ice', INK, 22) +
    lab(200, 106, 'áp vô tay cho mát hơn!', 'and press on my hand!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altPlainIce = q('Mặt cắt thùng kem nâu chứa cục đá xanh nhạt và ống kem xám đựng nước đậu xanh lá nhạt, nhiệt kế giữ ở 0 độ C.', 'Cross-section of brown bucket with light-blue ice cubes, gray tube of light-green bean mix, and thermometer at 0 °C.');
  var altBrine = q('Mặt cắt thùng kem nâu có cục đá xanh nhạt xen hạt muối trắng và lớp nước muối xanh đậm ở đáy quanh ống kem.', 'Cross-section of brown bucket with light-blue ice, white salt grains, and darker-blue brine at the bottom around the pop tube.');
  var altHeat = q('Mặt cắt thùng kem có mũi tên cam chỉ chiều truyền nhiệt từ ống kem ra lớp đá muối lạnh và cột nhiệt kế tụt sâu.', 'Cross-section of bucket with orange arrows showing heat flowing from pop tube to cold salt-ice and thermometer dropping low.');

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
    id: 'c8-salt-ice',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Dung dịch và nồng độ: sao rắc muối vào đá lại làm đông cứng được cây cà rem?',
      'Extension on Solutions and concentration: why does salting ice freeze sweet ice pops solid?'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('nồng độ phần trăm', 'percent concentration'),
      q('nhiệt độ đông đặc', 'freezing point'),
      q('nóng chảy', 'melting'),
      q('truyền nhiệt', 'heat transfer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-31', title: q('Muối và nước đá: vì sao lạnh hơn?', 'Salt and ice: why does it get colder? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=GCxwgKOWxro' },
      { kind: 'video', lang: 'en', source: 'We Go Inside Things', verified: '2026-12-31', title: q('Vì sao muối làm đá lạnh hơn dù đá tan ra? (tiếng Anh)', 'Why salt makes ice colder even though it melts it'), url: 'https://www.youtube.com/watch?v=68xwB1iMHgY' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ông Tư bán cà rem ở Châu Thành còn giữ cái thùng cũ. Ông đổ đá đập nhỏ quanh mấy ống nhôm đựng nước đậu xanh, rồi bốc muối hột rải lên từng lớp. Con hỏi bộ ông làm kem mặn hả. Ông cười, lắc ống một hồi rồi rút que: cây kem cứng ngắc, thùng không cắm điện gì hết.',
          'Mr. Tu still uses an old wooden ice-pop bucket. He packs crushed ice around aluminum tubes of sweet mung-bean drink and sprinkles coarse salt in layers. You ask if he is making salty pops. He laughs, shakes the tubes, and pulls out a rock-solid pop with no electricity.'
        ),
        prompt: q(
          'Thùng gỗ không cắm điện, vì sao chỉ cần rắc muối vào đá là nước đậu xanh trong ống lại đông cứng?',
          'With no electricity, why does sprinkling salt onto ice freeze the sweet drink inside the tubes solid?'
        ),
        figure: {
          svg: figHook,
          alt: q('Thùng kem vách nâu chứa đá xanh nhạt, hạt muối trắng, nước muối xanh đậm, ống kem xanh lá nhạt cắm que tre và nhiệt kế đỏ kèm dấu hỏi.', 'Brown bucket cross-section with ice, salt grains, brine, pop tube with bamboo stick, orange heat arrows, thermometer, and question mark.')
        },
        options: [
          { text: q('Muối hút hết hơi nóng trong thùng vào bên trong từng hạt muối, nhờ vậy mà nước đậu trong ống nguội đi', 'The salt soaks up all the warmth in the tub and holds it inside each grain, so the bean drink cools') },
          { text: q('Muối tan tạo nước muối đông dưới 0 °C, buộc đá tan thêm và lấy nhiệt của ống kem', 'Salt forms brine freezing below 0 °C, making ice melt and draw heat from the tube') },
          { text: q('Muối phủ lên mặt đá như tấm áo dày, giữ cho đá lâu tan nên cái lạnh của đá không thoát ra ngoài được', 'Salt covers the ice like a thick coat, so the ice melts slowly and its cold cannot escape') }
        ],
        answer: 1,
        reveal: q(
          'Muối tan vào lớp nước mỏng trên mặt đá thành dung dịch nước muối có nhiệt độ đông đặc dưới 0 °C. Đá phải tan thêm và lấy nhiệt từ ống kem xung quanh, kéo nhiệt độ thùng xuống sâu dưới 0 °C làm kem đông cứng.',
          'Salt dissolves into the thin film of water on ice, forming brine that freezes below 0 °C. Ice melts further and pulls heat from the pop tubes, dropping the bucket well below 0 °C so the pops freeze solid.'
        )
      },

      explore: {
        intro: q(
          'Thùng mẫu giả sử: 5 kg đá, 1 kg muối, sau 5 phút đo −10 °C. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline bucket: 5 kg ice, 1 kg salt, −10 °C after 5 min. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-salt-ice/lab',
        tasks: [
          { id: 'c8dk-t1', auto: true, text: q('Mở Thùng lạnh hơn hay bớt lạnh? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Colder or less cold? Get 4 cases right on the first guess.') },
          { id: 'c8dk-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8dk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm thùng đổi độ lạnh có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the cold have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đá thường chưa đủ làm đông cây cà rem?', 'Why is plain ice not cold enough to freeze ice pops?'),
            items: [
              { svg: figPlainIce, alt: altPlainIce,
                text: q('Đá thường đang **nóng chảy** trong nước giữ nguyên ở 0 °C, không tự lạnh sâu thêm.', 'Plain ice **melting** in water holds steady at 0 °C and cannot cool lower alone.') },
              { svg: figPlainIce, alt: altPlainIce,
                text: q('Nước đậu có đường có **nhiệt độ đông đặc** thấp hơn 0 °C nên chỉ đá thường khó làm cứng.', 'Sweetened bean drink has a **freezing point** below 0 °C, so plain ice cannot freeze it solid.') },
              { svg: figBrine, alt: altBrine,
                text: q('Rắc muối lên đá: muối (**chất tan**) tan vào nước (**dung môi**) thành **dung dịch** nước muối.', 'Salting ice lets salt (**solute**) dissolve in water (**solvent**) to form a brine **solution**.') },
              { svg: figHeat, alt: altHeat,
                text: q('Nước muối cần lạnh dưới 0 °C mới đông; đá tan thêm và nhận **truyền nhiệt** từ ống kem.', 'Brine needs temperatures below 0 °C to freeze; melting ice draws **heat transfer** from the tubes.') },
              { svg: figHeat, alt: altHeat,
                text: q('Khi nước đậu mất nhiệt xuống dưới nhiệt độ đông đặc của nó, cây kem cứng lại quanh que.', 'Once the sweet mix cools below its freezing point, the ice pop turns solid around the stick.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rắc muối cho đá lâu tan? Không: muối làm đá tan nhanh hơn để lấy nhiệt quanh nó.', 'Does salt keep ice from melting? No: salt makes ice melt faster and draw heat around it.') },
          {
            type: 'check',
            question: mc('c8dk-c1', 'explain',
              q('Giả sử hai thùng cùng lượng đá, cùng lượng muối; thùng trái dùng đá cục to, thùng phải dùng đá đập nhỏ; 5 phút sau thùng phải lạnh hơn hẳn. Vì sao?',
                'Suppose two buckets have equal ice and salt; left uses big ice chunks, right uses crushed ice; after 5 min right is much colder. Why?'),
              [
                [q('Đá cục to có nhiều khe hở nên muối rơi tuột hết xuống đáy, không giúp gì được', 'Big chunks leave wide gaps, so all the salt drops to the bottom and does no work'),
                  q('Cứ cho là muối có rơi bớt xuống. Vậy đá cỡ nào có nhiều chỗ cho muối bám vào hơn?', 'Say some salt does fall. Which size of ice still gives salt more places to touch?')],
                [q('Đá đập nhỏ có nhiều mặt ngoài chạm muối hơn nên tan nhanh, lấy nhiệt nhanh hơn', 'Crushed ice has more outer surface touching salt, melting and drawing heat faster'),
                  q('Đá nhỏ có tổng diện tích tiếp xúc với muối lớn hơn hẳn, giúp quá trình nóng chảy lấy nhiệt diễn ra nhanh hơn.', 'Crushed ice exposes far more surface area to salt, speeding up melting and heat absorption.'), true],
                [q('Lúc bị đập, đá mất bớt nhiệt nên mảnh nhỏ đã lạnh sẵn hơn cục to trước khi rải muối', 'Crushing makes ice lose heat, so the small bits were already colder before salting'),
                  q('Đập vụn rồi để yên, chưa có muối, thì nhiệt kế có tụt xuống sâu hơn không?', 'If you crush ice and add no salt, does the thermometer drop any lower?')],
                [q('Đá cục to có nhiều đá hơn đá đập nhỏ nên cần nhiều muối hơn mới lạnh bằng', 'Big chunks hold more ice than crushed ice, so they need more salt to get as cold'),
                  q('Đọc lại đề: lượng đá ở hai thùng có khác nhau không?', 'Read again: do the two tubs hold different amounts of ice?')]
              ],
              q('Cùng khối lượng đá và muối nhưng đá đập nhỏ có tổng diện tích mặt ngoài chạm muối lớn hơn nhiều so với đá cục to. Nhờ vậy đá nóng chảy nhanh hơn và lấy nhiệt nhanh hơn trong 5 phút đầu.',
                'For equal mass, crushed ice exposes far more outer surface to salt than big chunks. That speeds up melting and draws heat much faster during the first 5 minutes.'),
              { svg: figC1, alt: q('Hai thùng đá muối cùng lượng: thùng trái đá cục to, thùng phải đá đập nhỏ, hỏi vì sao thùng phải lạnh hơn.', 'Two equal salt-ice buckets: left has big chunks, right has crushed ice, asking why right gets colder.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ phòng thí nghiệm và lớp học', 'Measured figures from labs and classrooms'),
            items: [
              { svg: figRealNum, alt: q('Nước muối đậm tới khoảng 23% thì xuống chừng âm 21 độ C mới đông hết.', 'Brine near 23% concentration only freezes completely around minus 21 °C.'),
                text: q('Nước muối có **nồng độ phần trăm** khoảng 23% xuống tới chừng −21 °C mới đông hết.', 'Brine with a **percent concentration** near 23% stays liquid down to roughly −21 °C.') },
              { svg: figRealNum, alt: q('Trộn đá với muối ăn trong cốc xốp ở lớp học đo được khoảng âm 10 độ C.', 'Mixing ice and table salt in a classroom foam cup measures roughly minus 10 °C.'),
                text: q('Trộn đá và muối ăn trong cốc xốp ở lớp học đo được khoảng −10 °C.', 'Mixing ice and table salt in a classroom foam cup measures around −10 °C.') },
              { svg: figHeat, alt: altHeat,
                text: q('Nhờ lạnh sâu dưới 0 °C, nhiệt đi từ nước đậu qua vách ống nhôm ra hỗn hợp đá muối.', 'At well below 0 °C, heat flows from the sweet drink through the metal wall into the salt-ice.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Muối thấm qua ống làm kem mặn? Không: ống nhôm kín giữ kem ngọt, đá muối chỉ hút nhiệt bên ngoài.', 'Does salt seep through the tube into the pop? No: sealed aluminum keeps pops sweet while salt-ice cools outside.') },
          {
            type: 'check',
            question: mc('c8dk-c2', 'real-world',
              q('Giả sử đang giữa buổi, thùng bớt lạnh dần, trong thùng còn ít đá và nhiều nước muối. Làm cách nào hợp nhất để đông tiếp mẻ sau?',
                'Suppose mid-shift the bucket warms up with little ice left and lots of brine. Which step works best for the next batch?'),
              [
                [q('Chắt bớt nước, thêm đá đập nhỏ và muối theo từng lớp rồi đậy nắp', 'Drain extra brine, add fresh crushed ice and salt in layers, then close the lid'),
                  q('Chắt bớt nước loãng và thêm lớp đá đập nhỏ cùng muối mới giúp đá tiếp tục nóng chảy lấy nhiệt mạnh.', 'Draining extra brine and layering fresh crushed ice with salt restores rapid melting and cooling.'), true],
                [q('Đổ thêm nước lạnh cho ngập ống kem, vì nước chạm ống đều hơn các cục đá', 'Pour in cold water to cover the tubes, since water touches them more evenly than ice'),
                  q('Nước lã ấm hơn 0 °C và làm loãng nước muối — thêm nước lã có kéo thùng xuống dưới 0 °C được không?', 'Tap water is above 0 °C and dilutes brine—can it pull the bucket below 0 °C?')],
                [q('Rải thêm nhiều muối vào phần nước muối còn lại, vì càng mặn thì càng lạnh', 'Add plenty of salt to the brine that is left, since saltier always means colder'),
                  q('Nếu không còn đủ đá để nóng chảy tiếp thì rải thêm muối vào nước có lấy nhiệt mạnh được không?', 'Without enough ice left to melt, can adding salt to liquid brine absorb strong heat?')],
                [q('Để yên và đậy nắp thật kín, chờ thùng tự lạnh lại rồi mới bỏ mẻ sau vào', 'Leave it with the lid shut tight and wait for the tub to turn cold again by itself'),
                  q('Đậy kín giúp nhiệt vào chậm hơn. Nhưng thứ gì sẽ lấy bớt nhiệt đi để thùng lạnh lại?', 'A tight lid slows heat coming in. But what would take heat away to make it cold again?')]
              ],
              q('Để thùng lạnh sâu trở lại, cần chắt bớt phần nước muối đã loãng, rồi bổ sung đá đập nhỏ và muối theo từng lớp và đậy nắp để có đủ đá tiếp tục nóng chảy lấy nhiệt.',
                'To restore deep cooling, drain excess diluted brine, add fresh crushed ice and salt in layers, and close the lid so plenty of ice can melt and draw heat.'),
              { svg: figC2, alt: q('Thùng kem còn ít đá và nhiều nước muối, cột nhiệt kế dâng lên, hỏi làm cách nào hợp nhất cho mẻ sau.', 'Bucket with little ice, high brine, and rising thermometer, asking the best step for the next batch.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đá trộn muối lạnh hơn đá thường nhiều; không cầm tay trần, không áp vào da, không ngậm; người lớn đeo găng dày khi làm.', 'Salt-ice is far colder than plain ice; never touch bare-handed, press on skin, or put in your mouth; adults must wear thick gloves.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đá thường 0 độ C, đá muối dưới 0 độ C, đá tan lấy nhiệt, người lớn đeo găng dày.', 'Summary of four points: plain ice 0 °C, salt ice below 0 °C, melting draws heat, wear thick gloves.') },
        keyPoints: [
          { svg: figPlainIce, alt: altPlainIce, text: q('Đá thường đang tan giữ ở 0 °C, chưa đủ đông kem có đường.', 'Plain melting ice stays at 0 °C, not cold enough for sweet pops.') },
          { svg: figBrine, alt: altBrine, text: q('Muối tan vào nước đá tạo dung dịch nước muối đông dưới 0 °C.', 'Salt dissolves in meltwater to form brine freezing below 0 °C.') },
          { svg: figHeat, alt: altHeat, text: q('Đá tan thêm lấy nhiệt từ ống kem qua vách ống nhôm.', 'Melting ice draws heat from the sweet mix through the tube wall.') },
          { svg: figRealNum, alt: q('Đá trộn muối rất lạnh; không cầm tay trần, người lớn đeo găng dày.', 'Salt-ice is very cold; never touch bare-handed, adults wear thick gloves.'),
            text: q('Đá muối rất lạnh: không chạm tay trần, người lớn đeo găng dày.', 'Salt-ice is freezing cold: never touch bare-handed; adults wear thick gloves.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối Dung dịch và nồng độ: muối là chất tan, nước đá tan là dung môi tạo nước muối.', 'Links to Solutions: salt is the solute and meltwater is the solvent forming brine.') },
          { lesson: 'c8-salts', note: q('Nối Muối: muối ăn (NaCl) tan tốt trong nước, được dùng trong thùng làm cà rem.', 'Links to Salts: table salt (NaCl) dissolves well in water inside ice-pop buckets.') }
        ]
      },

      practice: {
        questions: [
          mc('c8dk-p1', 'connect',
            q('Nối Dung dịch: giả sử người lớn đo nước muối ở đáy thùng lúc đầu được 24%, 1 giờ sau còn 15%, không ai thêm nước hay lấy muối ra. Vì sao?',
              'Link to Solutions: suppose adults measure bottom brine at 24% initially and 15% after 1 hour, with no water added or salt removed. Why?'),
            [
              [q('Muối lắng bớt xuống đáy thùng nên phần nước ở trên nhạt hơn lúc mới rải', 'Some salt settled at the bottom, so the water above it is weaker than at the start'),
                q('Đề nói đo ở chỗ nào trong thùng? Nếu muối lắng xuống thì chỗ ấy phải mặn hơn hay nhạt đi?', 'Where was it measured? If salt settled, should that spot get saltier or weaker?')],
              [q('Muối bám hết lên mặt mấy cục đá còn lại nên trong nước chẳng còn bao nhiêu muối', 'The salt stuck to the remaining ice, so there is not much salt left in the water'),
                q('Muối chạm đá ướt thì nằm yên hay tan vào nước? Rồi trong thùng có gì tăng lên?', 'When salt meets wet ice, does it stay put or dissolve? And what grows in the tub?')],
              [q('Đá trong thùng tan thêm thành nước làm lượng dung môi tăng lên, nên dung dịch loãng dần', 'Extra ice melted into water, adding more solvent so the brine grew more dilute'),
                q('Đá nóng chảy thêm tạo thêm nước (dung môi) trong khi lượng muối không đổi, làm nồng độ phần trăm giảm từ 24% xuống 15%.', 'Melting ice added more water (solvent) while salt stayed fixed, lowering concentration from 24% to 15%.'), true],
              [q('Nước muối càng lạnh thì chứa được càng ít muối, nên muối tách ra và nồng độ giảm', 'The colder the brine, the less salt it can hold, so salt drops out and the percent falls'),
                q('Ý hay, nhưng nếu muối tách ra nhiều thế thì đáy thùng phải đọng muối. Đá trong thùng thì biến thành gì?', 'Good idea, but that much salt would pile up at the bottom. And what is the ice turning into?')]
            ],
            q('Trong 1 giờ, đá trong thùng tiếp tục nóng chảy thành nước. Lượng muối (chất tan) giữ nguyên nhưng lượng nước (dung môi) tăng lên, làm dung dịch nước muối loãng dần từ 24% xuống 15%.',
              'Over 1 hour, more ice melts into liquid water. Salt (solute) stays unchanged while water (solvent) increases, diluting the brine from 24% down to 15%.'),
            { svg: figP1, alt: q('Ô lúc đầu 24% nối mũi tên sang ô sau 1 giờ 15%, hỏi không thêm nước vì sao nồng độ giảm.', 'Box at start 24% pointing to 15% after 1 hour, asking why concentration dropped without added water.') }),
          mc('c8dk-p2', 'find-error',
            q('Bạn Vy nói: "Muối để trong hũ sờ đâu có lạnh, chắc ông Tư phải ướp lạnh muối trước rồi muối mới truyền cái lạnh sang đá." Bạn Vy nhầm chỗ nào?',
              'Vy says: "Salt in the jar does not feel cold, so Mr. Tu must chill the salt first to pass coldness to the ice." Where is Vy wrong?'),
            [
              [q('Muối phải để nguội bằng đá trước, nếu không thì muối ấm sẽ làm kem chảy ra', 'The salt must first be as cold as the ice, or warm salt will melt the ice pops'),
                q('Có một kí muối ấm giữa năm kí đá. Chừng đó hơi ấm so với phần nhiệt đá lấy đi thì nhiều hay ít?', 'One kilo of warm salt among five of ice: is its warmth much beside the heat the ice takes up?')],
              [q('Muối trong hũ vốn lạnh hơn nước đá, chỉ là hạt nhỏ quá nên tay mình không thấy lạnh', 'Salt in the jar is colder than ice; the grains are just too small for our hands to feel it'),
                q('Cắm nhiệt kế vào hũ muối để trong bếp thì con đoán nó chỉ bao nhiêu độ?', 'Put a thermometer in a salt jar in the kitchen. What do you think it would read?')],
              [q('Muối không liên quan tới độ lạnh, nó chỉ giữ cho mấy cục đá không dính vào nhau', 'Salt has nothing to do with the cold; it only keeps the ice lumps from sticking together'),
                q('Nếu vậy thì thùng có muối và thùng không muối phải lạnh như nhau. Nhiệt kế có cho thấy vậy không?', 'Then tubs with and without salt should be equally cold. Is that what the thermometer shows?')],
              [q('Muối không cần lạnh sẵn; muối làm đá tan thêm và đá lấy nhiệt xung quanh nên thùng lạnh sâu', 'Salt needs no pre-chilling; it makes ice melt and absorb surrounding heat to cool'),
                q('Muối ở nhiệt độ thường vẫn làm đá nóng chảy và hấp thụ nhiệt từ xung quanh để hạ nhiệt độ thùng.', 'Room-temperature salt still drives ice to melt and absorb surrounding heat, cooling the bucket.'), true]
            ],
            q('Muối không cần ướp lạnh sẵn và cũng không tự tạo ra lạnh. Khi muối tan vào nước trên mặt đá, đá phải nóng chảy thêm và lấy nhiệt từ xung quanh, kéo nhiệt độ cả thùng tụt sâu xuống dưới 0 °C.',
              'Salt does not need pre-chilling and does not create cold. Dissolving salt makes ice melt further and absorb surrounding heat, pulling the whole bucket well below 0 °C.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Vy cho rằng ông Tư phải ướp lạnh muối trước, hỏi bạn Vy nhầm ở chỗ nào.', 'Frame quoting Vy saying Mr. Tu must chill the salt first, asking where Vy is wrong.') }),
          mc('c8dk-p3', 'what-if',
            q('Giả sử một ống kem bị hở nắp, nước muối tràn vào một ít. Cây kem trong ống ấy ra sao so với ống kín, vì sao?',
              'Suppose one pop tube has an open lid and some brine splashes in. How does that pop compare with a sealed tube, and why?'),
            [
              [q('Kem bị mặn nhưng đông nhanh hơn, vì nước muối lạnh nằm sát ngay trong ống kem', 'It turns salty but freezes faster, as the cold brine now sits right inside the tube'),
                q('Nước muối đem hơi lạnh vào thật. Nhưng nước có muối thì đông ở mức nào so với nước đậu thường?', 'Brine does bring cold in. But at what level does salty water freeze, compared with the plain drink?')],
              [q('Kem bị mặn và khó đông cứng hơn vì nước trong ống đậm chất tan hơn nên cần lạnh hơn nữa', 'The pop turns salty and harder to freeze solid as extra solute lowers freezing point'),
                q('Nước muối lọt vào làm kem bị mặn, đồng thời tăng lượng chất tan trong ống khiến nhiệt độ đông đặc hạ thấp hơn nữa.', 'Brine makes the pop salty and adds solute inside the tube, requiring an even lower temperature to freeze.'), true],
              [q('Kem bị mặn, còn lúc đông cứng thì y như ống kín, vì hai ống nằm chung một thùng', 'It turns salty but hardens at the same time as the sealed tube, as both share one tub'),
                q('Nhớ lại tác dụng của muối với nước: thêm muối vào nước đậu có đổi nhiệt độ đông đặc của nó không?', 'Recall salt’s effect on water: does adding salt to the bean mix change its freezing point?')],
              [q('Kem vẫn ngọt như thường, vì nước muối nặng nên nằm yên dưới đáy ống, không hoà vào nước đậu', 'It stays sweet, since the heavy brine sits at the bottom of the tube and does not mix in'),
                q('Ông Tư còn lắc ống luôn tay. Vậy nước muối có nằm yên một chỗ được không?', 'He keeps shaking the tubes too. Could the brine really stay in one place?')]
            ],
            q('Nước muối tràn vào làm nước đậu có vị mặn và chứa nhiều chất tan hơn. Nhiệt độ đông đặc của hỗn hợp trong ống hạ xuống thấp hơn nữa nên cây kem khó đông cứng hơn hẳn ống kín.',
              'Splashed brine makes the mix salty and raises its solute content. Its freezing point drops even lower, making that pop much harder to freeze solid than a sealed one.'),
            { svg: figP3, alt: q('Thùng kem có mũi tên xanh chỉ nước muối tràn vào miệng ống kem hở nắp, hỏi cây kem sẽ ra sao.', 'Bucket with blue arrow showing brine splashing into an open pop tube, asking what happens to the pop.') }),
          {
            id: 'c8dk-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử thùng có 4,25 kg đá và 0,75 kg muối; mới có 3 kg đá tan thành nước, muối đã tan hết. Nồng độ phần trăm của nước muối lúc đó là bao nhiêu?',
              'Suppose a bucket holds 4.25 kg of ice and 0.75 kg of salt; at measurement only 3 kg of ice has melted and all salt dissolved in it. What is the brine’s percent concentration?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 4,25 kg đá và 0,75 kg muối, mới 3 kg đá tan, muối tan hết, hỏi nồng độ nước muối mấy phần trăm.', 'Box showing 4.25 kg ice and 0.75 kg salt, only 3 kg ice melted and all salt dissolved, asking brine percent concentration.') },
            answer: 20, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 25, feedback: q('Con đang chia khối lượng muối cho khối lượng nước (3 kg), quên cộng muối vào dung dịch nhé?', 'You divided salt mass by water mass (3 kg) and forgot to add salt to get solution mass?') },
              { value: 15, feedback: q('Con đang cộng luôn phần đá chưa tan thành 5 kg; phần đá cứng có nằm trong dung dịch lỏng không?', 'You included the unmelted solid ice to get 5 kg—is unmelted ice part of the liquid solution?') },
              { value: 0.2, feedback: q('Con đã tìm đúng tỉ số thập phân rồi; đề hỏi nồng độ phần trăm (%) nên cần nhân mấy nữa?', 'You found the right decimal ratio; what do you multiply by to express percent concentration (%)?') }
            ],
            wrongFeedback: q('Kiểm lại khối lượng dung dịch lỏng (nước đá đã tan cộng muối) rồi lấy khối lượng muối chia cho dung dịch nhân 100% nhé?', 'Recheck liquid solution mass (melted ice plus salt), then divide salt mass by solution mass times 100%?'),
            hint: q('Phần đá đã tan thành nước là mấy kg? Cộng thêm 0,75 kg muối ra khối lượng dung dịch là mấy kg?', 'How many kg of ice melted into water? Add 0.75 kg of salt to get what total solution mass?'),
            explain: q('Khối lượng dung dịch nước muối là 3 + 0,75 = 3,75 kg (không tính phần đá chưa tan). Nồng độ phần trăm là 0,75 : 3,75 × 100% = 20%.',
              'Liquid brine mass is 3 + 0.75 = 3.75 kg (excluding unmelted ice). Percent concentration is 0.75 / 3.75 × 100% = 20%.')
          },
          {
            id: 'c8dk-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc rải đá muối vào thùng tới khi rút được cây cà rem cứng.',
              'Put the 5 stages from layering ice and salt in the bucket to pulling out a solid ice pop in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Đá và muối được rải xen lớp quanh ống kem', 'Ice and salt are layered around the pop tubes') },
              { text: q('Muối tan vào lớp nước mỏng trên mặt đá', 'Salt dissolves into the thin water film on the ice') },
              { text: q('Đá tan thêm, lấy nhiệt của ống kem', 'More ice melts, drawing heat from the pop tubes') },
              { text: q('Nước đậu trong ống lạnh xuống dưới 0 °C', 'The bean drink in the tubes cools below 0 °C') },
              { text: q('Kem cứng lại quanh que tre', 'The pop freezes solid around the bamboo stick') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Rải xen lớp đá muối -> muối tan vào lớp nước mặt đá -> đá tan thêm lấy nhiệt ống kem -> nước đậu lạnh dưới 0 °C -> kem cứng quanh que tre.',
              'Layer ice and salt -> salt dissolves on ice -> melting draws heat -> drink cools below 0 °C -> pop freezes around the stick.')
          },
          mc('c8dk-p6', 'real-world',
            q('Bảng bốn mẻ giả sử: ông Tư cần thùng lạnh từ −12 °C trở xuống (−14 lạnh hơn −12) và tốn không quá 2 kg muối. Chọn mẻ nào?',
              'Table of four supposed batches: Mr. Tu needs the bucket at −12 °C or colder (−14 is colder than −12) and at most 2 kg of salt. Which batch fits?'),
            [
              [q('Mẻ A, vì nhiệt độ xuống tới −18 °C là lạnh sâu nhất trong cả bốn mẻ', 'Batch A, reaching −18 °C, the coldest temperature in the whole table'),
                q('Mẻ A lạnh tới −18 °C nhưng tốn 3,5 kg muối có nằm trong mức không quá 2 kg không?', 'Batch A hits −18 °C, yet is 3.5 kg of salt within the 2 kg limit?')],
              [q('Mẻ B, vì chỉ tốn 0,5 kg muối nên tiết kiệm muối nhất bảng', 'Batch B, using only 0.5 kg of salt, the lowest salt amount'),
                q('Mẻ B tốn 0,5 kg muối nhưng nhiệt độ −4 °C có lạnh từ −12 °C trở xuống không?', 'Batch B uses 0.5 kg of salt, yet is −4 °C at or colder than −12 °C?')],
              [q('Mẻ C, lạnh tới −14 °C và chỉ dùng 1,6 kg muối, đạt cả hai mức', 'Batch C: reaches −14 °C and uses 1.6 kg of salt, meeting both'),
                q('Mẻ C đạt đồng thời hai mức: −14 °C (lạnh hơn −12 °C) và 1,6 kg muối (≤ 2 kg).', 'Batch C meets both targets: −14 °C (colder than −12 °C) and 1.6 kg salt (≤ 2 kg).'), true],
              [q('Mẻ D, đạt −9 °C và dùng 2,4 kg muối, nằm ở mức trung bình bảng', 'Batch D, reaching −9 °C and using 2.4 kg of salt in the middle'),
                q('So −9 °C với −12 °C và 2,4 kg với 2 kg xem mẻ D có đạt điều kiện nào không?', 'Compare −9 °C with −12 °C and 2.4 kg with 2 kg—does Batch D pass either?')]
            ],
            q('Chỉ mẻ C đạt cả hai điều kiện: nhiệt độ −14 °C lạnh hơn mức −12 °C và lượng muối 1,6 kg không quá 2 kg. Mẻ A tốn quá nhiều muối (3,5 kg), mẻ B chưa đủ lạnh (−4 °C), mẻ D trượt cả hai.',
              'Only Batch C passes both rules: −14 °C is colder than −12 °C and 1.6 kg of salt is within 2 kg. Batch A uses too much salt (3.5 kg), B is too warm (−4 °C), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn mẻ giả sử: A −18 °C và 3,5 kg; B −4 và 0,5; C −14 và 1,6; D −9 và 2,4.', 'Table of four supposed batches: A −18 °C and 3.5 kg; B −4 and 0.5; C −14 and 1.6; D −9 and 2.4.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về thùng trái đông chậm có vũng nước mặn, phép thử lượng muối và lời em nhỏ muốn áp đá muối vào tay.',
          'Three supposed cases on a slow-freezing leaking bucket, a fair salt-amount test, and a sibling pressing salt-ice on skin.'
        ),
        questions: [
          mc('c8dk-a1', 'real-world',
            q('Giả sử hai thùng cùng cỡ, đá, muối, làm cùng lúc; thùng phải đông sau 20 phút, thùng trái 40 phút vẫn sệt, chân thùng trái có vũng nước mặn. Nghi gì và kiểm sao?',
              'Suppose two identical buckets start together; right freezes in 20 min, left is still soft at 40 min with a salty puddle underneath. What to suspect and how to test?'),
            [
              [q('Nghi thùng trái rò mất nước muối lạnh nên ống kem chạm đá ít chỗ; người lớn trám rò, làm lại hai thùng y nhau, đo nhiệt mỗi 5 phút', 'Left leaks cold brine so tubes touch less ice; seal it, redo both buckets, and measure every 5 min'),
                q('Thùng rò làm mất lớp nước muối lạnh ôm quanh ống kem; trám rò rồi lặp lại hai thùng y hệt và đo nhiệt mỗi 5 phút sẽ kiểm chứng rõ.', 'A leak drains cold brine around the tubes; sealing it, repeating both buckets identically, and measuring every 5 min tests this cleanly.'), true],
              [q('Nghi muối bên trái bị ẩm nên kém mặn; mua bao muối mới, rải gấp đôi vào thùng trái rồi xem có đông nhanh hơn không', 'Suspect damp, weak salt on the left; buy a new bag, add twice as much to the left tub and see if it freezes faster'),
                q('Muối ẩm thì vẫn là muối. Còn vũng nước mặn dưới chân thùng ở đâu ra?', 'Damp salt is still salt. And where did the salty puddle under the tub come from?')],
              [q('Nghi nước đậu bên trái ngọt hơn nên khó đông; pha lại nước đậu thật nhạt cho thùng trái rồi làm thêm một mẻ nữa', 'Suspect a sweeter drink on the left; mix a much weaker one for the left tub and make another batch'),
                q('Ngọt hơn thì khó đông hơn thật. Nhưng ý ấy có giải thích được vũng nước mặn không?', 'A sweeter mix is harder to freeze, true. But does that explain the salty puddle?')],
              [q('Nghi thùng trái nằm chỗ nắng hơn nên nóng; dời thùng trái vào chỗ mát rồi chờ thêm 40 phút nữa xem kem có cứng không', 'Suspect the left tub stood in more sun; move it to the shade and wait 40 more minutes to see if the pops harden'),
                q('Nắng thì làm thùng ấm lên. Còn nước mặn chảy ra tới dưới chân thùng là vì sao?', 'Sun would warm the tub. But why has salty water ended up under it?')]
            ],
            q('Vũng nước mặn dưới chân thùng trái gợi ý thùng bị rò: nước muối lạnh chảy mất khiến ống kem chỉ còn chạm đá ở vài chỗ nên truyền nhiệt kém. Người lớn trám chỗ rò, làm lại hai thùng y nhau và đo nhiệt kế mỗi 5 phút.',
              'The salty puddle beneath the left bucket suggests a leak draining cold brine so the tubes touch ice at few spots. Adults seal the leak, repeat both buckets identically, and log thermometer readings every 5 minutes.'),
            { svg: figA1, alt: q('Hai thùng kem: thùng trái đông chậm 40 phút có vũng nước mặn dưới chân, thùng phải đông sau 20 phút, hỏi nghi gì và kiểm sao.', 'Left bucket still soft at 40 min with salty puddle underneath versus right frozen in 20 min, asking what to suspect and test.') }),
          mc('c8dk-a2', 'real-world',
            q('Giả sử một nhóm muốn biết thêm muối có làm thùng lạnh hơn không (người lớn đeo găng làm). Bày thử sao cho công bằng?',
              'Suppose a group tests whether adding more salt makes a bucket colder (adults wearing gloves). How to run a fair test?'),
            [
              [q('Cho nhiều muối vào cốc xốp nhỏ đựng đá đập vụn, còn ít muối vào cốc thuỷ tinh to đựng đá cục lớn', 'Put more salt in a small foam cup of crushed ice and less salt in a large glass of big ice cubes'),
                q('Khác cỡ cốc, khác chất liệu cốc và khác cỡ đá thì làm sao biết chênh lệch nhiệt là do lượng muối?', 'Different cup sizes, materials, and ice sizes hide whether salt amount caused the temperature difference.')],
              [q('Dùng hai cốc giống nhau nhưng cốc nhiều muối khuấy đều 5 phút rồi đo, còn cốc ít muối để yên 1 phút đã đo', 'Use two equal cups, stirring the high-salt cup for 5 min before reading while reading the low-salt cup after 1 min'),
                q('Khác cách khuấy và khác thời gian đọc nhiệt kế thì phép so sánh giữa hai cốc có công bằng không?', 'Changing stirring and timing between the two cups makes the comparison unfair.')],
              [q('Làm đúng một cốc duy nhất rải thật nhiều muối rồi ước lượng độ lạnh bằng cách nhìn lớp sương ngoài vỏ cốc', 'Make just one cup with lots of salt and guess how cold it got by eyeing frost on the outside'),
                q('Không có cốc ít muối để đối chiếu và không dùng nhiệt kế thì sao biết thêm muối có lạnh hơn không?', 'Without a lower-salt cup to compare and without a thermometer, how can you tell if more salt gets colder?')],
              [q('Các cốc xốp giống nhau, cùng đá đập cùng cỡ; chỉ đổi muối; khuấy và đo cùng phút; mỗi mức vài cốc', 'Same foam cups and equal crushed ice; vary only salt amount; stir and time alike; several cups per level'),
                q('Giữ nguyên cốc xốp, lượng và cỡ đá, cách khuấy và thời gian đo trên nhiều cốc lặp lại, chỉ đổi lượng muối là công bằng.', 'Holding cup type, ice mass and size, stirring, and timing fixed across repeated cups while varying only salt is fair.'), true]
            ],
            q('Phép thử công bằng dùng các cốc xốp giống nhau, cùng lượng đá đập cùng cỡ, chỉ đổi lượng muối; khuấy như nhau, đọc nhiệt kế sau cùng số phút và làm vài cốc cho mỗi mức để tránh sai lệch ngẫu nhiên.',
              'A fair test uses identical foam cups with equal amounts of same-sized crushed ice, varying only salt mass, stirring alike, reading thermometers after equal minutes, and repeating several cups per level.'),
            { svg: figA2, alt: q('Hai khung trung tính cốc ít muối và cốc thêm muối, hỏi bày thử công bằng kiểm tra thêm muối có lạnh hơn không.', 'Two neutral frames for less salt and more salt cups, asking how to run a fair test.') }),
          {
            id: 'c8dk-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Vậy rắc muối lên cục đá rồi áp vô tay cho mát hơn nữa!". Con trả lời em thế nào?',
              'A younger sibling says: "Let’s sprinkle salt on an ice cube and press it on my hand to cool down faster!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi rắc muối lên đá áp vô tay cho mát, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to press salted ice on their hand, asking how you reply.') },
            points: [
              q('Không được làm vậy: đá rắc muối lạnh sâu hơn đá thường rất nhiều (dưới 0 °C).', 'Do not do that: salted ice gets far colder than plain ice (well below 0 °C).'),
              q('Áp trực tiếp đá muối lên da có thể làm da bị thương do lạnh nhanh chóng.', 'Pressing salted ice straight onto skin can cause painful cold injury quickly.'),
              q('Muốn mát tay thì dùng khăn ướt hoặc rửa tay bằng nước mát là an toàn.', 'To cool down safely, use a cool damp cloth or rinse hands with cool water.')
            ],
            model: q(
              'Không được đâu em ơi! Đá rắc muối lạnh sâu hơn đá thường nhiều lắm, có thể tụt xuống âm mười mấy độ lận. Áp thẳng lên tay là da dễ bị thương do lạnh ngay. Em muốn mát thì lấy khăn thấm nước mát lau tay, đừng bao giờ cầm tay trần hay áp đá muối lên da nhé.',
              'No, never do that! Salted ice gets far colder than plain ice—well below zero. Pressing it straight on your hand can quickly injure your skin from extreme cold. If you want to cool off, use a cool damp cloth instead and never touch salted ice bare-handed.'
            ),
            explain: q('Câu trả lời cần ngăn ngay vì đá muối lạnh hơn đá thường nhiều, áp vào da có thể gây thương do lạnh, và gợi cách làm mát an toàn bằng khăn ướt.',
              'A good reply stops the sibling right away because salted ice is far colder than plain ice and can injure skin, suggesting a cool damp cloth instead.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn lấy hai chén, mỗi chén 3 cục đá bằng nhau; người lớn rắc 1 muỗng muối vào một chén; con không chạm vào đá, chỉ nhìn đồng hồ và ghi xem chén nào có nhiều nước hơn sau 5, 10, 15 phút; làm 2 lần; viết 2 câu nói con thấy gì và vì sao; xong thì đổ đá muối vào bồn rửa.',
          'At-home task: with an adult, take two bowls with 3 equal ice cubes each; the adult sprinkles 1 spoon of salt into one bowl; do not touch the ice—watch the clock and note which bowl has more meltwater at 5, 10, and 15 min; repeat 2 times; write 2 sentences on what you saw and why; pour the salt-ice down the sink.'
        )
      },

      review: {
        cards: [
          { id: 'c8dk-r1', front: q('Đá thường đang tan trong nước giữ nhiệt độ ở mức nào?', 'What temperature does plain melting ice in water hold?'),
            back: q('Giữ nguyên ở 0 °C, nên chưa đủ lạnh để làm đông cứng nước đậu có đường.', 'It stays steady at 0 °C, which is not cold enough to freeze sweetened bean drink solid.') },
          { id: 'c8dk-r2', front: q('Khi rắc muối lên đá, chất nào là chất tan và chất nào là dung môi?', 'When salting ice, which is the solute and which is the solvent?'),
            back: q('Muối ăn là chất tan, lớp nước mỏng trên mặt đá là dung môi tạo thành dung dịch nước muối.', 'Table salt is the solute and meltwater on the ice is the solvent forming brine.') },
          { id: 'c8dk-r3', front: q('Vì sao trộn muối với đá lại làm thùng cà rem lạnh sâu dưới 0 °C?', 'Why does mixing salt with ice chill the bucket well below 0 °C?'),
            back: q('Nước muối có nhiệt độ đông đặc dưới 0 °C; đá phải tan thêm và lấy nhiệt từ ống kem xung quanh.', 'Brine freezes below 0 °C; ice melts further and draws heat from the pop tubes around it.') },
          { id: 'c8dk-r4', front: q('Nước muối đậm khoảng 23% xuống khoảng mấy độ mới đông hết?', 'Around what temperature does 23% brine freeze completely?'),
            back: q('Xuống tới khoảng −21 °C; còn trong cốc đá muối ở lớp học đo được khoảng −10 °C.', 'Down to roughly −21 °C; a classroom salt-ice cup measures about −10 °C.') },
          { id: 'c8dk-r5', front: q('Cần nhớ quy tắc an toàn nào khi làm việc với đá trộn muối?', 'What safety rules apply when working with salted ice?'),
            back: q('Không cầm tay trần, không áp vào da, không ngậm; người lớn phải đeo găng dày khi làm.', 'Never touch bare-handed, press on skin, or put in your mouth; adults wear thick gloves.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
