/* Lesson: p8-chick-lamp — Bóng đèn úm gà: sao gà con lúc chụm, lúc tản? /
 * The brooder lamp: why do chicks huddle, then scatter?
 * Bài mở rộng phần Sự truyền nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-cz-why: p8cz-c1 p8cz-p1 p8cz-p2 p8cz-p3 p8cz-a1
 * - p8-cz-act: p8cz-c2 p8cz-p4 p8cz-p5 p8cz-p6 p8cz-a2 p8cz-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Small and backyard poultry, Đại học Kentucky, https://poultry.extension.org/articles/poultry-management/brooding-poultry-hatchlings/ [trích]:
 *   90–95 độ F (32–35 độ C) lúc đầu, mỗi tuần bớt 5 độ F (gần 3 độ C); đèn sưởi treo ít nhất 18 inch (khoảng 45 cm),
 *   mỗi tuần kéo lên 2 inch (khoảng 5 cm); tia nhiệt làm ấm vật chứ không làm ấm không khí; gà chụm là lạnh, tránh xa là nóng.
 * - Đại học Missouri, https://extension.missouri.edu/media/wysiwyg/Extensiondata/Pub/pdf/agguides/poultry/g08351.pdf [trích]:
 *   xem cách gà đứng để chỉnh độ cao đèn; gà nóng thì há mỏ thở, ra sát vách.
 * - Đại học New Hampshire, https://extension.unh.edu/sites/default/files/migrated_unmanaged_files/Resource001089_Rep1360.pdf [trích]:
 *   có gió lùa thì gà dồn về một phía; vừa ấm thì gà tản đều.
 * - Lớp Học Trực Quan, https://www.youtube.com/watch?v=KEFI1T62QFk [xem]:
 *   ba cách truyền nhiệt; tấm gỗ chắn giữa đèn và bình thì nhiệt độ trong bình giảm; vật sẫm màu hấp thụ tia nhiệt nhiều hơn.
 * - DoodleScience, https://www.youtube.com/watch?v=tZliZyoYT80 [xem]:
 *   vật càng nóng phát tia nhiệt càng nhiều; mặt bóng phản xạ, mặt đen hấp thụ.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BOX = '#d97706', CHAFF = '#fef3c7', RAY = '#f97316', CHICK = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|°C|%|tuần|phút|câu|lần)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|°C|%|weeks?|min|sentences?|times?)(?![a-z²])/g, '$1\u00a0$2');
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

  function brooderBox(x, y, w, h) {
    return rect(x, y + h - 14, w, 14, CHAFF, BOX, 1.4, 2) +
      path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, BOX, 2.8);
  }

  function lamp(cx, cy, rays, led) {
    var bulbCol = led ? '#e0f2fe' : '#fde047';
    var bulbStroke = led ? BLUE : RAY;
    var s = path('M' + cx + ',12 V' + (cy - 10), LINE, 2) +
      path('M' + (cx - 20) + ',' + (cy + 4) + ' L' + (cx - 9) + ',' + (cy - 10) + ' H' + (cx + 9) + ' L' + (cx + 20) + ',' + (cy + 4) + ' Z', LINE, 1.5, '#cbd5e1') +
      '<circle cx="' + cx + '" cy="' + (cy + 6) + '" r="7" fill="' + bulbCol + '" stroke="' + bulbStroke + '" stroke-width="1.5"/>';
    if (rays) {
      [-24, 0, 24].forEach(function (dx) {
        s += path('M' + (cx + dx * 0.35) + ',' + (cy + 15) + ' L' + (cx + dx) + ',' + (cy + 52), RAY, 2);
      });
    }
    return s;
  }

  function chick(cx, cy, flip) {
    var d = flip ? -1 : 1;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="7.5" fill="' + CHICK + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
      path('M' + (cx + 6.5 * d) + ',' + (cy - 2) + ' L' + (cx + 12 * d) + ',' + cy + ' L' + (cx + 6.5 * d) + ',' + (cy + 2) + ' Z', RAY, 1, RAY);
  }

  function thermo(x, y, h, fillH) {
    return rect(x, y, 8, h, '#f8fafc', LINE, 1.2, 3) +
      rect(x + 2, y + h - fillH - 2, 4, fillH, RED, null, 0, 1);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    brooderBox(26, 62, 160, 68) + lamp(106, 36, true) + chick(92, 108) + chick(106, 108) + chick(120, 108, true) +
    brooderBox(214, 62, 160, 68) + lamp(294, 24, true) + chick(244, 108) + chick(294, 108) + chick(344, 108, true) +
    lab(106, 162, 'chụm lại', 'huddled', BLUE, 22) +
    lab(294, 162, 'tản đều ra', 'spread out', GREEN, 22) +
    same(200, 214, '?', RED, 26),
    236
  );

  var figDown = card(
    brooderBox(80, 66, 240, 64) + chick(170, 108) + chick(200, 108) + chick(230, 108, true) +
    lab(200, 168, 'lông tơ mỏng, mau lạnh', 'thin down loses warmth', BLUE, 22),
    210
  );

  var figRays = card(
    brooderBox(80, 66, 240, 64) + lamp(200, 32, true) + chick(176, 108) + chick(224, 108, true) +
    lab(200, 168, 'tia nhiệt đi thẳng xuống', 'thermal rays travel straight', RAY, 22),
    210
  );

  var figAir = card(
    brooderBox(80, 66, 240, 64) + lamp(200, 32, true) + chick(200, 108) + thermo(276, 72, 38, 12) +
    lab(200, 168, 'vật hấp thụ tia mới ấm', 'objects absorb rays, warm up', RED, 22),
    210
  );

  var figNear = card(
    brooderBox(26, 68, 160, 60) + lamp(106, 44, true) + chick(106, 106) +
    brooderBox(214, 68, 160, 60) + lamp(294, 24, true) + chick(294, 106) +
    lab(106, 164, 'gần: nhiều tia', 'near: dense', RED, 22) +
    lab(294, 164, 'xa: ít tia', 'far: weaker', BLUE, 22),
    206
  );

  var figRealNum = card(
    lab(200, 26, 'Mức tham khảo úm gà con', 'Chick brooding guide', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 86, 'Tuần đầu: 32–35 °C', 'Week 1: 32–35 °C', RED, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Đèn cao ít nhất 45 cm', 'Lamp at least 45 cm high', BLUE, 22),
    208
  );

  var figWatch = card(
    brooderBox(80, 62, 240, 68) + lamp(200, 32, true) + chick(124, 108) + chick(176, 108) + chick(224, 108, true) + chick(276, 108, true) +
    lab(200, 168, 'nhìn gà đứng biết ấm vừa', 'chick spacing shows warmth', GREEN, 22),
    210
  );

  var figSummary = card(
    brooderBox(80, 54, 240, 60) + lamp(200, 26, true) + chick(134, 94) + chick(200, 94) + chick(266, 94, true) +
    path('M200,132 V240', '#cbd5e1', 2) +
    lab(100, 162, 'tia đi thẳng', 'straight rays', RAY, 22) +
    lab(300, 162, 'vật hấp thụ', 'absorbs rays', RED, 22) +
    lab(100, 214, 'chụm: lạnh', 'huddle: cold', BLUE, 22) +
    lab(300, 214, 'tản: vừa ấm', 'even: comfy', GREEN, 22),
    256
  );

  var figC1 = card(
    brooderBox(56, 62, 288, 68) + lamp(200, 32, true) +
    rect(196, 62, 8, 56, '#92400e', LINE, 1.4, 2) +
    thermo(90, 74, 34, 16) + thermo(302, 74, 34, 16) +
    chick(236, 108) + chick(262, 108) + chick(282, 108, true) +
    lab(102, 162, '27 °C: trống', '27 °C: empty', SLATE, 22) +
    lab(298, 162, '27 °C: có gà', '27 °C: chicks', INK, 22) +
    lab(200, 224, 'sao gà bỏ nửa bị chắn?', 'why leave blocked side?', RED, 22),
    262
  );

  var figC2 = card(
    brooderBox(66, 62, 268, 68) + lamp(200, 32, true) +
    chick(86, 108) + chick(106, 108) + chick(294, 108, true) + chick(314, 108, true) +
    lab(200, 166, 'gà sát vách, há mỏ thở', 'at walls, panting', RED, 22) +
    lab(200, 226, 'ngoại nên làm gì trước?', 'what should Grandma do?', RED, 22),
    264
  );

  var figP1 = card(
    brooderBox(80, 66, 240, 64) + lamp(200, 32, false) +
    go(152, 46, 152, 18, BLUE, 2.8) + go(248, 46, 248, 18, BLUE, 2.8) +
    chick(184, 108) + chick(216, 108, true) +
    lab(200, 166, 'khí nóng bay lên trên', 'warm air rises up', BLUE, 22) +
    lab(200, 226, 'nhiệt tới gà nhờ cách nào?', 'how does heat reach down?', RED, 22),
    264
  );

  var figP2 = card(
    brooderBox(80, 68, 240, 62) + lamp(200, 32, true) +
    thermo(228, 26, 36, 28) + chick(180, 108) + chick(220, 108, true) +
    lab(200, 166, 'sát bóng đèn đo 48 °C', 'near bulb reads 48 °C', INK, 22) +
    lab(200, 226, 'Khôi nhầm ở chỗ nào?', 'Where is Khoi wrong?', RED, 22),
    264
  );

  var figP3 = card(
    brooderBox(80, 66, 240, 64) + lamp(200, 32, false, true) +
    lab(200, 166, 'thay bằng bóng LED sáng y', 'swap in equally bright LED', BLUE, 22) +
    lab(200, 226, 'đêm đó gà đứng thế nào?', 'how will chicks gather?', RED, 22),
    264
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '45 cm: 35 °C; +5 cm: −3 °C', '45 cm: 35 °C; +5 cm: −3 °C', INK, 22) +
    lab(200, 108, 'xuống 26 °C ở độ cao nào?', 'height at 26 °C?', BLUE, 22) +
    lab(200, 192, 'đèn treo cao bao nhiêu cm?', 'how many cm high?', RED, 22),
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
      ['A', '34', '5%'],
      ['B', '27', '60%'],
      ['C', '33', '40%'],
      ['D', '39', '35%']
    ];
    var s = lab(56, 28, 'Cách', 'Setup', SLATE, 22) +
      lab(178, 28, 'Đèn (°C)', 'Lamp (°C)', SLATE, 22) +
      lab(320, 28, 'Nền mát', 'Cool %', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-temp="' + r[1] + '" data-cool="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(320, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '32–35 °C và ≥ 30% mát: ?', '32–35 °C & ≥ 30% cool: ?', RED, 22), 366);
  })();

  var figA1 = card(
    brooderBox(26, 62, 160, 68) + lamp(106, 32, true) +
    chick(144, 108) + chick(158, 108) + chick(170, 108, true) +
    brooderBox(214, 62, 160, 68) + lamp(294, 32, true) +
    chick(246, 108) + chick(294, 108) + chick(342, 108, true) +
    lab(106, 162, 'trái: dồn góc', 'left: corner', BLUE, 22) +
    lab(294, 162, 'phải: tản đều', 'right: even', SLATE, 22) +
    lab(200, 224, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    262
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lamp(102, 48, true) + rect(72, 114, 60, 8, '#1e293b', LINE, 1) +
    lamp(298, 34, true) + rect(268, 114, 60, 8, '#1e293b', LINE, 1) +
    lab(102, 162, 'mức A', 'height A', INK, 22) +
    lab(298, 162, 'mức B', 'height B', INK, 22) +
    lab(200, 220, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Đắp mền dày cho gà', 'Wrap chicks in thick', INK, 22) +
    lab(200, 106, 'là đủ ấm, khỏi đèn?', 'blanket, no lamp?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altDown = q('Thùng úm cắt ngang có ba gà con tròn vàng đứng trên nền trấu, minh hoạ lông tơ mỏng mau lạnh.', 'Cross-section brooder box with three yellow chicks on chaff, showing thin down loses warmth quickly.');
  var altRays = q('Bóng đèn có chụp xám treo trên thùng úm, các tia nhiệt thẳng màu cam chiếu xuống hai con gà con.', 'Shaded lamp over brooder box sending straight orange thermal rays down to two yellow chicks.');
  var altAir = q('Bóng đèn chiếu tia nhiệt thẳng xuống gà con, nhiệt kế đo không khí bên cạnh còn mức thấp.', 'Lamp beaming straight thermal rays onto a chick while an air thermometer beside it stays low.');
  var altNear = q('Hai thùng úm: bên trái đèn treo gần nền nhận nhiều tia, bên phải đèn treo cao nhận ít tia hơn.', 'Two brooder boxes: left lamp close to floor sends dense rays, right higher lamp sends weaker rays.');
  var altWatch = q('Bốn gà con tản đều trong thùng úm dưới đèn, minh hoạ nhìn cách gà đứng biết độ ấm vừa.', 'Four chicks spread evenly under the brooder lamp, showing chick spacing indicates warmth.');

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
    id: 'p8-chick-lamp',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng sự truyền nhiệt: bóng đèn treo cao không chạm gà con, sao gà lúc chụm lúc tản?',
      'Extension on heat transfer: the lamp hangs high above chicks—why do they huddle, then scatter?'
    ),
    terms: [
      q('bức xạ nhiệt', 'thermal radiation'),
      q('tia nhiệt', 'thermal rays'),
      q('đối lưu', 'convection'),
      q('dẫn nhiệt', 'conduction'),
      q('hấp thụ', 'absorption'),
      q('nhiệt độ', 'temperature'),
      q('năng lượng nhiệt', 'thermal energy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-31', title: q('Nhiệt truyền qua chất rắn, lỏng, khí và chân không', 'How heat travels through solids, liquids, gases and a vacuum (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=KEFI1T62QFk' },
      { kind: 'video', lang: 'en', source: 'DoodleScience', verified: '2026-12-31', title: q('Bức xạ nhiệt là gì? (tiếng Anh)', 'Heat transfer: radiation'), url: 'https://www.youtube.com/watch?v=tZliZyoYT80' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhà ngoại mới bắt hai chục gà con về, thả trong thùng giấy to, treo một bóng đèn vàng phía trên. Tối đầu gà chụm thành cục ngay dưới đèn; hôm sau ngoại kéo đèn lên một chút, gà lại tản ra nhặt tấm, kêu chiêm chiếp nhỏ.',
          'Grandma brings home twenty chicks in a big cardboard box with a yellow bulb hung above. The first night they huddle right under the lamp; the next day she adjusts the lamp and they scatter, pecking feed softly.'
        ),
        prompt: q(
          'Bóng đèn treo phía trên không chạm vào gà, vì sao gà con lại đổi cách đứng khi ngoại chỉnh đèn?',
          'The bulb hangs above without touching the chicks—why do they change how they group when the lamp moves?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai thùng úm cắt ngang: trái gà chụm lại dưới đèn, phải gà tản đều ra, kèm dấu hỏi.', 'Two cross-section brooder boxes: left chicks huddled under lamp, right spread evenly, plus question mark.')
        },
        options: [
          { text: q('Ánh sáng vàng chói làm gà con chóng mặt nên chúng không đứng yên một chỗ', 'Bright yellow light makes the chicks dizzy so they cannot stay in one spot') },
          { text: q('Bóng đèn truyền tia nhiệt xuống nền làm ấm gà, nên gà tự chọn chỗ ấm vừa', 'The bulb sends thermal rays down to warm them, so chicks pick a comfy spot') },
          { text: q('Dây treo đèn rung nhẹ tạo tiếng ồn khiến đàn gà con phải chạy tản ra xung quanh', 'The hanging cord vibrates noisily and scares the chicks into scattering around') }
        ],
        answer: 1,
        reveal: q(
          'Dây tóc nóng phát ra tia nhiệt đi thẳng xuống làm ấm lưng gà con. Tùy chỗ nền đang thiếu ấm hay vừa ấm mà đàn gà tự chụm sát đèn hoặc tản đều ra.',
          'The hot filament emits thermal rays straight down to warm the chicks’ backs. Depending on whether the floor feels cool or comfortable, they huddle closer or spread out.'
        )
      },

      explore: {
        intro: q(
          'Thùng úm mẫu giả sử: một bóng dây tóc, treo cao 50 cm, phòng kín gió; các ca trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline brooder: one filament bulb, 50 cm high, draft-free room; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'p8-chick-lamp/lab',
        tasks: [
          { id: 'p8cz-t1', auto: true, text: q('Mở Gà ấm hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Are chicks warmer or cooler? Get 4 cases right on the first guess.') },
          { id: 'p8cz-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8cz-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu máng ăn không đổi độ ấm, còn kéo đèn lên cao thêm 15 cm lại làm nền mát hơn?', 'Answer for yourself, then tick: why does changing feeder color leave warmth unchanged while raising the lamp 15 cm cools the floor?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bóng đèn không chạm mà gà vẫn ấm?', 'Why do chicks warm up without touching the bulb?'),
            items: [
              { svg: figDown, alt: altDown,
                text: q('Gà con mới nở chỉ có lông tơ mỏng, mấy tuần đầu chưa tự giữ ấm được.', 'Newly hatched chicks have only thin down and cannot stay warm alone at first.') },
              { svg: figRays, alt: altRays,
                text: q('Dây tóc bóng đèn nóng rất cao nên phát nhiều **tia nhiệt** (gọi là **bức xạ nhiệt**).', 'A very hot filament emits strong **thermal rays** (called **thermal radiation**).') },
              { svg: figRays, alt: altRays,
                text: q('**Tia nhiệt** đi thẳng; vật nào **hấp thụ** tia nhiệt thì vật ấy ấm lên.', '**Thermal rays** travel in straight lines; whatever absorbs them warms up.') },
              { svg: figAir, alt: altAir,
                text: q('Không khí gần như để tia nhiệt đi qua, ít ấm lên vì tia.', 'Air lets most thermal rays pass straight through and warms very little from them.') },
              { svg: figNear, alt: altNear,
                text: q('Càng gần đèn, mỗi xăngtimét vuông trên lưng gà nhận càng nhiều **năng lượng nhiệt**.', 'Closer to the lamp, each square centimeter on a chick’s back gets more **thermal energy**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đèn úm sáng vàng là để gà thấy đường ăn? Không: việc chính là phát tia nhiệt giữ ấm cho gà con trong những tuần đầu.', 'Is the yellow lamp just for light? No: its main job is sending thermal rays to keep chicks warm in early weeks.') },
          {
            type: 'check',
            question: mc('p8cz-c1', 'explain',
              q('Giả sử ngoại đặt tấm bìa đứng chắn giữa đèn và một nửa thùng; nhiệt kế hai bên đều chỉ 27 °C, nhưng gà bỏ nửa bị chắn sang nửa kia. Vì sao?',
                'Suppose Grandma places a cardboard screen between the lamp and half the box; both sides read 27 °C, yet chicks leave the blocked half. Why?'),
              [
                [q('Tấm bìa giữ hơi ẩm lại ở nửa bị chắn, nên gà thấy bí mà bỏ sang nửa kia', 'The card traps damp air on the blocked side, so the chicks feel stuffy and move over'),
                  q('Không khí hai bên ấm như nhau. Vậy tấm bìa chắn mất thứ gì giữa đèn và gà?', 'The air is equally warm on both sides. So what does the card block between lamp and chicks?')],
                [q('Tia nhiệt đi thẳng bị tấm bìa chặn lại, nên gà bên nửa bị chắn không nhận được tia ấm', 'Straight thermal rays are blocked by the screen, so chicks behind it get no warming rays'),
                  q('Tấm bìa chắn thẳng đường tia nhiệt dù không khí hai bên cùng 27 °C, nên gà sang bên có tia chiếu tới.', 'The screen blocks straight thermal rays even at 27 °C air, so chicks move to the lit side.'), true],
                [q('Nửa bị chắn tối hơn nên gà con sợ, chúng chỉ chịu đứng ở chỗ có nhiều ánh sáng', 'The blocked side is darker, and frightened chicks only stand where there is plenty of light'),
                  q('Con nhớ lại: người ta treo bóng đèn này trong thùng úm để làm gì là chính?', 'Think back: what is this lamp mainly hung in the brooder box to do?')],
                [q('Nhiệt kế ở nửa bị chắn bị hỏng vì đặt sau tấm bìa nên thực ra không khí bên đó lạnh hơn', 'The thermometer behind the screen broke, so the air on that side is actually colder'),
                  q('Đề đã cho nhiệt kế hai bên đều chỉ 27 °C — vật gì làm ấm lưng gà khác với không khí?', 'Both thermometers read 27 °C—what warms a chick’s back separately from air temperature?')]
              ],
              q('Tia nhiệt từ bóng đèn đi theo đường thẳng và bị tấm bìa chặn lại. Dù nhiệt độ không khí hai bên đều 27 °C, chỉ nửa không bị chắn mới có tia nhiệt chiếu xuống lưng gà để gà hấp thụ và ấm lên.',
                'Thermal rays travel straight and are stopped by the cardboard. Even with 27 °C air on both sides, only the unblocked half delivers thermal rays for the chicks to absorb.'),
              { svg: figC1, alt: q('Thùng úm có tấm bìa chắn một nửa, hai nhiệt kế đều chỉ 27 độ C nhưng gà dồn sang nửa không bị chắn, kèm dấu hỏi.', 'Brooder box split by cardboard screen, both thermometers at 27 °C yet chicks gather on unblocked side, plus question.') })
          },
          {
            type: 'chain',
            title: q('Con số thật và cách nhìn đàn gà', 'Real brooding figures and reading the flock'),
            items: [
              { svg: figRealNum, alt: q('Tuần đầu chỗ gà đứng cần 32 đến 35 độ C, mỗi tuần bớt chừng 3 độ C; đèn treo cao ít nhất 45 cm.', 'Week 1 needs 32 to 35 °C, dropping about 3 °C per week; lamp hangs at least 45 cm high.'),
                text: q('Tuần đầu chỗ gà đứng cần khoảng 32–35 °C, rồi mỗi tuần bớt chừng 3 °C.', 'Week one needs about 32–35 °C at chick level, then drops roughly 3 °C each week.') },
              { svg: figRealNum, alt: q('Đèn sưởi treo cao ít nhất khoảng 45 cm so với nền thùng úm.', 'Heat lamp hung at least about 45 cm above the brooder floor.'),
                text: q('Đèn sưởi treo cao ít nhất khoảng 45 cm so với nền để gà không bị nóng quá.', 'Hang the heat lamp at least about 45 cm above the floor to prevent overheating.') },
              { svg: figWatch, alt: altWatch,
                text: q('Nhìn cách gà đứng giúp người nuôi chỉnh **nhiệt độ** vừa với đàn gà.', 'Watching how chicks space out helps keep the **temperature** just right.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Càng để đèn nóng thì gà con càng mau lớn? Không: gà cần vừa ấm thôi, và mỗi tuần lại cần mát hơn một chút.', 'Does a hotter lamp make chicks grow faster? No: they need it just warm, and a little cooler each week.') },
          {
            type: 'check',
            question: mc('p8cz-c2', 'real-world',
              q('Giả sử trưa nắng, đàn gà đứng sát vách thùng, há mỏ thở và bỏ trống chỗ dưới đèn. Ngoại nên làm gì trước?',
                'Suppose at sunny noon the chicks press against the walls, panting, leaving the space under the lamp empty. What should Grandma do first?'),
              [
                [q('Người lớn kéo đèn lên cao hơn một chút rồi đứng quan sát đàn gà thêm một lúc', 'Have an adult raise the lamp a little higher, then watch the chicks for a while'),
                  q('Kéo đèn cao lên giúp giảm lượng tia nhiệt chiếu xuống nền, rồi quan sát xem gà đã tản đều chưa.', 'Raising the lamp reduces thermal rays hitting the floor; watching confirms if they relax.'), true],
                [q('Giữ nguyên độ cao bóng đèn đang treo và chỉ cần đổ thêm thật nhiều nước vào máng', 'Keep the lamp at the same height and simply pour extra water into the drinker'),
                  q('Uống nước giúp đỡ khát nhưng chỗ nền dưới đèn vẫn đang quá nóng — cần chỉnh nguồn nhiệt thế nào?', 'Extra water helps thirst, yet the floor stays too hot—what needs adjusting?')],
                [q('Đổi sang bóng đèn sáng hơn nữa treo cùng chỗ để đàn gà thấy vui mắt mà chạy vào giữa', 'Swap in an even brighter bulb at the same height to cheer the chicks into the center'),
                  q('Gà đang tránh dưới đèn vì thiếu sáng hay vì nền dưới đèn đang quá nóng?', 'Are the chicks avoiding the center because it is dim or because it is too hot?')],
                [q('Thu hẹp thành thùng giấy lại nhỏ hơn để buộc đàn gà đứng gần ngay dưới bóng đèn', 'Shrink the cardboard walls smaller to force the chicks right under the heat lamp'),
                  q('Nếu ép gà đứng ngay chỗ đang quá nóng thì gà còn chỗ mát để tự tránh không?', 'If you force chicks into an overheated spot, where could they go to cool off?')]
              ],
              q('Gà đứng sát vách, há mỏ thở và bỏ trống dưới đèn là dấu hiệu quá nóng. Người lớn cần kéo đèn lên cao hơn để giảm năng lượng nhiệt xuống nền rồi quan sát thêm.',
                'Panting against the walls with an empty center signals overheating. An adult should raise the lamp to lower floor heat and watch whether the chicks spread comfortably.'),
              { svg: figC2, alt: q('Thùng úm có gà đứng sát hai vách, bỏ trống giữa dưới đèn, hỏi ngoại nên làm gì trước.', 'Brooder box with chicks pressed to both walls leaving center empty, asking what Grandma should do first.') })
          },
          { type: 'callout', kind: 'warning', text: q('Bóng úm rất nóng, gần trấu, giấy, vải là cháy; chỉ người lớn treo, chỉnh và cắm điện; đèn có chụp, buộc dây riêng, không phủ gì lên.', 'Brooder bulbs get very hot and can ignite chaff, paper, or cloth; only adults hang or plug them in, with a shade, separate tie, and nothing draped over.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: tia đi thẳng, vật hấp thụ ấm, chụm là lạnh, tản là vừa ấm.', 'Summary of four points: straight rays, absorber warms, huddle cold, even comfy.') },
        keyPoints: [
          { svg: figRays, alt: altRays, text: q('Dây tóc nóng phát tia nhiệt đi thẳng xuống lưng gà con.', 'The hot filament sends thermal rays straight down to the chicks.') },
          { svg: figAir, alt: altAir, text: q('Không khí ít hấp thụ tia nhiệt; vật hấp thụ mới ấm lên.', 'Air absorbs few thermal rays; objects that absorb them warm up.') },
          { svg: figNear, alt: altNear, text: q('Đèn càng gần nền, mỗi phần diện tích nhận càng nhiều năng lượng nhiệt.', 'Closer to the floor, each patch receives more thermal energy.') },
          { svg: figWatch, alt: altWatch, text: q('Nhìn gà chụm, tản đều hay sát vách để chỉnh độ cao đèn.', 'Watch huddling, even spacing, or wall-hugging to adjust lamp height.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối Sự truyền nhiệt: phân biệt dẫn nhiệt, đối lưu và bức xạ nhiệt.', 'Links to Heat transfer: telling conduction, convection and thermal radiation apart.') },
          { lesson: 'p8-thermal-energy', note: q('Nối Năng lượng nhiệt: vật nhận thêm năng lượng nhiệt thì nhiệt độ tăng.', 'Links to Thermal energy: gaining thermal energy raises an object’s temperature.') }
        ]
      },

      practice: {
        questions: [
          mc('p8cz-p1', 'connect',
            q('Nối Sự truyền nhiệt: giả sử đèn treo phía trên, còn không khí nóng thì nhẹ hơn và đi lên; năng lượng tới lưng gà ở dưới chủ yếu bằng cách nào, vì sao?',
              'Link to Heat transfer: suppose the lamp hangs above while warm air rises upward; how does energy mainly reach the chicks below, and why?'),
            [
              [q('Bằng đối lưu, vì dòng khí nóng quanh bóng đèn tự chảy thẳng từ trên xuống lưng gà', 'By convection, because warm air around the bulb flows straight downward onto the chicks'),
                q('Không khí nóng nhẹ hơn nên đi lên hay đi xuống dưới nền thùng?', 'Does warm air rise upward or sink straight down to the floor?')],
              [q('Bằng dẫn nhiệt, vì không khí trong thùng dẫn nhiệt rất nhanh từ dây tóc xuống nền', 'By conduction, because air inside the box conducts heat rapidly from bulb to floor'),
                q('Trong ba chất rắn, lỏng, khí thì không khí dẫn nhiệt tốt hay kém?', 'Among solids, liquids and gases, is air a good or poor conductor of heat?')],
              [q('Bằng bức xạ nhiệt, vì tia nhiệt đi thẳng xuống còn khí nóng đi lên và khí dẫn nhiệt kém', 'By thermal radiation, since rays travel straight down while warm air rises and air conducts poorly'),
                q('Khí nóng đi lên và không khí dẫn nhiệt kém, nên tia bức xạ đi thẳng mới là đường truyền chính xuống lưng gà.', 'Warm air rises and air conducts poorly, making straight thermal radiation the main path downward.'), true],
              [q('Bằng cả ba cách như nhau, vì dẫn nhiệt và đối lưu đều đẩy nhiệt mạnh xuống phía dưới', 'By all three equally, because conduction and convection both push heat strongly downward'),
                q('Xét lại chiều chuyển động của dòng khí nóng và khả năng dẫn nhiệt của không khí xem có đẩy nhiệt mạnh xuống không?', 'Recheck which way warm air moves and how poorly air conducts heat—do they push heat down?')]
            ],
            q('Năng lượng từ bóng đèn xuống lưng gà chủ yếu bằng bức xạ nhiệt: tia nhiệt đi thẳng xuống nền, còn không khí nóng đi lên (đối lưu không hướng xuống) và không khí dẫn nhiệt rất kém.',
              'Energy reaches the chicks mainly by thermal radiation: rays travel straight down, whereas warm air rises upward and air is a very poor conductor.'),
            { svg: figP1, alt: q('Đèn treo trên thùng úm có mũi tên xanh khí nóng bay lên, hỏi nhiệt tới lưng gà bên dưới nhờ cách nào.', 'Lamp above brooder with blue arrows showing warm air rising, asking how heat reaches chicks below.') }),
          mc('p8cz-p2', 'find-error',
            q('Bạn Khôi treo nhiệt kế ngay sát bóng đèn, thấy chỉ 48 °C, liền nói: "Gà con dưới nền đang phải chịu nóng 48 °C!". Khôi nhầm ở đâu?',
              'Khoi hangs a thermometer right beside the bulb, sees 48 °C, and says: "The chicks on the floor are enduring 48 °C!" Where is Khoi wrong?'),
            [
              [q('Nhiệt kế treo sát đèn bị chói nên luôn chỉ thấp hơn nhiệt độ thật', 'Glare makes a thermometer near the bulb always read lower than the truth'),
                q('Số đo lệch hay đúng là một chuyện. Nhiệt kế ấy treo ở đâu, còn gà đứng ở đâu?', 'Whether the reading is off is one thing. Where does the thermometer hang, and where do the chicks stand?')],
              [q('Càng xuống gần nền trấu thì nhiệt độ càng cao hơn 48 °C chứ không phải 48 °C', 'Closer to the chaff floor it is even hotter than 48 °C, not just 48 °C'),
                q('Càng xa bóng đèn thì mỗi phần diện tích nhận nhiều hay ít năng lượng nhiệt hơn?', 'Farther from the bulb, does each square centimeter get more or less thermal energy?')],
              [q('Trong thùng chỗ nào cũng ấm như nhau, Khôi chỉ cần đo thêm vài lần nữa', 'Everywhere in the box is equally warm, so Khoi just needs a few more readings'),
                q('Kéo đèn lên cao thì nền thùng ấm hơn hay mát đi? Vậy mọi chỗ có như nhau không?', 'When the lamp goes up, does the floor get warmer or cooler? So is every spot the same?')],
              [q('Sát bóng đèn nóng hơn nhiều; phải đặt nhiệt kế ngang lưng gà dưới nền', 'Right beside the bulb is much hotter; measure at chick height'),
                q('Càng gần đèn càng nóng, nên số đo 48 °C sát bóng không phải nhiệt độ chỗ gà con đứng dưới nền.', 'Closer to the bulb is far hotter, so 48 °C beside the lamp is not the floor temperature.'), true]
            ],
            q('Càng gần bóng đèn, tia nhiệt càng dày và không khí sát bóng càng nóng, nên 48 °C sát đèn cao hơn nhiều so với nền. Muốn biết chỗ gà đứng ấm bao nhiêu phải đặt nhiệt kế ngang lưng gà ở dưới nền.',
              'Right next to the bulb, rays are far more concentrated and hotter than at the floor. To check chick warmth, place the thermometer down at chick level.'),
            { svg: figP2, alt: q('Nhiệt kế treo ngay sát bóng đèn ghi 48 độ C trong khi gà đứng dưới nền, hỏi Khôi nhầm ở đâu.', 'Thermometer right beside bulb reading 48 °C while chicks stand on the floor, asking where Khoi is wrong.') }),
          mc('p8cz-p3', 'what-if',
            q('Giả sử tối nay thay bóng dây tóc bằng bóng LED sáng y như vậy ở cùng độ cao. Đêm đó đàn gà con sẽ đứng thế nào, vì sao?',
              'Suppose tonight you replace the filament bulb with an equally bright LED bulb at the same height. How will the chicks group, and why?'),
            [
              [q('Gà đứng sát vách và há mỏ thở vì bóng LED sáng trắng tỏa nhiệt mạnh hơn bóng dây tóc', 'Chicks hug the walls panting because a white LED gives off more heat than a filament bulb'),
                q('Khi chạm gần vỏ bóng LED và bóng dây tóc đang sáng, bóng nào nóng hơn hẳn?', 'Compare a lit LED bulb and a filament bulb—which one actually gets much hotter?')],
              [q('Gà chụm sát lại kêu to vì bóng LED sáng bằng nhưng phát rất ít tia nhiệt nên gà lạnh', 'Chicks huddle and peep loudly because the LED is just as bright yet emits very few thermal rays'),
                q('Bóng LED chuyển phần lớn điện năng thành ánh sáng chứ ít phát tia nhiệt, nên gà bị lạnh và chụm lại.', 'An LED emits far less thermal radiation than a hot filament, leaving the chicks cold and huddled.'), true],
              [q('Gà tản đều y như cũ vì độ sáng bằng nhau nên lượng tia nhiệt chiếu xuống nền cũng bằng nhau', 'Chicks spread out just the same because equal brightness always means equal thermal rays'),
                q('Hai bóng sáng ngang nhau có nhất thiết phát ra cùng một lượng tia nhiệt không?', 'Do two equally bright bulbs necessarily give off the same amount of thermal rays?')],
              [q('Gà đứng rải đều khắp thùng rồi ngủ yên vì gà con chỉ cần ánh sáng chứ không cần ấm', 'Chicks spread out and sleep calmly because chicks only need light, not warmth'),
                q('Gà con mới nở lông tơ mỏng cần bóng đèn chủ yếu để thấy đường hay để nhận tia nhiệt?', 'Do thin-downed chicks need the lamp mainly to see or to receive thermal rays?')]
            ],
            q('Đàn gà sẽ chụm sát lại và kêu to vì lạnh. Bóng LED sáng bằng bóng dây tóc nhưng hoạt động mát hơn nhiều, phát ra rất ít tia nhiệt nên không đủ giữ ấm cho gà con.',
              'The chicks will huddle and peep loudly from cold. Although equally bright, an LED runs much cooler and emits very little thermal radiation to warm them.'),
            { svg: figP3, alt: q('Thùng úm thay bằng bóng LED màu xanh nhạt sáng y như cũ, hỏi đêm đó gà đứng thế nào.', 'Brooder box with light-blue LED bulb equally bright, asking how the chicks will group tonight.') }),
          {
            id: 'p8cz-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử tuần đầu chỗ gà đứng 35 °C khi đèn cao 45 cm; mỗi tuần kéo đèn lên 5 cm thì chỗ gà đứng bớt 3 °C. Khi chỗ ấy còn 26 °C thì đèn cao bao nhiêu cm?',
              'Suppose week one is 35 °C with the lamp at 45 cm; raising the lamp 5 cm each week lowers it by 3 °C. At 26 °C, how many cm high is the lamp?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 35 độ C ở 45 cm, tăng 5 cm thì bớt 3 độ C, hỏi còn 26 độ C thì đèn cao bao nhiêu cm.', 'Box showing 35 °C at 45 cm, +5 cm gives −3 °C, asking lamp height in cm at 26 °C.') },
            answer: 60, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 15, feedback: q('Đó mới là phần kéo cao thêm; con đã cộng vào độ cao 45 cm lúc đầu chưa?', 'That is only the extra height raised; have you added it to the starting 45 cm?') },
              { value: 48, feedback: q('Con đang cộng số tuần vào 45 cm rồi; mỗi tuần kéo đèn lên bao nhiêu cm?', 'You added the number of weeks to 45 cm; how many cm is the lamp raised each week?') },
              { value: 90, feedback: q('Con đang lấy độ giảm nhiệt độ nhân với 5 cm rồi; cần chia độ giảm đó cho 3 °C trước để ra số tuần nhé?', 'You multiplied the temperature drop by 5 cm; divide the drop by 3 °C first to get weeks?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: nhiệt độ giảm mấy độ -> ứng với mấy tuần -> kéo lên thêm mấy cm -> cộng độ cao ban đầu nhé?', 'Recheck step by step: temperature drop -> how many weeks -> extra cm raised -> add starting height?'),
            hint: q('Tìm số độ giảm từ 35 °C xuống 26 °C, chia cho 3 °C để ra số tuần rồi tính độ cao kéo thêm nhé?', 'Find the drop from 35 °C to 26 °C, divide by 3 °C for weeks, then find the extra height?'),
            explain: q('Nhiệt độ giảm 35 − 26 = 9 °C. Số tuần cần là 9 : 3 = 3 tuần. Đèn kéo lên thêm 3 × 5 = 15 cm, nên độ cao mới là 45 + 15 = 60 cm.',
              'Temperature drops 35 − 26 = 9 °C. That takes 9 : 3 = 3 weeks. Raising 3 × 5 = 15 cm brings the lamp to 45 + 15 = 60 cm.')
          },
          {
            id: 'p8cz-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc có dòng điện tới khi đàn gà con tản ra kiếm ăn.',
              'Put the 5 stages from electric current starting to the chicks scattering to feed in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Dòng điện chạy qua dây tóc bóng đèn', 'Electric current flows through the lamp filament') },
              { text: q('Dây tóc nóng đỏ lên rất cao', 'The filament heats up glowing hot') },
              { text: q('Tia nhiệt đi thẳng từ đèn xuống nền', 'Thermal rays travel straight down to the floor') },
              { text: q('Lông gà hấp thụ tia nhiệt chiếu tới', 'The chicks’ feathers absorb the incoming rays') },
              { text: q('Gà ấm lên rồi tản ra kiếm ăn', 'The chicks warm up and scatter to feed') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Lần theo đường năng lượng đi từ trong bóng đèn qua khoảng không gian xuống tới cơ thể gà con nhé?', 'Trace the energy path from inside the bulb, across the air, and into the chicks’ bodies?'),
            explain: q('Dòng điện chạy qua dây tóc; dây tóc nóng đỏ; tia nhiệt đi thẳng xuống nền; lông gà hấp thụ tia nhiệt; gà ấm lên rồi tản ra kiếm ăn.',
              'Current flows through the filament; filament glows hot; thermal rays travel straight down; feathers absorb rays; chicks warm up and scatter to feed.')
          },
          mc('p8cz-p6', 'real-world',
            q('Bảng bốn cách bày thùng úm giả sử tuần đầu: cần dưới đèn từ 32 tới 35 °C và ít nhất 30% nền là chỗ mát để gà tránh. Chọn cách nào?',
              'Table of four supposed first-week brooder setups: need 32 to 35 °C under the lamp and at least 30% cool floor space. Which setup fits?'),
            [
              [q('Cách A, vì dưới đèn 34 °C nằm gọn trong mức cần dù chỗ mát chỉ 5%', 'Setup A, with 34 °C under the lamp well inside range despite only 5% cool space'),
                q('Cách A đạt 34 °C dưới đèn, nhưng chỉ có 5% nền mát có đạt mức ít nhất 30% không?', 'Setup A hits 34 °C, yet does 5% cool floor reach the 30% minimum?')],
              [q('Cách B, vì có tới 60% nền mát rộng rãi nhất bảng cho gà đi lại', 'Setup B, offering 60% cool floor space, the widest room in the table'),
                q('Cách B có 60% nền mát, nhưng dưới đèn chỉ 27 °C có nằm trong mức 32–35 °C không?', 'Setup B has 60% cool space, yet is 27 °C within the 32–35 °C target?')],
              [q('Cách C, với 33 °C dưới đèn và 40% nền mát, đạt đồng thời cả hai yêu cầu', 'Setup C, with 33 °C under the lamp and 40% cool floor, meeting both'),
                q('Cách C đạt cả hai điều kiện: 33 °C nằm trong 32–35 °C và 40% nền mát (≥ 30%).', 'Setup C passes both: 33 °C is within 32–35 °C and 40% cool space is ≥ 30%.'), true],
              [q('Cách D, với 39 °C dưới đèn rất ấm và có 35% nền mát cho gà tránh', 'Setup D, with a very warm 39 °C under the lamp and 35% cool space'),
                q('Cách D có 35% nền mát, nhưng 39 °C dưới đèn có vượt quá ngưỡng 35 °C không?', 'Setup D has 35% cool floor, yet does 39 °C exceed the 35 °C limit?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: 33 °C nằm trong 32–35 °C và 40% nền mát (≥ 30%). Cách A thiếu chỗ mát (5%), cách B quá lạnh (27 °C), cách D quá nóng (39 °C).',
              'Only Setup C meets both targets: 33 °C (within 32–35 °C) and 40% cool floor (≥ 30%). A lacks cool space (5%), B is too cold (27 °C), and D is too hot (39 °C).'),
            { svg: figP6, alt: q('Bảng bốn cách bày thùng giả sử: A 34 độ C và 5%; B 27 và 60%; C 33 và 40%; D 39 và 35%.', 'Table of four supposed setups: A 34 °C and 5%; B 27 and 60%; C 33 and 40%; D 39 and 35%.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về thùng cạnh cửa sổ, phép thử độ cao đèn và câu hỏi đắp mền cho gà.',
          'Three supposed cases on a window-side box, a lamp-height test, and wrapping chicks in a blanket.'
        ),
        questions: [
          mc('p8cz-a1', 'real-world',
            q('Giả sử hai thùng cùng đèn, cùng độ cao, cùng số gà. Ban đêm gà thùng trái dồn vào một góc, thùng phải tản đều; thùng trái nằm cạnh cửa sổ khép hờ. Nghi gì trước và kiểm sao?', 'Suppose two boxes share the same lamp, height and number of chicks. At night the left chicks crowd one corner, the right ones spread out; the left box sits by a window left ajar. What to suspect, how to check?'),
            [
              [q('Nghi gió lùa mang nhiệt đi; người lớn treo sợi chỉ gần thùng, chèn kín khe cửa một đêm xem gà có tản lại không', 'Suspect a draft carries heat away; an adult hangs a thread by the box, seals the window gap overnight, and watches'),
                q('Sợi chỉ giúp phát hiện gió lùa và chèn kín khe cửa trong khi giữ nguyên đèn sẽ kiểm trực tiếp nguyên nhân.', 'A thread detects drafts and sealing the gap with the same lamp tests the cause directly.'), true],
              [q('Nghi bóng thùng trái yếu đi; thay bóng mạnh hơn cho riêng thùng trái, thấy gà tản ra thì kết luận', 'Suspect the left bulb is weak; fit a stronger one in that box only and conclude if the chicks spread'),
                q('Bóng mạnh hơn làm gà ấm lên dù nguyên nhân là gì. Vậy đã biết vì sao thùng trái lạnh chưa?', 'A stronger bulb warms chicks whatever the cause. So does it show why the left box was cold?')],
              [q('Nghi gà thùng trái nhát hơn; nhốt chung hai đàn vào thùng phải một đêm, thấy tản đều thì kết luận', 'Suspect the left chicks are timid; put both flocks in the right box for a night and conclude if they spread'),
                q('Sang thùng phải là đổi luôn chỗ nằm. Làm sao biết do con gà hay do chỗ đặt thùng?', 'Moving them also changes the place. How can you tell whether it was the chicks or the spot?')],
              [q('Nghi trấu thùng trái bị ẩm; thay trấu mới, sáng hôm sau nhìn qua một lần rồi kết luận', 'Suspect the left bedding is damp; change it, glance once next morning and conclude'),
                q('Hai thùng còn khác nhau ở điểm nào nữa mà con chưa xét tới?', 'What other difference between the two boxes have you not looked at yet?')]
            ],
            q('Nên nghi gió lùa từ khe cửa sổ khép hờ mang bớt nhiệt đi khiến gà dồn góc tránh gió. Người lớn treo sợi chỉ mảnh gần thùng để kiểm gió, rồi chèn kín khe cửa một đêm trong khi giữ nguyên đèn xem gà có tản đều lại không.',
              'First suspect a draft through the cracked window carrying heat away. An adult can hang a light thread to check airflow, seal the gap overnight with the same lamp, and see if the chicks spread out again.'),
            { svg: figA1, alt: q('Thùng trái cạnh cửa gà dồn một góc, thùng phải gà tản đều, hỏi nghi gì và kiểm sao.', 'Left box by window with chicks crowded in a corner, right box spread evenly, asking what to suspect and test.') }),
          mc('p8cz-a2', 'real-world',
            q('Giả sử một nhóm muốn biết độ cao treo đèn ảnh hưởng nhiệt độ tấm bìa đen đặt trên nền thế nào. Bày thử sao cho công bằng?',
              'Suppose a group wants to test how lamp height affects the temperature of a black card on the floor. How should they run a fair test?'),
            [
              [q('Dùng bóng đèn nhỏ cho mức thấp, bóng công suất lớn cho mức cao rồi đo một lần ở mỗi mức', 'Use a small bulb at low height and a higher-watt bulb at high height, measuring once each'),
                q('Đổi cùng lúc công suất bóng và độ cao thì biết nhiệt độ đổi là do độ cao hay do bóng?', 'Changing wattage and height together hides whether height or bulb power caused the change.')],
              [q('Đặt tấm bìa đen cạnh cửa gió cho mức thấp và trong phòng kín cho mức cao rồi so sánh luôn', 'Place the black card by a drafty window for low height and in a closed room for high height'),
                q('Có gió lùa ở mức này mà kín gió ở mức kia thì phép so sánh độ cao có còn công bằng không?', 'Having a draft at one height and still air at another makes the height comparison unfair.')],
              [q('Đo mức thấp lúc vừa bật đèn, còn mức cao thì đo sau khi đèn đã cháy cả buổi', 'Measure the low height just after switch-on, but the high one after the lamp has run for hours'),
                q('Tấm bìa được chiếu lâu hơn thì ấm hơn. So như vậy có biết là do độ cao không?', 'A card lit for longer gets warmer. Would that comparison tell you about height?')],
              [q('Cùng bóng, cùng bìa, phòng kín gió, cùng số phút; chỉ đổi độ cao; người lớn chỉnh đèn', 'Same bulb, same card, still room, same minutes; vary only height; an adult moves the lamp'),
                q('Giữ cố định bóng, tấm bìa, phòng kín gió, thời gian và chỉ đổi độ cao với người lớn bật tắt là công bằng và an toàn.', 'Holding bulb, card, still room and time constant while varying only height with an adult is fair and safe.'), true]
            ],
            q('Cách thử công bằng và an toàn là không dùng gà, giữ nguyên bóng đèn, tấm bìa đen, phòng kín gió và cùng số phút chiếu; chỉ đổi độ cao đèn; đo lặp lại nhiều lần ở mỗi mức và để người lớn bật tắt, chỉnh đèn.',
              'A fair, safe test uses no chicks, keeps the same bulb, black card, still room and duration, varies only lamp height, repeats trials at each height, and has an adult handle the lamp.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B chiếu đèn xuống tấm bìa đen, hỏi bày thử công bằng sao.', 'Two neutral frames height A and height B shining lamp on black card, asking how to test fairly.') }),
          {
            id: 'p8cz-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Đắp cho gà cái mền dày là đủ ấm, cần gì bóng đèn!". Con giải thích lại cho em thế nào?',
              'A younger sibling says: "Just cover the chicks with a thick blanket to keep them warm—no lamp needed!" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói đắp mền dày cho gà là đủ ấm, hỏi con giải thích sao.', 'Neutral frame quoting sibling saying a thick blanket is enough without a lamp, asking how you explain.') },
            points: [
              q('Cái mền không tự tạo ra năng lượng nhiệt mà chỉ giúp giữ nhiệt lại.', 'A blanket creates no thermal energy itself; it only slows heat loss.'),
              q('Gà con mới nở lông tơ mỏng, tự tỏa rất ít nhiệt nên vẫn sẽ bị lạnh.', 'Young chicks have thin down and produce little heat, so they still get cold.'),
              q('Bóng đèn úm cung cấp tia nhiệt liên tục; đắp mền kín còn dễ làm gà ngạt.', 'The lamp supplies steady thermal rays; covering chicks tightly can suffocate them.')
            ],
            model: q(
              'Cái mền dày không tự sinh ra năng lượng nhiệt, nó chỉ giữ lại nhiệt có sẵn. Gà con mới nở lông tơ mỏng, tự sinh ít nhiệt nên đắp mền vẫn lạnh và còn dễ bị ngạt. Phải có bóng đèn úm phát tia nhiệt sưởi ấm, còn mền chỉ giúp giữ chứ không thay đèn được.',
              'A thick blanket makes no thermal energy itself—it only traps heat already there. Young chicks produce little heat, so under a blanket they still get cold and could suffocate. They need a brooder lamp supplying thermal rays, which a blanket cannot replace.'
            ),
            explain: q('Câu trả lời cần nêu rõ: mền chỉ giữ nhiệt chứ không tạo nhiệt; gà con chưa tự giữ ấm được nên cần nguồn tia nhiệt từ đèn, ngoài ra đắp mền kín còn nguy hiểm làm gà ngạt.',
              'A clear reply states that a blanket only traps heat without creating it; young chicks need a steady source of thermal rays, and covering them tightly risks suffocation.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng đèn): trưa nắng, đưa lòng bàn tay ra chỗ có nắng rồi rút vào chỗ bóng râm ngay bên cạnh, làm 3 lần; viết 2 câu nói vì sao không khí hai chỗ gần như nhau mà bàn tay thấy khác.',
          'At-home task (no lamp): at sunny noon, hold your palm in direct sunlight, then pull it into nearby shade, 3 times; write 2 sentences on why the air feels nearly alike yet your palm feels different.'
        )
      },

      review: {
        cards: [
          { id: 'p8cz-r1', front: q('Vì sao bóng đèn úm treo phía trên không chạm vào mà gà con vẫn ấm?', 'Why do chicks stay warm even though the brooder lamp hangs above without touching them?'),
            back: q('Dây tóc nóng phát tia nhiệt đi thẳng xuống (bức xạ nhiệt); lông và cơ thể gà hấp thụ tia nhiệt nên ấm lên.', 'The hot filament emits straight thermal rays (radiation); the chicks’ feathers and bodies absorb them and warm up.') },
          { id: 'p8cz-r2', front: q('Vì sao đặt tấm bìa chắn giữa đèn và gà thì gà bỏ chỗ đó dù nhiệt kế không khí không đổi?', 'Why do chicks leave behind a cardboard screen even when the air thermometer stays the same?'),
            back: q('Tấm bìa chặn đường đi thẳng của tia nhiệt, còn không khí ít truyền nhiệt từ đèn nên gà không nhận được tia làm ấm.', 'The screen blocks straight thermal rays, and air transfers little heat downward, so chicks lose warming radiation.') },
          { id: 'p8cz-r3', front: q('Nhìn đàn gà con trong thùng úm, dấu hiệu nào cho biết đang lạnh, vừa ấm hay quá nóng?', 'Watching chicks in a brooder, what signs show too cold, comfortable, or too hot?'),
            back: q('Chụm sát dưới đèn kêu to là lạnh; rải đều nhặt ăn là vừa ấm; sát vách há mỏ thở, trống giữa là quá nóng.', 'Huddled under the lamp peeping loudly is cold; spread evenly eating is comfy; panting at walls with empty center is too hot.') },
          { id: 'p8cz-r4', front: q('Vì sao càng kéo bóng đèn lên cao thì chỗ nền gà đứng càng mát hơn?', 'Why does raising the brooder lamp higher make the floor spot cooler?'),
            back: q('Càng xa bóng đèn, các tia nhiệt tỏa rộng hơn nên mỗi xăngtimét vuông nền nhận ít năng lượng nhiệt hơn.', 'Farther from the bulb, thermal rays spread wider so each square centimeter receives less thermal energy.') },
          { id: 'p8cz-r5', front: q('Cần giữ quy tắc an toàn nào khi dùng bóng đèn úm gà ở nhà?', 'What safety rules matter when using a brooder lamp at home?'),
            back: q('Bóng rất nóng dễ gây cháy trấu, giấy, vải; chỉ người lớn treo, chỉnh, cắm điện; đèn có chụp, buộc dây riêng, không phủ gì lên.', 'Hot bulbs can ignite chaff, paper, or cloth; only adults hang or plug them in, using a shade, separate tie, and nothing draped over.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
