/* Lesson: c8-compost-heat — Đống phân ủ bốc hơi: không lửa sao ruột nóng 60 độ? /
 * The steaming compost heap: what heats it with no fire?
 * Bài mở rộng phần Phản ứng hoá học và năng lượng của phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-tl-why: c8tl-c1 c8tl-p1 c8tl-p2 c8tl-p3 c8tl-a1
 * - c8-tl-act: c8tl-c2 c8tl-p4 c8tl-p5 c8tl-p6 c8tl-a2 c8tl-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Cornell Composting, https://compost.css.cornell.edu/physics.html [trích]:
 *   nhiệt sinh ra khi vi sinh vật phân huỷ chất hữu cơ; thùng nhỏ 40–50 °C trong hai ba ngày,
 *   đống lớn 60–70 °C sau ba tới năm ngày; ẩm hợp nhất 50–60%; trên 60–65 °C nhiều vi khuẩn chết.
 * - Viện Quản lí Chất thải Cornell, https://cwmi.css.cornell.edu/chapter1.pdf [trích]:
 *   sản phẩm là carbon dioxide, nước và nhiệt; trong đống oxygen giảm dần, carbon dioxide tăng dần.
 * - Cơ quan Bảo vệ Môi trường Mỹ (EPA), https://www.epa.gov/sustainable-management-food/approaches-composting [trích]:
 *   ruột đống giữ từ 55 °C nhiều ngày liền giúp diệt mầm bệnh và hạt cỏ; tránh quá nhiều nước.
 * - Nghé Mạ Nhà Nông, https://www.youtube.com/watch?v=FXTOutSvMWc [xem]:
 *   đống phân chuồng nóng tới 60 °C; lớp ngoài giữ hơi nóng; cần thức ăn, nước và không khí; đảo thì nóng lại.
 * - Epic Gardening, https://www.youtube.com/watch?v=U56Lv1A4K5A [xem]:
 *   đống ủ nguội; đảo, tưới vừa rồi đo lại sau 24 giờ thấy nóng lên; đống quá nhỏ thì khó nóng.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * riêng 1,2 kg oxygen/kg chất khô và 0,3 kg oxygen/m³ không khí là số giả sử làm tròn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', STRAW = '#facc15', STRAW_D = '#a16207', CORE = '#c2410c',
    VAPOUR = '#38bdf8', MICROBE = '#7c3aed';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m³|m|cm|kg|%|ngày|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m³|m|cm|kg|%|days?|sentences?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function mound(cx, yBase, opts) {
    opts = opts || {};
    var w = opts.w || 72, h = opts.h || 86;
    var outer = opts.wet ? '#a16207' : STRAW;
    var inner = opts.cool ? '#d97706' : CORE;
    var s = path('M' + (cx - w) + ',' + yBase + ' Q' + cx + ',' + (yBase - h * 1.4) + ' ' + (cx + w) + ',' + yBase + ' Z', STRAW_D, 1.8, outer);
    s += path('M' + (cx - Math.round(w * 0.56)) + ',' + yBase + ' Q' + cx + ',' + (yBase - h * 0.92) + ' ' + (cx + Math.round(w * 0.56)) + ',' + yBase + ' Z', 'none', 0, inner);
    if (opts.thermo !== false) {
      var colH = opts.cool ? 14 : 34;
      s += rect(cx - 4, yBase - h + 6, 8, 52, '#ffffff', LINE, 1.4, 3);
      s += rect(cx - 2, yBase - h + 58 - colH, 4, colH, RED, 'none', 0, 1);
    }
    if (opts.vapour) {
      s += path('M' + (cx - 22) + ',' + (yBase - h + 4) + ' Q' + (cx - 28) + ',' + (yBase - h - 10) + ' ' + (cx - 20) + ',' + (yBase - h - 22) +
        ' M' + (cx + 20) + ',' + (yBase - h + 4) + ' Q' + (cx + 14) + ',' + (yBase - h - 10) + ' ' + (cx + 22) + ',' + (yBase - h - 22), VAPOUR, 2.2);
    }
    if (opts.gas) {
      s += '<circle cx="' + (cx - w - 18) + '" cy="' + (yBase - 34) + '" r="4.5" fill="' + BLUE + '"/><circle cx="' + (cx - w - 8) + '" cy="' + (yBase - 34) + '" r="4.5" fill="' + BLUE + '"/>';
      s += '<circle cx="' + (cx + w + 8) + '" cy="' + (yBase - 42) + '" r="4.5" fill="' + SLATE + '"/><circle cx="' + (cx + w + 18) + '" cy="' + (yBase - 42) + '" r="4.5" fill="' + SLATE + '"/><circle cx="' + (cx + w + 28) + '" cy="' + (yBase - 42) + '" r="4.5" fill="' + SLATE + '"/>';
    }
    if (opts.microbes) {
      s += '<circle cx="' + (cx - 18) + '" cy="' + (yBase - 24) + '" r="3.5" fill="' + MICROBE + '"/>' +
        '<circle cx="' + (cx + 16) + '" cy="' + (yBase - 20) + '" r="3.5" fill="' + MICROBE + '"/>' +
        '<circle cx="' + (cx + 4) + '" cy="' + (yBase - 36) + '" r="3.5" fill="' + MICROBE + '"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    mound(200, 128, { vapour: true }) +
    lab(200, 158, 'không lửa sao nóng 60 °C?', 'no fire yet 60 °C inside?', RED, 22) +
    same(200, 206, '?', RED, 26),
    230
  );

  var figReact = card(
    mound(200, 128, { gas: true, microbes: true }) +
    lab(200, 158, 'vi khuẩn + oxygen -> nhiệt', 'microbes + oxygen -> heat', BLUE, 22),
    200
  );

  var figSlow = card(
    mound(200, 128, { vapour: true, microbes: true }) +
    lab(200, 158, 'phản ứng chậm, không có lửa', 'slow reaction, no flames', GREEN, 22),
    200
  );

  var figNeed = card(
    mound(200, 128, { gas: true }) +
    lab(200, 158, 'cần cả nước lẫn không khí', 'needs both water and air', BLUE, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật ở đống ủ', 'Measured compost heat', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Thùng nhỏ: 40–50 °C', 'Small bin: 40–50 °C', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Đống lớn: 60–70 °C', 'Big pile: 60–70 °C', RED, 22),
    208
  );

  var figSummary = card(
    mound(200, 126, { vapour: true, gas: true, microbes: true }) +
    path('M200,130 V232', '#cbd5e1', 2) +
    lab(100, 158, 'toả nhiệt', 'gives heat', RED, 22) +
    lab(300, 158, 'nước và khí', 'water & air', BLUE, 22) +
    lab(100, 208, 'hơi nước', 'water vapour', BLUE, 22) +
    lab(300, 208, 'nhiệt kế dài', 'long probe', GREEN, 22),
    248
  );

  var figC1 = card(
    mound(102, 124, { w: 56, h: 78 }) +
    rect(232, 102, 136, 22, STRAW, STRAW_D, 1.6, 4) +
    lab(102, 150, '1,2 m: 58 °C', '1.2 m: 58 °C', RED, 22) +
    lab(300, 150, '15 cm: 27 °C', '15 cm: 27 °C', BLUE, 22) +
    lab(200, 202, 'vì sao đống cao nóng hơn?', 'why is the tall heap hotter?', RED, 22),
    242
  );

  var figC2 = card(
    mound(200, 124, { cool: true, w: 72, h: 58 }) +
    lab(200, 156, 'xẹp cứng, còn ẩm, tụt 35 °C', 'packed, damp, down to 35 °C', BLUE, 22) +
    lab(200, 206, 'làm cách nào hợp nhất?', 'which fix works best?', RED, 22),
    244
  );

  var figP1 = card(
    mound(102, 124, { w: 56, h: 72, thermo: false }) +
    S.arrow(176, 92, 224, 92, LINE, 3) +
    mound(298, 124, { w: 44, h: 52, wet: true, thermo: false }) +
    lab(102, 152, 'đầu: 200 kg', 'start: 200 kg', INK, 22) +
    lab(298, 152, 'sau: 120 kg', 'later: 120 kg', BLUE, 22) +
    lab(200, 204, '80 kg chất khô đi đâu?', 'where did 80 kg go?', RED, 22),
    242
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Đống phân nóng lên chỉ nhờ', 'The compost gets hot only', INK, 22) +
    lab(200, 106, 'phơi nắng cả ngày thôi!', 'from sitting in the sun!', INK, 22) +
    lab(200, 188, 'Bạn Tú nhầm ở chỗ nào?', 'Where is Tu wrong?', RED, 22),
    230
  );

  var figP3 = card(
    rect(30, 54, 140, 62, STRAW, STRAW_D, 1.6, 8) +
    path('M48,74 H152 M48,96 H152', STRAW_D, 2.4) +
    rect(230, 54, 140, 62, STRAW, STRAW_D, 1.6, 8) +
    path('M248,72 H270 M284,72 H306 M320,72 H342 M254,96 H276 M290,96 H312 M326,96 H348', STRAW_D, 2.4) +
    lab(100, 148, 'rơm dài', 'whole straw', SLATE, 22) +
    lab(300, 148, 'băm ngắn 3 cm', 'chopped 3 cm', BLUE, 22) +
    lab(200, 204, 'nóng nhanh hơn hay chậm hơn?', 'heats faster or slower?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '45 kg; 1,2 kg oxygen/kg', '45 kg; 1.2 kg oxygen/kg', INK, 22) +
    lab(200, 108, '1 m³ khí có 0,3 kg oxygen', '1 m³ air has 0.3 kg oxygen', BLUE, 22) +
    lab(200, 192, 'cần ít nhất mấy m³ khí?', 'minimum m³ of air needed?', RED, 22),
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
      ['A', '38', '5'],
      ['B', '57', '1'],
      ['C', '54', '4'],
      ['D', '72', '2']
    ];
    var s = lab(56, 28, 'Đống', 'Heap', SLATE, 22) +
      lab(166, 28, 'Nước (%)', 'Water (%)', SLATE, 22) +
      lab(314, 28, 'Ngày >55 °C', 'Days >55 °C', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-heap="' + r[0] + '" data-wet="' + r[1] + '" data-days="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(166, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '50–60% và ≥ 3 ngày: ?', '50–60% & ≥ 3 days: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(26, 114, 152, 14, '#38bdf8', BLUE, 1.4, 4) +
    mound(102, 116, { w: 54, h: 66, wet: true, cool: true }) +
    mound(300, 124, { w: 54, h: 66 }) +
    lab(102, 152, 'trũng: 32 °C', 'wet: 32 °C', RED, 22) +
    lab(300, 152, 'cao: 57 °C', 'dry: 57 °C', BLUE, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'thùng A', 'bin A', INK, 22) +
    lab(298, 86, 'thùng B', 'bin B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Không có lửa sao nóng,', 'No fire cannot get hot,', INK, 22) +
    lab(200, 106, 'chắc ai đốt bên trong!', 'someone lit a fire inside!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altReact = q('Mặt cắt đống ủ vàng rơm ruột nâu cam có chấm tím vi khuẩn, chấm xanh oxygen đi vào và chấm xám carbon dioxide đi ra.', 'Cutaway straw mound with orange-brown core, purple microbe dots, blue oxygen entering and grey carbon dioxide leaving.');
  var altSlow = q('Mặt cắt đống ủ bốc nét hơi nước xanh nhạt lên cao, không có ngọn lửa, ruột màu nâu cam nóng.', 'Cutaway compost heap with light-blue water vapour curves rising, no flames, warm orange-brown core.');
  var altNeed = q('Mặt cắt đống ủ có nhiệt kế đỏ cắm giữa ruột cùng chấm xanh oxygen đi vào khe rỗng.', 'Cutaway compost heap with red thermometer in core and blue oxygen dots entering gaps.');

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
    id: 'c8-compost-heat',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng toả nhiệt: không ai nhóm lửa, vì sao ruột đống phân ủ lại nóng tới 60 °C?',
      'Extension on heat-releasing reactions: with no fire, how does a compost core reach 60 °C?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('toả nhiệt', 'exothermic'),
      q('oxygen', 'oxygen'),
      q('carbon dioxide', 'carbon dioxide'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('khối lượng', 'mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghé Mạ Nhà Nông', verified: '2026-12-31', title: q('Vì sao đống phân chuồng tự nóng tới 60 °C?', 'Why does a manure heap heat itself to 60 °C? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=FXTOutSvMWc' },
      { kind: 'video', lang: 'en', source: 'Epic Gardening', verified: '2026-12-31', title: q('Đống ủ không nóng thì làm gì? (tiếng Anh)', 'What to do when a compost pile is not heating up'), url: 'https://www.youtube.com/watch?v=U56Lv1A4K5A' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng tháng Chạp lạnh căm, đống rơm trộn phân bò sau nhà ngoại bốc hơi trắng nghi ngút. Ngoại cắm cây nhiệt kế dài vào ruột đống, rút ra: gần 60 độ. Không ai nhóm lửa, đống ủ lại nằm trong bóng râm.',
          'On a chilly December morning, the straw-and-manure heap behind Grandma’s house steams white. She pushes a long thermometer into the core and pulls it out at nearly 60 °C. Nobody lit a fire, and the heap sits in the shade.'
        ),
        prompt: q(
          'Không có lửa và cũng không phơi nắng, nhiệt lượng làm ruột đống ủ nóng tới 60 °C sinh ra từ đâu?',
          'With no fire and no direct sunlight, where does the heat warming the compost core to 60 °C come from?'
        ),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt đống phân ủ vàng rơm ruột nâu cam cắm nhiệt kế cột đỏ, hơi nước xanh nhạt bay lên và dấu hỏi.', 'Cutaway yellow-straw compost heap with orange-brown core, red thermometer, light-blue steam, and question mark.')
        },
        options: [
          { text: q('Rơm giữ lại hơi nóng của nắng mấy hôm trước y như cái chăn dày, rồi nhả dần ra', 'Straw keeps heat from the last sunny days like a thick blanket and then slowly lets it out') },
          { text: q('Vi khuẩn và nấm làm chất trong rơm phản ứng với oxygen, sinh ra nhiệt lượng', 'Microbes and fungi react straw substances with oxygen, releasing heat') },
          { text: q('Lòng đất mùa này ấm hơn không khí nên truyền nhiệt lên rồi dồn hết vào ruột đống', 'The ground is now warmer than the air, so heat climbs up and gathers inside the heap core') }
        ],
        answer: 1,
        reveal: q(
          'Trong rơm và phân có tinh bột, chất xơ, chất đạm. Vi khuẩn và nấm sống trên rơm ẩm làm các chất ấy phản ứng với oxygen, sinh ra carbon dioxide, nước và toả nhiệt mà không cần ngọn lửa.',
          'Straw and manure hold starch, fibre, and protein. Microbes and fungi on damp straw react those substances with oxygen, producing carbon dioxide, water, and heat without any flames.'
        )
      },

      explore: {
        intro: q(
          'Đống mẫu giả sử: cao 1 m, ẩm vừa, tơi xốp, ngày thứ tư ruột 55 °C; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline heap: 1 m tall, damp, loose, core 55 °C on day four; game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-compost-heat/lab',
        tasks: [
          { id: 'c8tl-t1', auto: true, text: q('Mở Ruột đống nóng hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the heap core hotter or cooler? Get 4 cases right on the first guess.') },
          { id: 'c8tl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8tl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi độ nóng có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the heat have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong ruột đống phân ủ xảy ra phản ứng gì?', 'What reaction happens inside a compost heap core?'),
            items: [
              { svg: figReact, alt: altReact,
                text: q('Trong rơm và phân có tinh bột, chất xơ, chất đạm: những **chất phản ứng** được.', 'Straw and manure hold starch, fibre, and protein—all active **reactants**.') },
              { svg: figReact, alt: altReact,
                text: q('Vi khuẩn và nấm làm chúng phản ứng với **oxygen**, sinh **carbon dioxide**, nước và nhiệt.', 'Microbes and fungi react them with **oxygen**, producing **carbon dioxide**, water, and heat.') },
              { svg: figSlow, alt: altSlow,
                text: q('Đây là phản ứng **toả nhiệt**, chậm hơn cháy rất nhiều nên không hề có lửa.', 'This **exothermic** reaction runs far slower than burning, so no flames appear.') },
              { svg: figNeed, alt: altNeed,
                text: q('Vi khuẩn cần đủ cả nước lẫn không khí mới hoạt động đều đặn được.', 'Microbes need both moisture and air to keep working steadily.') },
              { svg: figSlow, alt: altSlow,
                text: q('Hơi trắng bốc lên sáng lạnh là hơi nước gặp lạnh ngưng lại, không phải khói.', 'White mist on cold mornings is cooling water vapour, not smoke.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Có nóng là phải có lửa? Không: nhiều phản ứng hoá học toả nhiệt diễn ra chậm, làm vật nóng lên mà không bốc cháy.', 'Hot means fire? No: many exothermic chemical reactions run slowly, warming materials without any flames.') },
          {
            type: 'check',
            question: mc('c8tl-c1', 'explain',
              q('Giả sử cùng mẻ rơm phân ẩm, thoáng: nửa chất đống cao 1,2 m, nửa trải mỏng 15 cm; bốn ngày sau mục như nhau, đống cao 58 °C, lớp mỏng 27 °C. Vì sao?',
                'Suppose one damp, airy batch splits into a 1.2 m heap and 15 cm layer; both rot equally, yet hit 58 °C and 27 °C. Why?'),
              [
                [q('Lớp mỏng nằm sát đất lạnh nên vi khuẩn gần như nghỉ', 'The thin layer lies on cold ground, so its microbes almost stop'),
                  q('Đọc lại đề: rơm hai bên mục đi thế nào? Vi khuẩn nghỉ thì rơm có mục như vậy không?', 'Read again: how did the straw rot on both sides? Would resting microbes do that?')],
                [q('Đống cao có lớp ngoài giữ nhiệt lại, còn lớp mỏng mất nhiệt ra khí trời', 'The tall heap traps heat inside, while the thin layer loses heat to air'),
                  q('Lớp rơm bên ngoài đống cao giữ nhiệt sinh ra ở ruột, còn lớp mỏng tản hết nhiệt ra xung quanh.', 'Outer straw on the tall heap traps core heat, whereas the thin layer sheds heat into the air.'), true],
                [q('Ở lớp mỏng 15 cm thì phản ứng thu nhiệt vào thay vì toả nhiệt như ở đống cao', 'In the 15 cm layer the reaction absorbs heat instead of releasing heat like the heap'),
                  q('Cùng một mẻ rơm trộn phân và cùng phản ứng thì bản chất toả nhiệt có đảo ngược không?', 'With the same mix and reaction, does heat release flip—or does the heat simply escape faster?')],
                [q('Đống cao nặng hơn nên sức nặng ép các cọng rơm sinh nhiệt, còn lớp mỏng thì quá nhẹ', 'The tall heap is heavier, so its weight squeezes heat out of straw; the layer is too light'),
                  q('Chồng sách nặng nằm yên trên bàn có tự nóng lên không?', 'Does a heavy stack of books resting on a table heat itself up?')]
              ],
              q('Cả hai bên đều phản ứng toả nhiệt như nhau, nhưng đống cao 1,2 m có lớp rơm dày bọc quanh giữ nhiệt trong ruột, còn lớp mỏng 15 cm để nhiệt thất thoát nhanh ra không khí.',
                'Both sides release heat at the same rate, yet the 1.2 m heap traps warmth inside its thick outer straw while the 15 cm layer quickly loses heat to the surrounding air.'),
              { svg: figC1, alt: q('Trái: đống cao 1,2 m đạt 58 °C; phải: lớp mỏng 15 cm chỉ 27 °C, hỏi vì sao đống cao nóng hơn.', 'Left: 1.2 m heap at 58 °C; right: 15 cm layer at 27 °C, asking why the tall heap is hotter.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ các thử nghiệm ủ phân', 'Measured figures from real composting studies'),
            items: [
              { svg: figRealNum, alt: q('Thùng ủ nhỏ đạt 40 tới 50 °C trong hai ba ngày; đống lớn đạt 60 tới 70 °C sau ba tới năm ngày.', 'Small bins reach 40 to 50 °C in two to three days; large piles reach 60 to 70 °C in three to five days.'),
                text: q('Thùng ủ nhỏ lên 40–50 °C trong hai ba ngày; đống lớn lên 60–70 °C sau ba tới năm ngày.', 'Small bins hit 40–50 °C in days; large piles reach 60–70 °C in three to five days.') },
              { svg: figRealNum, alt: q('Độ ẩm hợp nhất cho đống ủ là khoảng 50 tới 60 phần trăm nước.', 'Ideal compost moisture is about 50 to 60 percent water.'),
                text: q('Độ ẩm hợp nhất cho vi khuẩn làm việc là khoảng 50 tới 60 phần trăm nước.', 'Best moisture for microbes to work is roughly 50 to 60 percent water.') },
              { svg: figNeed, alt: altNeed,
                text: q('Giữ ruột trên 55 °C nhiều ngày liền giúp diệt hạt cỏ dại và mầm bệnh.', 'Holding the core above 55 °C for days helps kill weed seeds and germs.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hơi trắng bay lên từ đống ủ là khói? Không: đó là hơi nước từ ruột nóng bay lên gặp không khí lạnh ngưng lại.', 'White mist rising from compost is smoke? No: it is water vapour from the hot core condensing in cool air.') },
          {
            type: 'check',
            question: mc('c8tl-c2', 'real-world',
              q('Giả sử đống ủ hai tuần tụt từ 60 °C xuống 35 °C; ruột còn nhiều rơm chưa mục, đã xẹp cứng, bóp vẫn ẩm vừa. Làm gì hợp nhất?',
                'Suppose a two-week heap drops from 60 °C to 35 °C; the core still has unrotted straw, is packed hard, yet feels damp. What is the best fix?'),
              [
                [q('Đảo tơi cả đống, đưa lớp ngoài vào trong để oxygen vào ruột', 'Turn the heap loose, moving outer straw inside so fresh oxygen enters'),
                  q('Đống bị xẹp cứng làm bí khí; đảo tơi giúp oxygen len vào lại để vi khuẩn hoạt động mạnh.', 'The packed heap ran low on air; turning it loose restores oxygen for microbes to heat up.'), true],
                [q('Tưới thêm thật nhiều nước cho sũng đẫm cả đống từ đỉnh xuống tận đáy', 'Pour loads more water until the whole heap is soaked from top to bottom'),
                  q('Đề nói bóp rơm thấy ẩm ra sao? Đổ thêm nước thì các khe rỗng còn lại gì?', 'How damp was the squeezed straw? What would more water leave in the gaps?')],
                [q('Giẫm mạnh lên đỉnh đống cho khối rơm xẹp chặt cứng thêm', 'Stomp firmly on top so the whole straw mound packs down even tighter'),
                  q('Giẫm xuống thì các khe rỗng trong đống rộng ra hay hẹp lại?', 'Does stamping make the gaps in the heap wider or narrower?')],
                [q('Trùm kín bạt ni lông phủ sát mặt đất quanh đống rồi để yên đó luôn', 'Wrap tight plastic sheeting down to the ground around it and leave it untouched'),
                  q('Đống đang nguội dần sau hai tuần. Trùm bạt lại thì trong ruột có thêm được thứ gì?', 'The heap has been cooling for two weeks. Does a cover add anything to its core?')]
              ],
              q('Đống vẫn ẩm và còn nhiều rơm nhưng đã xẹp cứng nên thiếu không khí ở ruột. Đảo tơi cả đống và đưa lớp ngoài vào trong giúp cấp lại oxygen để phản ứng nóng trở lại.',
                'The heap is still damp with plenty of straw, yet compaction starved the core of air. Turning it loose and moving outer layers inside restores oxygen so heating resumes.'),
              { svg: figC2, alt: q('Đống ủ bị xẹp cứng, còn ẩm vừa, nhiệt độ tụt xuống 35 °C, hỏi làm cách nào hợp nhất.', 'Compacted damp heap cooled to 35 °C, asking which fix works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không thọc tay vào ruột đống ủ dễ bỏng; nhờ người lớn đo nhiệt kế dài, rửa tay xà phòng; thấy khói khét thì tránh xa, báo người lớn.', 'Never stick hands into a compost core; let an adult use a long thermometer, wash with soap; back away and call an adult if acrid smoke appears.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: phản ứng toả nhiệt, cần nước và khí, hơi nước không phải khói, đo bằng nhiệt kế dài.', 'Summary of four points: gives off heat, needs water and air, steam not smoke, long thermometer.') },
        keyPoints: [
          { svg: figReact, alt: altReact, text: q('Vi khuẩn làm chất trong rơm phản ứng với oxygen, toả nhiệt.', 'Microbes react straw compounds with oxygen, releasing heat.') },
          { svg: figSlow, alt: altSlow, text: q('Phản ứng toả nhiệt chậm nên nóng lên mà không có lửa.', 'This slow exothermic reaction heats the core without flames.') },
          { svg: figNeed, alt: altNeed, text: q('Vi khuẩn cần đủ cả nước lẫn không khí để hoạt động.', 'Microbes need both water and air to keep working.') },
          { svg: figRealNum, alt: q('Đống lớn có thể đạt 60–70 °C với độ ẩm hợp nhất 50–60%.', 'Large heaps can reach 60–70 °C at 50–60% ideal moisture.'),
            text: q('Hơi trắng là hơi nước; không thọc tay vào ruột đống ủ.', 'White mist is water vapour; never stick hands into the core.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối Phản ứng hoá học: rơm và phân biến đổi thành chất mới kèm toả nhiệt.', 'Links to Chemical reactions: straw and manure form new substances while releasing heat.') },
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: độ tơi xốp và kích thước mảnh ảnh hưởng tốc độ toả nhiệt.', 'Links to Reaction rate: airflow and piece size shape how fast heat builds up.') }
        ]
      },

      practice: {
        questions: [
          mc('c8tl-p1', 'connect',
            q('Nối Bảo toàn khối lượng: giả sử lúc đầu đống ủ có 200 kg chất khô, ba tháng sau còn 120 kg, không ai lấy bớt hay bị cuốn trôi. 80 kg kia đi đâu?',
              'Link to Conservation of mass: suppose a heap starts with 200 kg of dry matter and leaves 120 kg after three months with nothing removed or washed away. Where did the 80 kg go?'),
            [
              [q('80 kg chất khô đó đã tự tiêu biến hoàn toàn không còn thành bất kì chất nào nữa', 'That 80 kg of dry matter vanished completely without turning into any substance'),
                q('Theo định luật bảo toàn khối lượng, các nguyên tử trong 80 kg chất khô có tự mất hẳn được không?', 'By conservation of mass, can atoms simply vanish—or did they form gases that escaped?')],
              [q('80 kg đó biến thành nhiệt lượng nguyên chất nên cân không còn đo được khối lượng', 'That 80 kg turned purely into heat so no mass of matter remained anywhere'),
                q('Nhiệt có đặt lên cân được không? Chất phản ứng xong thì biến thành gì?', 'Can heat be put on a scale? What do reactants become after reacting?')],
              [q('80 kg đã phản ứng thành khí carbon dioxide và hơi nước bay thoát ra không khí', 'That 80 kg reacted into carbon dioxide gas and water vapour escaping into the air'),
                q('Tổng khối lượng vẫn bảo toàn: phần hụt đi chính là khí carbon dioxide và hơi nước đã bay lên.', 'Total mass is conserved: the missing part escaped as carbon dioxide gas and water vapour.'), true],
              [q('80 kg chất khô đó bị nén chặt lại nên thể tích nhỏ hơn làm khối lượng giảm đi', 'That 80 kg was pressed tighter so smaller volume reduced its total mass'),
                q('Nén một vật cho nhỏ thể tích lại có làm giảm khối lượng của vật đó đi không?', 'Does squeezing material into a smaller volume change its mass?')]
            ],
            q('Khối lượng không tự mất đi. 80 kg chất khô đã tham gia phản ứng với oxygen, chuyển thành khí carbon dioxide và hơi nước bay thoát vào không khí.',
              'Mass never vanishes. That 80 kg of dry matter reacted with oxygen to form carbon dioxide gas and water vapour that escaped into the air.'),
            { svg: figP1, alt: q('Đống ủ ban đầu 200 kg chất khô, sau còn 120 kg, hỏi 80 kg chất khô đi đâu.', 'Heap starting at 200 kg dry matter and ending at 120 kg, asking where 80 kg went.') }),
          mc('c8tl-p2', 'find-error',
            q('Bạn Tú nói: "Đống phân ủ nóng lên là nhờ phơi nắng ngoài trời cả ngày thôi!". Dấu hiệu thực tế nào cho thấy bạn Tú nhầm?',
              'Tu says: "The compost heap only gets hot because it sits in the sun all day!" Which real observation proves Tu wrong?'),
            [
              [q('Đống ủ ngoài sân buổi trưa có lớp vỏ ấm hơn lúc sáng sớm', 'A heap in the yard has a warmer outer layer at noon than at dawn'),
                q('Dấu này có trái với lời bạn Tú không, hay còn hợp với lời bạn ấy?', 'Does this sign go against Tu, or does it actually fit what Tu says?')],
              [q('Đống ủ bốc hơi trắng thấy rõ nhất vào những buổi sáng mùa đông trời lạnh', 'White mist over the heap is easiest to see on cold winter mornings'),
                q('Hơi trắng cho biết ruột đang ấm. Nó có cho biết hơi ấm ấy từ đâu ra không?', 'Mist tells you the core is warm. Does it tell you where that warmth comes from?')],
              [q('Đống ủ sát bức tường hướng tây, chiều nào cũng có nắng, thì ruột nóng tới 58 °C', 'A heap by a west wall that gets sun every afternoon reaches 58 °C in its core'),
                q('Đống này có nắng mỗi chiều. Vậy con loại được nắng ra chưa?', 'This heap gets sun every afternoon. So have you ruled the sun out?')],
              [q('Đống để trong bóng râm vẫn nóng 60 °C ở ruột, ấm hơn vỏ ngoài cả ban đêm', 'A shaded heap still hits 60 °C inside, hotter than outside at night'),
                q('Ruột nóng hơn vỏ ngoài ngay cả trong bóng râm và ban đêm chứng tỏ nhiệt sinh ra từ bên trong.', 'A core hotter than the surface in shade and at night proves heat is generated inside.'), true]
            ],
            q('Nếu chỉ do nắng chiếu, mặt ngoài phải nóng nhất và đống trong bóng râm sẽ nguội. Thực tế đống trong bóng râm vẫn nóng 60 °C ở ruột và giữ nóng suốt đêm, chứng tỏ nhiệt sinh từ phản ứng bên trong.',
              'If sunlight caused it, the surface would be hottest and shaded heaps would stay cool. In reality, shaded heaps reach 60 °C inside and stay hot overnight, proving heat comes from internal reactions.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tú nói đống phân nóng chỉ nhờ phơi nắng, hỏi bạn Tú nhầm ở đâu.', 'Frame quoting Tu saying compost heats only from sunlight, asking where Tu is wrong.') }),
          mc('c8tl-p3', 'what-if',
            q('Giả sử cùng lượng rơm đó nhưng người ta băm ngắn 3 cm trước khi trộn phân, vẫn giữ tơi xốp và ẩm vừa. Ruột đống nóng lên nhanh hơn hay chậm hơn, vì sao?',
              'Suppose the same straw is chopped to 3 cm pieces before mixing, while staying loose and damp. Does the core heat up faster or slower, and why?'),
            [
              [q('Chậm hơn, vì rơm ngắn nằm khít vào nhau nên không khí không lọt vào được', 'Slower, because short straw packs tight and keeps the air from getting inside'),
                q('Đọc lại đề: sau khi băm và trộn, đống có còn tơi xốp không?', 'Read again: after chopping and mixing, was the heap still loose?')],
              [q('Nhanh hơn, vì mảnh rơm nhỏ tăng diện tích tiếp xúc cho vi khuẩn phản ứng', 'Faster, as smaller pieces expose more total surface area to microbes'),
                q('Tăng diện tích tiếp xúc giúp vi khuẩn và oxygen gặp chất trong rơm nhanh hơn, toả nhiệt nhanh hơn.', 'Greater surface area lets microbes and oxygen react with straw faster, building heat quicker.'), true],
              [q('Không đổi gì hết, vì tổng khối lượng rơm trước và sau khi băm vẫn bằng nhau', 'Completely unchanged, because total straw mass stays identical before and after chopping'),
                q('Nhớ bài Tốc độ phản ứng: cùng khối lượng nhưng chia nhỏ thì tốc độ phản ứng có đổi không?', 'Recall Reaction rate: with equal mass, does breaking a solid into smaller pieces change reaction rate?')],
              [q('Chậm hơn, vì mỗi mảnh ngắn chứa ít chất nên vi khuẩn mau hết thức ăn', 'Slower, because each short piece holds little food and microbes soon run out'),
                q('Cộng tất cả các mảnh lại thì lượng rơm có ít đi so với lúc chưa băm không?', 'Adding all the pieces together, is there less straw than before chopping?')]
            ],
            q('Ruột đống nóng lên nhanh hơn. Khi băm rơm ngắn 3 cm mà vẫn giữ tơi xốp, tổng diện tích tiếp xúc giữa chất phản ứng với vi khuẩn và oxygen tăng lên nên tốc độ phản ứng nhanh hơn.',
              'The core heats faster. Chopping straw to 3 cm while keeping it loose increases total surface area for microbes and oxygen to reach reactants, speeding up the reaction.'),
            { svg: figP3, alt: q('Trái: rơm nguyên cọng; phải: rơm băm ngắn 3 cm, hỏi ruột đống nóng nhanh hơn hay chậm hơn.', 'Left: whole straw; right: 3 cm chopped straw, asking if the core heats faster or slower.') }),
          {
            id: 'c8tl-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử 45 kg chất khô phản ứng hết, cứ 1 kg cần 1,2 kg oxygen; mỗi mét khối không khí có 0,3 kg oxygen. Đống ủ cần ít nhất bao nhiêu mét khối không khí?',
              'Suppose 45 kg of dry matter reacts fully, needing 1.2 kg of oxygen per 1 kg; each m³ of air holds 0.3 kg of oxygen. What is the minimum m³ of air needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 45 kg chất khô, 1,2 kg oxygen mỗi kg, 1 m³ khí có 0,3 kg oxygen, hỏi cần ít nhất mấy m³ khí.', 'Box showing 45 kg dry matter, 1.2 kg oxygen/kg, 0.3 kg oxygen per m³ air, asking minimum m³ of air.') },
            answer: 180, tolerance: 0, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 54, feedback: q('Con mới tính ra tổng khối lượng oxygen cần dùng là 54 kg (45 × 1,2); cần chia cho 0,3 kg mỗi m³ nữa nhé?', 'You found the total oxygen mass of 54 kg (45 × 1.2); now divide by 0.3 kg per m³?') },
              { value: 150, feedback: q('Con lấy 45 chia 0,3 mà quên bước nhân 1,2 kg oxygen cho mỗi kg chất khô trước nhé?', 'You divided 45 by 0.3 without first multiplying by 1.2 kg of oxygen per kg of dry matter?') },
              { value: 16.2, feedback: q('Con lấy 54 nhân 0,3 thay vì chia 54 cho 0,3 kg oxygen trong mỗi mét khối không khí nhé?', 'You multiplied 54 by 0.3 instead of dividing 54 by 0.3 kg of oxygen per cubic metre?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: tìm tổng số kg oxygen cần dùng (nhân 45 với 1,2), rồi chia cho lượng oxygen trong mỗi mét khối khí nhé?', 'Recheck two steps: find total kg of oxygen needed (45 times 1.2), then divide by oxygen per m³ of air?'),
            hint: q('45 kg chất khô cần bao nhiêu kg oxygen? Biết mỗi m³ khí có 0,3 kg oxygen, làm phép tính nào để ra số m³ khí?', 'How many kg of oxygen do 45 kg need? With 0.3 kg per m³ of air, which operation gives m³?'),
            explain: q('Tổng khối lượng oxygen cần là 45 × 1,2 = 54 kg. Thể tích không khí ít nhất cần đi qua là 54 : 0,3 = 180 m³.',
              'Total oxygen needed is 45 × 1.2 = 54 kg. Minimum air volume needed is 54 ÷ 0.3 = 180 m³.')
          },
          {
            id: 'c8tl-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng khiến một đống phân ủ nóng lên và bốc hơi trắng.',
              'Put the 5 stages that make a compost heap heat up and steam in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Trộn rơm với phân ẩm rồi chất thành đống tơi xốp', 'Mix straw with damp manure and stack into a loose heap') },
              { text: q('Không khí mang oxygen len vào các khe rỗng trong đống', 'Air carrying oxygen enters the open gaps inside the heap') },
              { text: q('Vi khuẩn làm chất trong rơm phản ứng với oxygen', 'Microbes make substances in the straw react with oxygen') },
              { text: q('Nhiệt sinh ra dồn lại làm nóng ruột đống ủ', 'Released heat builds up and warms the core of the heap') },
              { text: q('Nước trong ruột nóng bốc thành hơi bay lên trên', 'Water in the hot core turns to vapour and rises upward') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Trộn rơm phân ẩm thành đống -> khí vào khe rỗng -> vi khuẩn làm chất phản ứng với oxygen -> nhiệt dồn lại làm nóng ruột -> nước bốc hơi bay lên.',
              'Stack damp mix -> air enters gaps -> microbes react straw with oxygen -> heat builds in core -> water rises as vapour.')
          },
          mc('c8tl-p6', 'real-world',
            q('Bảng bốn đống ủ giả sử: phân dùng tốt cần độ ẩm từ 50% tới 60% và giữ ruột trên 55 °C ít nhất 3 ngày. Chọn đống nào?',
              'Table of four supposed compost heaps: good compost needs 50% to 60% water and a core above 55 °C for at least 3 days. Which heap fits?'),
            [
              [q('Đống A, vì giữ trên 55 °C tới 5 ngày là lâu nhất trong cả bảng', 'Heap A, staying above 55 °C for 5 days, the longest time shown'),
                q('Đống A giữ 5 ngày trên 55 °C nhưng độ ẩm chỉ 38% có nằm trong khoảng 50% tới 60% không?', 'Heap A holds 5 days above 55 °C, yet is 38% water within the 50% to 60% range?')],
              [q('Đống B, vì độ ẩm 57% nằm gọn trong khoảng 50% tới 60%', 'Heap B, with 57% water sitting right inside the 50% to 60% range'),
                q('Đống B ẩm 57% nhưng chỉ giữ trên 55 °C đúng 1 ngày có đạt ít nhất 3 ngày không?', 'Heap B has 57% water, yet does 1 day above 55 °C meet the 3-day minimum?')],
              [q('Đống C, độ ẩm 54% và giữ trên 55 °C suốt 4 ngày, đạt cả hai mức', 'Heap C, 54% water and 4 days above 55 °C, meeting both limits'),
                q('Đống C đạt đồng thời hai điều kiện: ẩm 54% (trong 50–60%) và 4 ngày (≥ 3 ngày).', 'Heap C passes both: 54% water (within 50–60%) and 4 days (≥ 3 days).'), true],
              [q('Đống D, độ ẩm 72% rất nhiều nước và giữ trên 55 °C được 2 ngày', 'Heap D, very wet at 72% water and 2 days above 55 °C'),
                q('So 72% với khoảng 50–60% và 2 ngày với mốc 3 ngày xem đống D có đạt điều kiện nào không?', 'Compare 72% against 50–60% and 2 days against 3 days—does Heap D pass either?')]
            ],
            q('Chỉ đống C đạt cả hai điều kiện: độ ẩm 54% (trong khoảng 50–60%) và trên 55 °C suốt 4 ngày (≥ 3 ngày). Đống A quá khô (38%), đống B quá ngắn (1 ngày), đống D trượt cả hai.',
              'Only Heap C meets both limits: 54% water (within 50–60%) and 4 days above 55 °C (≥ 3 days). A is too dry (38%), B is too brief (1 day), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn đống ủ giả sử: A 38% và 5 ngày; B 57 và 1; C 54 và 4; D 72 và 2.', 'Table of four supposed heaps: A 38% and 5 days; B 57 and 1; C 54 and 4; D 72 and 2.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về đống ủ chỗ trũng, phép thử độ ẩm và câu nói của em nhỏ.',
          'Three supposed cases on a waterlogged heap, a moisture test, and a sibling’s remark.'
        ),
        questions: [
          mc('c8tl-a1', 'real-world',
            q('Giả sử hai đống ủ cùng mẻ, cùng cỡ; đống phải 57 °C, đống trái nằm chỗ trũng đọng nước chỉ 32 °C và có mùi hôi. Nghi gì trước và kiểm sao?',
              'Suppose two equal heaps from one batch differ: right hits 57 °C, left sits in a puddle at 32 °C with foul smell. What to suspect first and test?'),
            [
              [q('Nghi nước lấp khe thiếu oxygen; chia đôi đống trái, trộn rơm khô đảo tơi một nửa chỗ cao, để nguyên nửa kia đo', 'Suspect water blocked oxygen; split left heap, mix dry straw on high ground for half, leave half, and measure'),
                q('Chia đôi để xử lí một nửa và giữ nửa kia làm đối chứng giúp kiểm trực tiếp vai trò của nước và oxygen.', 'Treating half with dry straw on higher ground while keeping half unchanged directly tests water and oxygen.'), true],
              [q('Nghi đống trái ít phân hơn; trộn thêm thật nhiều phân tươi vào cả đống rồi chờ xem nó có nóng lên bằng đống phải không', 'Suspect less manure on the left; mix plenty of fresh manure into the whole heap and wait to see if it warms up'),
                q('Đề nói hai đống trộn từ mấy mẻ? Vậy lượng phân có khác nhau không?', 'How many batches were the two heaps mixed from? So could the manure differ?')],
              [q('Nghi chỗ trũng lạnh hơn; trùm bạt giữ ấm cho cả hai đống cùng lúc rồi một ngày sau đo lại nhiệt độ hai bên', 'Suspect the low spot is colder; cover both heaps at once to keep them warm, then measure again after one day'),
                q('Cả hai đống đều trùm thì lấy gì mà so? Còn mùi hôi thì cho con biết điều gì?', 'If both are covered, what do you compare? And what does the bad smell tell you?')],
              [q('Nghi cây nhiệt kế bị sai; mua cây mới rồi đo lại đúng một lần ở đống trái, thấy vẫn thấp thì bỏ luôn đống đó đi', 'Suspect a faulty thermometer; buy a new one, measure the left heap once and throw the heap away if it is still low'),
                q('Đống trái còn có mùi hôi. Nhiệt kế sai thì có làm ra mùi không?', 'The left heap also smells. Could a faulty thermometer cause a smell?')]
            ],
            q('Nên nghi nước đọng lấp hết khe rỗng làm đống trái thiếu oxygen. Kiểm bằng cách chia đôi đống trái: một nửa trộn rơm khô rồi đảo tơi ở chỗ cao ráo, nửa kia giữ nguyên làm đối chứng, vài ngày sau đo nhiệt cả hai.',
              'Suspect standing water filled the air gaps and starved the left heap of oxygen. Split it in two: mix half with dry straw loosely on higher ground, leave the other half as a control, and compare core temperatures days later.'),
            { svg: figA1, alt: q('Trái: đống ủ nằm chỗ trũng đọng nước 32 °C có mùi hôi; phải: chỗ cao 57 °C, hỏi nghi gì và kiểm sao.', 'Left: waterlogged heap at 32 °C with odor; right: dry spot at 57 °C, asking what to suspect and test.') }),
          mc('c8tl-a2', 'real-world',
            q('Giả sử một nhóm muốn biết lượng nước ảnh hưởng độ nóng đống ủ ra sao. Bày thử với thùng xốp thế nào cho công bằng?',
              'Suppose a group wants to test how water amount affects compost heat using foam bins. How should they run a fair test?'),
            [
              [q('Thùng ít nước để ngoài nắng gắt, thùng nhiều nước để trong bóng râm mát rồi đo nhiệt độ ở hai giờ khác nhau', 'Put the low-water bin in hot sun and the high-water bin in cool shade, measuring at different times of day'),
                q('Đổi cả chỗ đặt lẫn giờ đo thì làm sao biết nhiệt độ khác nhau là do lượng nước?', 'Changing both location and clock time hides whether water amount caused the temperature difference.')],
              [q('Thùng ít nước cho toàn rơm khô, thùng nhiều nước cho thật nhiều phân tươi và cỏ xanh rồi so một lần duy nhất', 'Fill the dry bin with plain straw and the wet bin with extra manure and green grass, comparing once'),
                q('Nếu tỉ lệ nguyên liệu khác hẳn nhau thì phép so sánh ảnh hưởng của lượng nước có còn công bằng không?', 'If the starting mix differs completely between bins, is the water-amount comparison fair?')],
              [q('Làm một thùng ít nước, một thùng nhiều nước, không đục lỗ thông hơi, rồi sờ tay mà đoán', 'Use one dry bin and one wet bin with no air holes, then touch the walls and guess'),
                q('Thiếu lỗ thông hơi, không lặp lại và chỉ đoán bằng tay dễ sai lệch; cần bày và đo thế nào?', 'No air vents, no repeats, and hand-guessing is unreliable—how should you control and measure it?')],
              [q('Thùng xốp cùng cỡ có lỗ khí, cùng rơm phân, cùng chỗ; chỉ đổi nước; nhiều thùng mỗi mức; đo giữa cùng giờ', 'Equal vented foam bins, same straw-manure mass and spot; vary only water; repeat bins; probe core same time'),
                q('Giữ cố định thùng, lỗ khí, nguyên liệu, vị trí và giờ đo ở giữa trên nhiều thùng, chỉ đổi lượng nước là công bằng.', 'Holding bins, vents, mix, location and core probe time fixed across repeated bins while varying only water is fair.'), true]
            ],
            q('Cách thử công bằng là dùng thùng xốp cùng cỡ có lỗ thông hơi, cùng khối lượng rơm khô và phân, đặt cùng chỗ; chỉ đổi lượng nước; mỗi mức làm nhiều thùng; đo ở chính giữa thùng cùng một giờ mỗi ngày.',
              'A fair test uses equal vented foam bins with the same dry straw and manure mass in the same spot, varying only water across repeated bins per level, and probing each core at the same time daily.'),
            { svg: figA2, alt: q('Hai khung trung tính thùng A và thùng B, hỏi bày thử công bằng đo ảnh hưởng lượng nước ra sao.', 'Two neutral frames bin A and bin B, asking how to run a fair moisture test.') }),
          {
            id: 'c8tl-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Không có lửa thì không thể nóng được, chắc có ai đốt bên trong đống rơm rồi!". Con trả lời em thế nào?',
              'A younger sibling says: "Nothing can get hot without fire—someone must have lit a fire inside the straw!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói không có lửa không thể nóng, chắc ai đốt bên trong, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying no fire cannot heat up so someone lit a fire, asking how you reply.') },
            points: [
              q('Không cần lửa vẫn nóng: vi khuẩn làm chất trong rơm phản ứng chậm với oxygen, toả nhiệt.', 'No fire is needed: microbes react straw slowly with oxygen, releasing heat.'),
              q('Hơi trắng bốc lên là hơi nước gặp lạnh, không phải khói lửa.', 'The white mist rising is cooling water vapour, not fire smoke.'),
              q('Vẫn không thọc tay vào ruột đống vì dễ bỏng, và tránh xa nếu thấy khói khét.', 'Still keep hands out of the hot core, and back away if acrid smoke appears.')
            ],
            model: q(
              'Không ai đốt đâu em: vi khuẩn trên cọng rơm ẩm làm chất trong rơm phản ứng chậm với oxygen nên tự toả nhiệt mà không có lửa. Làn trắng bay lên cũng là hơi nước gặp lạnh chứ không phải khói, nhưng mình không thọc tay vào vì ruột rất nóng nhé.',
              'Nobody lit a fire: microbes on damp straw slowly react straw compounds with oxygen, releasing heat without flames. The white mist is cooling water vapour, not smoke—still never stick hands in because the core is very hot.'
            ),
            explain: q('Câu trả lời cần nêu rõ: phản ứng chậm nhờ vi khuẩn với oxygen tự toả nhiệt mà không cần lửa, làn trắng là hơi nước, và nhắc không thọc tay vào ruột đống nóng.',
              'A good reply explains slow microbial reactions with oxygen release heat without flames, the white mist is water vapour, and warns not to poke hands into the hot core.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn, đeo bao tay, nhồi chặt vừa một túi lưới cỏ mới cắt và một túi lưới lá khô cùng cỡ, để trong bóng râm; sau một ngày cắm nhiệt kế vào giữa mỗi túi, đo ba lần; viết 2 câu nói vì sao hai số khác nhau.',
          'At-home task: with an adult and wearing gloves, pack one mesh bag of freshly cut grass and an equal bag of dry leaves in the shade; after one day probe the centre of each bag with a thermometer three times, and write 2 sentences explaining why the readings differ.'
        )
      },

      review: {
        cards: [
          { id: 'c8tl-r1', front: q('Vì sao ruột đống phân ủ nóng tới 60 °C mà không hề có ngọn lửa?', 'Why can a compost heap core reach 60 °C without any flames?'),
            back: q('Vi khuẩn và nấm làm chất trong rơm phản ứng chậm với oxygen, toả nhiệt dần mà không bốc cháy.', 'Microbes and fungi react straw slowly with oxygen, releasing steady heat without flames.') },
          { id: 'c8tl-r2', front: q('Vì sao đống ủ cao 1,2 m nóng hơn hẳn lớp rơm mỏng 15 cm dù mục như nhau?', 'Why is a 1.2 m heap much hotter than a 15 cm layer even when both rot equally?'),
            back: q('Đống cao có lớp rơm dày bọc ngoài giữ nhiệt trong ruột, còn lớp mỏng tản nhiệt ra không khí rất nhanh.', 'The tall heap insulates and traps core heat, whereas the thin layer loses heat rapidly to the air.') },
          { id: 'c8tl-r3', front: q('Khi đống ủ xẹp cứng, còn ẩm nhưng nguội dần, vì sao đảo tơi giúp nóng lại?', 'When a damp compacted heap cools down, why does turning it loose make it heat up again?'),
            back: q('Đảo tơi mở lại khe rỗng cho không khí mang oxygen vào ruột để vi khuẩn tiếp tục phản ứng toả nhiệt.', 'Turning reopens air gaps so oxygen reaches the core and microbes resume heat-releasing reactions.') },
          { id: 'c8tl-r4', front: q('Vì sao khối lượng chất khô của đống ủ giảm mạnh sau vài tháng dù không bị cuốn trôi?', 'Why does dry matter mass drop sharply over months even when nothing washes away?'),
            back: q('Phần chất khô hụt đi đã phản ứng tạo thành khí carbon dioxide và hơi nước bay thoát ra không khí.', 'The missing dry matter reacted into carbon dioxide gas and water vapour that escaped into the air.') },
          { id: 'c8tl-r5', front: q('Hơi trắng từ đống ủ là gì và cần nhớ quy tắc an toàn nào khi kiểm tra đống ủ?', 'What is the white mist from compost, and what safety rule applies when checking it?'),
            back: q('Đó là hơi nước gặp lạnh, không phải khói; không thọc tay vào ruột, nhờ người lớn đo nhiệt kế dài, rửa tay xà phòng.', 'It is cooling water vapour, not smoke; keep hands out, let an adult use a long probe, and wash with soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
