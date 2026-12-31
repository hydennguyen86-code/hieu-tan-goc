/* Lesson: p8-tin-roof — Mái tôn, mái lá: cùng một trời nắng, sao nhà mát nhà nóng? /
 * Tin roof, leaf roof: same sun, so why is one house cooler?
 * Bài mở rộng phần Sự truyền nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-mt-why: p8mt-c1 p8mt-p1 p8mt-p2 p8mt-p3 p8mt-a1
 * - p8-mt-act: p8mt-c2 p8mt-p4 p8mt-p5 p8mt-p6 p8mt-a2 p8mt-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Prieto Vicioso và cộng sự 2021, https://doi.org/10.23967/sahc.2021.303 [trích]:
 *   mặt dưới mái lá cọ trung bình 30,1 và 32,3 °C; mặt dưới mái tôn 50,5 và 48,5 °C; đo ngày nắng tháng 6–7/2019 ở Cộng hoà Dominica.
 * - Kindangen và cộng sự 2025, https://doi.org/10.13189/cea.2025.130215 [trích]:
 *   mặt mái cao nhất trong ngày ở Indonesia: tôn không sơn 57 °C, tôn sơn chống nóng 45 °C, lá dừa 38 °C; không khí trong phòng gần như không khác.
 * - International Journal of Energy and Environment 2014, http://ijee.ieefoundation.org/vol5/issue6/IJEE_08_v5n6.pdf [trích]:
 *   mặt trong tấm tôn trần cao nhất 73 °C; sơn trắng 48,1 °C; thêm 6 cm rơm 37,9 °C.
 * - Nason 1985, https://doi.org/10.1080/00038628.1985.9696563 [trích]:
 *   mái thép sơn trắng để nhiệt trong nhà thoát nhanh hơn mái có lớp cách nhiệt.
 * - vninfographic, https://www.youtube.com/watch?v=jCmPMQa_FUI [xem]:
 *   bài Truyền năng lượng nhiệt lớp 8: dẫn nhiệt, đối lưu, bức xạ nhiệt, ví dụ gần gũi.
 * - HouseDecoded, https://www.youtube.com/watch?v=L4e5tX6dviQ [xem]:
 *   mái hấp thụ nắng nên nóng hơn không khí; nhiệt dẫn qua mái, mặt dưới phát tia nhiệt xuống; khác nhau giữa thông gió và cách nhiệt.
 * - Kiến thức chung: mái tôn nguội nhanh hơn mái lá ban đêm; bụi đen làm mái nóng hơn mái sáng.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', AMBER = '#f59e0b', TIN = '#94a3b8', LEAF = '#a16207', BROWN = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|độ C|m²|J|%|năm|giờ|phút|cm|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m²|J|%|years?|hours?|mins?|cm|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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

  /* Cross-section house: thin wavy grey tin roof OR thick layered brown leaf roof, simple sitting person (no face) */
  function house(x, y, opts) {
    opts = opts || {};
    var w = opts.w || 136, h = opts.h || 74, mid = x + Math.round(w / 2);
    var s = rect(x + 12, y + 46, w - 24, h, opts.night ? '#e2e8f0' : '#f8fafc', LINE, 1.8, 2);
    if (!opts.noPerson) {
      s += dot(mid, y + 46 + h - 28, 7, SLATE) + rect(mid - 8, y + 46 + h - 20, 16, 18, SLATE, null, 0, 4);
    }
    if (opts.leaf) {
      s += '<polygon points="' + (x - 4) + ',' + (y + 50) + ' ' + mid + ',' + (y + 8) + ' ' + (x + w + 4) + ',' + (y + 50) + ' ' + (x + w - 4) + ',' + (y + 60) + ' ' + mid + ',' + (y + 24) + ' ' + (x + 4) + ',' + (y + 60) + '" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.8"/>';
      s += path('M' + (x + 22) + ',' + (y + 42) + ' L' + mid + ',' + (y + 16) + ' L' + (x + w - 22) + ',' + (y + 42), '#fef3c7', 1.4);
    } else {
      var roofCol = opts.dark ? '#334155' : TIN;
      s += path('M' + (x + 2) + ',' + (y + 48) + ' L' + mid + ',' + (y + 18) + ' L' + (x + w - 2) + ',' + (y + 48), roofCol, 4.2);
    }
    if (opts.rays) {
      s += path('M' + (mid - 16) + ',' + (y + 50) + ' Q' + (mid - 22) + ',' + (y + 60) + ' ' + (mid - 16) + ',' + (y + 70), RED, 2.2);
      s += path('M' + (mid + 16) + ',' + (y + 50) + ' Q' + (mid + 10) + ',' + (y + 60) + ' ' + (mid + 16) + ',' + (y + 70), RED, 2.2);
    }
    return s;
  }

  function sunAt(cx, cy, raysTo) {
    var s = dot(cx, cy, 12, AMBER);
    (raysTo || []).forEach(function (pt) {
      s += path('M' + cx + ',' + (cy + 14) + ' L' + pt[0] + ',' + pt[1], AMBER, 2.2);
    });
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    sunAt(200, 22, [[102, 54], [298, 54]]) +
    house(34, 34, { rays: true }) +
    house(230, 34, { leaf: true }) +
    lab(102, 182, 'mái tôn: nóng', 'tin: hot', RED, 22) +
    lab(298, 182, 'mái lá: dịu', 'leaf: cooler', GREEN, 22) +
    same(200, 226, '?', RED, 26),
    244
  );

  var figTin = card(
    sunAt(200, 22, [[200, 56]]) +
    house(132, 34, { rays: true }) +
    lab(200, 186, 'tôn mỏng, dẫn nhiệt tốt', 'thin tin, conducts fast', RED, 22),
    228
  );

  var figLeaf = card(
    sunAt(200, 22, [[200, 54]]) +
    house(132, 34, { leaf: true }) +
    lab(200, 186, 'lá dày + khe khí cách nhiệt', 'thick leaf + air pockets', GREEN, 22),
    228
  );

  var figRadiate = card(
    house(132, 26, { rays: true }) +
    rect(152, 76, 8, 20, RED, INK, 1) +
    rect(152, 120, 8, 20, BLUE, INK, 1) +
    lab(200, 182, 'tia nhiệt xuống · khí lên', 'rays down · air up', RED, 22),
    224
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật ở mái nhà', 'Real roof measurements', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 84, 'mặt dưới: 50 và 30 °C', 'underside: 50 vs 30 °C', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', BROWN, 1.8, 10) +
    lab(200, 154, 'mặt mái: 57 và 38 °C', 'surface: 57 vs 38 °C', BROWN, 22),
    208
  );

  var figSummary = card(
    sunAt(200, 20, [[104, 48], [296, 48]]) +
    house(36, 30, { rays: true }) +
    house(228, 30, { leaf: true }) +
    path('M200,156 V254', '#cbd5e1', 2) +
    lab(100, 180, 'tôn dẫn nhanh', 'tin conducts', RED, 22) +
    lab(300, 180, 'lá cách nhiệt', 'leaf insulates', GREEN, 22) +
    lab(100, 232, 'tia nhiệt', 'heat rays', BLUE, 22) +
    lab(300, 232, 'khí nóng lên', 'hot air up', BROWN, 22),
    268
  );

  var figC1 = card(
    sunAt(336, 26, [[242, 56]]) +
    house(140, 34, { w: 120 }) +
    lab(72, 108, 'khí 34 °C', 'air 34 °C', BLUE, 22) +
    lab(328, 108, 'tôn 58 °C', 'tin 58 °C', RED, 22) +
    lab(200, 188, 'sao tôn nóng hơn không khí?', 'why hotter than air?', RED, 22),
    230
  );

  var figC2 = card(
    house(140, 24, { w: 120, rays: true }) +
    lab(64, 102, '34 °C', '34 °C', BLUE, 22) +
    lab(336, 102, 'rát đầu', 'hot head', RED, 22) +
    lab(200, 182, 'chưa thay mái: làm gì?', 'no new roof: do what?', RED, 22),
    224
  );

  var figP1 = card(
    rect(16, 18, 368, 166, '#f8fafc', LINE, 1.6, 10) +
    lab(200, 52, 'A. than hồng → bàn tay', 'A. coals → hand', RED, 22) +
    lab(200, 102, 'B. xuyên qua đáy nồi', 'B. through the pot base', BROWN, 22) +
    lab(200, 152, 'C. nước đáy → nước mặt', 'C. bottom → top water', BLUE, 22) +
    lab(200, 218, 'mỗi đoạn truyền kiểu gì?', 'how does each travel?', RED, 22),
    256
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Tôn mỏng quá nên nắng', 'Tin is so thin that sun', INK, 22) +
    lab(200, 108, 'chui lọt qua rọi vào đầu?', 'passes straight through?', INK, 22) +
    lab(200, 190, 'Lộc nhầm ở đâu?', 'Where is Loc wrong?', RED, 22),
    232
  );

  var figP3 = card(
    rect(14, 14, 372, 144, '#1e293b', LINE, 1.6, 8) +
    dot(200, 32, 10, '#fef08a') +
    house(34, 36, { night: true }) +
    house(230, 36, { leaf: true, night: true }) +
    lab(200, 192, 'đêm: mái nào nguội nhanh?', 'night: cools faster?', RED, 22),
    234
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '40 m² · 800 J · phản 30%', '40 m² · 800 J · 30% refl', BLUE, 22) +
    lab(200, 108, '25% phần hấp thụ xuống nhà', '25% absorbed goes inside', BROWN, 22) +
    lab(200, 192, 'mỗi giây nhận bao nhiêu J?', 'how many J per second?', RED, 22),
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
      ['A', '50', '20'],
      ['B', '31', '4'],
      ['C', '36', '15'],
      ['D', '44', '8']
    ];
    var s = lab(56, 28, 'Kiểu', 'Type', SLATE, 22) +
      lab(176, 28, 'Dưới (°C)', 'Under (°C)', SLATE, 22) +
      lab(322, 28, 'Bền (năm)', 'Life (yr)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-temp="' + r[1] + '" data-yr="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(176, y0 + 36, r[1], INK, 22) +
        same(322, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 40 °C và ≥ 10 năm: ?', '≤ 40 °C & ≥ 10 yr: ?', RED, 22), 366);
  })();

  var figA1 = card(
    sunAt(200, 20, [[102, 50], [298, 50]]) +
    house(34, 32, { dark: true }) +
    house(230, 32, {}) +
    lab(104, 176, 'bụi (+8 °C)', 'soot (+8 °C)', INK, 22) +
    lab(298, 176, 'tôn còn sáng', 'bright tin', BLUE, 22) +
    lab(200, 230, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    266
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(34, 34, 136, 14, LEAF, BROWN, 1.4, 2) +
    rect(230, 34, 136, 28, LEAF, BROWN, 1.4, 2) +
    lab(102, 162, 'hộp A', 'box A', INK, 22) +
    lab(298, 162, 'hộp B', 'box B', INK, 22) +
    lab(200, 220, 'thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Mái lá nhà bà là máy lạnh', 'Grandma’s leaf roof is an AC,', INK, 22) +
    lab(200, 106, 'đó con — có đúng không?', 'right—is that true?', INK, 22) +
    lab(200, 188, 'Con giải thích em sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altTin = q('Nhà mái tôn mỏng màu xám dưới nắng trưa, tia nhiệt đỏ đi từ mặt dưới mái xuống người ngồi.', 'House with a thin grey tin roof under noon sun, red heat rays going from underside to a seated person.');
  var altLeaf = q('Nhà mái lá dày nhiều lớp màu nâu dưới nắng trưa, bên trong dịu mát hơn.', 'House with a thick layered brown leaf roof under noon sun, calmer inside.');
  var altRad = q('Mặt dưới mái phát tia nhiệt đi xuống, hai nhiệt kế cho thấy sát mái nóng hơn sát sàn.', 'Roof underside radiating heat downward, two thermometers showing warmer air near roof than floor.');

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
    id: 'p8-tin-roof',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng sự truyền nhiệt: cùng một trời nắng, sao nhà mái tôn hầm hập còn nhà mái lá dịu hơn?',
      'Extension on heat transfer: under the same sun, why is a tin-roofed house scorching while a leaf-roofed one feels cooler?'
    ),
    terms: [
      q('năng lượng nhiệt', 'thermal energy'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('hấp thụ', 'absorption'),
      q('phản xạ', 'reflection'),
      q('vật cách nhiệt', 'thermal insulator')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-31', title: q('Ba cách truyền nhiệt: dẫn nhiệt, đối lưu, bức xạ', 'Three ways heat travels: conduction, convection, radiation (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=jCmPMQa_FUI' },
      { kind: 'video', lang: 'en', source: 'HouseDecoded', verified: '2026-12-31', title: q('Vì sao dưới mái nóng hơn cả ngoài trời? (tiếng Anh)', 'Why your attic gets hotter than the air outside'), url: 'https://www.youtube.com/watch?v=L4e5tX6dviQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trưa tháng Tư ở miền Tây, con chạy từ nhà mình mái tôn sang nhà bà ngoại mái lá dừa nước. Hai nhà sát vách, cùng một ông mặt trời. Bên nhà mình đầu nóng hầm hập, sang nhà bà ngoại lại dịu hẳn.',
          'On an April noon in the Mekong Delta, you dash from your tin-roofed house to your grandmother’s nipa-palm house next door under the same sun. Your house feels scorching overhead, while hers feels noticeably gentler.'
        ),
        prompt: q(
          'Cùng một trời nắng mà cảm giác dưới hai mái khác hẳn nhau. Vì sao?',
          'Under the very same sun, why does sitting under the two roofs feel so different?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai căn nhà sát nhau dưới cùng mặt trời: trái mái tôn mỏng có tia nhiệt xuống đầu, phải mái lá dày dịu hơn, kèm dấu hỏi.', 'Two adjacent houses under the same sun: left thin tin roof radiating heat down, right thick leaf roof cooler, with a question mark.')
        },
        options: [
          { text: q('Mái lá tự sinh ra luồng hơi lạnh thổi xuống đầu người ngồi bên dưới', 'The leaf roof produces a stream of cold air blowing down onto people below') },
          { text: q('Tôn dẫn nhiệt nhanh làm mặt dưới rất nóng; lá dày và không khí cản nhiệt xuống', 'Tin conducts heat fast so its underside gets very hot; thick leaves and air block heat') },
          { text: q('Mái lá nhận ít nắng hơn vì lá sần sùi màu nâu, còn tôn bóng nên hút nắng vào', 'The leaf roof gets less sun as it is rough and brown, while shiny tin pulls the sun in') }
        ],
        answer: 1,
        reveal: q(
          'Tôn là kim loại mỏng dẫn nhiệt rất tốt nên mặt dưới nóng lên nhanh và phát tia nhiệt xuống đầu. Mái lá dày nhiều lớp có nhiều khe không khí nên cản nhiệt đi xuống, giúp mặt dưới mái dịu hơn nhiều.',
          'Tin is thin metal that conducts heat quickly, so its underside gets very hot and radiates heat down. A thick leaf roof traps air between layers, slowing heat transfer so its underside stays much cooler.'
        )
      },

      explore: {
        intro: q(
          'Mái mẫu giả sử là mái tôn xám một lớp lúc trưa nắng; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline is a single grey tin roof at sunny noon; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'p8-tin-roof/lab',
        tasks: [
          { id: 'p8mt-t1', auto: true, text: q('Mở Mặt dưới mái nóng hơn hay mát hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the roof underside hotter or cooler? Get 4 cases right on the first guess.') },
          { id: 'p8mt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8mt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn cổng sân hay đổi bàn tre không đổi độ nóng mặt dưới mái, còn phủ lá dày hay bóng cây lại đổi?', 'Answer for yourself, then tick: why do painting a gate or swapping a table change nothing under the roof while adding leaves or shade does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt từ nắng đi qua hai kiểu mái thế nào?', 'How does solar heat cross the two roofs?'),
            items: [
              { svg: figTin, alt: altTin,
                text: q('Nắng gửi **năng lượng nhiệt** bằng **bức xạ nhiệt**; mái **phản xạ** bớt, **hấp thụ** phần còn lại.', 'Sun sends **thermal energy** by **thermal radiation**; roofs **reflect** part and **absorb** the rest.') },
              { svg: figTin, alt: altTin,
                text: q('Tôn mỏng **dẫn nhiệt** tốt nên mặt trên nóng bao nhiêu thì mặt dưới nóng gần bấy nhiêu.', 'Thin metal tin **conducts** heat fast, so its underside quickly gets nearly as hot as its top.') },
              { svg: figLeaf, alt: altLeaf,
                text: q('Mái lá dày có khe khí đứng yên làm **vật cách nhiệt**, nên mặt dưới nóng lên ít.', 'A thick layered leaf roof traps still air as a **thermal insulator**, keeping the underside cooler.') },
              { svg: figRadiate, alt: altRad,
                text: q('Mặt dưới mái nóng phát tia nhiệt xuống người; khí nóng nhẹ hơn theo **đối lưu** tụ sát mái.', 'A hot underside radiates heat down; lighter hot air stays trapped near the roof by **convection**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tôn mỏng nên ít nóng hơn mái lá dày? Ngược lại: tôn mỏng và là kim loại nên dẫn nhiệt từ mặt trên xuống mặt dưới rất nhanh.', 'Does thin tin stay cooler than thick thatch? The opposite: thin metal conducts heat from top to underside very rapidly.') },
          {
            type: 'check',
            question: mc('p8mt-c1', 'explain',
              q('Giả sử không khí ngoài trời 34 °C mà mặt trên mái tôn đo được 58 °C. Vì sao mái tôn lại nóng hơn cả không khí quanh nó?',
                'Suppose outdoor air is 34 °C while the top of a tin roof measures 58 °C. Why is the tin roof hotter than the air around it?'),
              [
                [q('Không khí ngoài trời 34 °C truyền ngược nhiệt sang tôn làm tôn tự tăng vọt lên 58 °C', 'Outdoor air at 34 °C transfers heat into the tin, pushing the roof all the way up to 58 °C'),
                  q('Nhiệt chỉ tự truyền từ vật nóng hơn sang vật lạnh hơn — khí 34 °C có làm tôn lên 58 °C được không?', 'Heat flows naturally from hotter to cooler — can 34 °C air push tin up to 58 °C?')],
                [q('Mái tôn hấp thụ trực tiếp năng lượng bức xạ nhiệt từ nắng nên nóng hơn không khí', 'The tin roof directly absorbs radiant thermal energy from sunlight, heating far past air'),
                  q('Ánh nắng truyền trực tiếp bức xạ nhiệt vào mái tôn, làm nhiệt độ mái tăng cao hơn không khí xung quanh.', 'Direct solar radiation adds thermal energy to the tin, raising its temperature well above the air.'), true],
                [q('Gió thổi mạnh qua các sóng tôn tạo ma sát đủ để đun tấm tôn nóng tới 58 °C', 'Strong wind blowing across tin ridges creates enough friction to heat the roof to 58 °C'),
                  q('Gió trưa thổi qua mái thường làm mái bớt nóng đi hay làm mái nóng vọt lên 58 °C?', 'Does a breeze over a hot roof carry heat away or heat it up to 58 °C?')],
                [q('Nhiệt kế đo sai rồi, vì không vật nào để ngoài trời lại nóng hơn không khí quanh nó được', 'The thermometer is wrong, since nothing outdoors can be hotter than the air around it'),
                  q('Trưa nắng, mặt đường nhựa và yên xe có nóng hơn không khí không? Chúng để ngoài trời đấy.', 'At noon, are asphalt and a bike seat hotter than the air? They are outdoors too.')]
              ],
              q('Mái tôn hấp thụ trực tiếp năng lượng bức xạ nhiệt từ ánh nắng mặt trời nên nóng lên tới 58 °C, cao hơn hẳn không khí 34 °C xung quanh (không khí trong suốt hấp thụ rất ít nắng trực tiếp).',
                'The tin roof directly absorbs radiant energy from sunlight and heats to 58 °C, far hotter than the surrounding 34 °C air, which absorbs very little direct sunlight.'),
              { svg: figC1, alt: q('Nhà mái tôn dưới nắng, không khí ngoài trời 34 độ C, mặt trên tôn 58 độ C, hỏi vì sao tôn nóng hơn không khí.', 'Tin-roofed house in sun, outdoor air 34 C, tin top 58 C, asking why tin is hotter than air.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ngoài tự nhiên', 'Real roof measurements'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: Cộng hoà Dominica mặt dưới tôn 50 độ C, lá cọ 30 độ C; Indonesia mặt tôn không sơn 57 độ C, lá dừa 38 độ C.', 'Two real-data boxes: Dominican Republic tin underside 50 C vs palm 30 C; Indonesia bare tin 57 C vs leaf 38 C.'),
                text: q('Cộng hoà Dominica: mặt dưới tôn 50 °C, lá cọ 30 °C. Indonesia: mặt mái tôn 57 °C, lá dừa 38 °C.', 'Dominican Republic: underside of tin 50 °C, palm 30 °C. Indonesia: roof surface of tin 57 °C, leaf 38 °C.') },
              { svg: figRadiate, alt: altRad,
                text: q('Khí trong phòng hai bên gần bằng nhau; khác nhất là mặt dưới mái và tia nhiệt.', 'Indoor air stayed close in both; the biggest difference is roof underside heat and heat rays.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Mái chỉ nóng bằng không khí ngoài trời? Không: mặt mái nhận trực tiếp bức xạ nắng nên có thể cao hơn không khí hàng chục độ.', 'Does a roof only reach outdoor air temperature? No: direct solar radiation can heat a roof tens of degrees above air.') },
          {
            type: 'check',
            question: mc('p8mt-c2', 'real-world',
              q('Giả sử trưa nay lớp học mái tôn có nhiệt kế giữa phòng chỉ 34 °C mà ai cũng thấy đầu nóng rát, chưa có tiền thay mái. Việc nào giúp nhiều nhất?',
                'Suppose a tin-roofed classroom reads 34 °C mid-room at noon yet everyone feels scorching heat overhead, with no budget to replace the roof. What helps most?'),
              [
                [q('Nhờ người lớn căng tấm che sáng màu dưới mái, chừa khe cho gió lùa qua', 'Have adults stretch a pale sheet below the roof, leaving an air gap for breeze to flow'),
                  q('Tấm che sáng màu chặn tia nhiệt từ mái xuống đầu, còn khe gió giúp thổi bớt khí nóng sát mái.', 'A pale sheet blocks radiant heat from the roof, while the ventilated gap carries hot air away.'), true],
                [q('Đóng kín hết mọi cửa sổ và cửa ra vào lớp học để nắng không lọt vào phòng', 'Shut every window and door tightly so sunlight cannot enter the classroom at all'),
                  q('Đóng kín cửa làm phòng bí khí nóng mà tia nhiệt từ mặt dưới mái tôn vẫn chiếu thẳng xuống đầu.', 'Shutting windows traps hot stale air while heat rays from the tin still radiate onto heads.')],
                [q('Kê toàn bộ bàn ghế cao thêm gần sát mái tôn để tránh hơi nóng bốc từ nền gạch', 'Raise all desks closer to the tin roof to escape warmth rising from the tiled floor'),
                  q('Lớp không khí sát mái nóng hơn hay mát hơn lớp không khí gần sàn nhà?', 'Is the air up near a hot tin roof cooler or hotter than air near the floor?')],
                [q('Sơn lại cánh cửa ra vào lớp học sang màu xanh da trời cho cả lớp nhìn mát mắt', 'Repaint the classroom door sky-blue so the room looks cooler to the students inside'),
                  q('Sơn màu cánh cửa có chặn được tia bức xạ nhiệt từ mặt dưới mái tôn nóng xuống đầu không?', 'Does painting the door block thermal radiation coming down from the hot tin roof?')]
              ],
              q('Người lớn căng thêm tấm che sáng màu dưới mái (có khe hở thông gió) vừa chặn tia nhiệt chiếu thẳng xuống đầu học sinh, vừa giúp gió mang bớt không khí nóng tích dưới mái ra ngoài.',
                'Stretching a light-coloured ceiling sheet below the tin with a ventilated gap blocks downward heat rays and lets breezes carry trapped hot air away.'),
              { svg: figC2, alt: q('Lớp học mái tôn có nhiệt kế giữa phòng 34 độ C nhưng tia nhiệt rọi xuống làm rát đầu, hỏi chưa thay mái thì làm gì.', 'Tin-roofed classroom with 34 C room air yet heat rays scorching heads, asking what to do without replacing the roof.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo lên mái, không chạm tôn đang phơi nắng vì dễ bỏng; mái lá dễ cháy, không đốt lửa gần; việc trên cao để thợ làm.', 'Never climb roofs or touch sun-baked tin (burn risk); leaf roofs catch fire easily—keep flames away; leave roof work to pros.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: tôn dẫn nhanh, lá cách nhiệt, mặt dưới phát tia nhiệt, không khí nóng ở trên.', 'Summary of four points: tin conducts fast, leaves insulate, underside radiates heat, hot air stays up.') },
        keyPoints: [
          { svg: figTin, alt: altTin, text: q('Tôn mỏng dẫn nhiệt nhanh nên mặt dưới rất nóng.', 'Thin tin conducts heat fast so its underside gets scorching.') },
          { svg: figLeaf, alt: altLeaf, text: q('Mái lá dày có khe khí nên cách nhiệt tốt.', 'Thick leaf roofs trap air pockets and insulate well.') },
          { svg: figRadiate, alt: altRad, text: q('Mặt dưới nóng phát tia nhiệt; khí nóng ở sát mái.', 'Hot undersides radiate heat down; hot air stays near roofs.') },
          { svg: figRealNum, alt: q('Số đo thật: mặt dưới tôn nóng hơn mái lá khoảng 20 độ C.', 'Real data: tin undersides run roughly 20 C hotter than leaf roofs.'), text: q('Khác lớn nhất ở mặt dưới mái và tia nhiệt.', 'The biggest difference is roof underside temperature and heat rays.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối bài Sự truyền nhiệt: nắng tới mái bằng bức xạ, qua tôn bằng dẫn nhiệt, khí nóng tụ bằng đối lưu.', 'Links to Heat transfer: sunlight arrives by radiation, crosses tin by conduction, hot air pools by convection.') },
          { lesson: 'p8-thermal-energy', note: q('Nối bài Năng lượng nhiệt: mái hấp thụ năng lượng từ nắng làm nhiệt độ tăng mạnh.', 'Links to Thermal energy: roofs absorb solar energy, raising their temperature sharply.') }
        ]
      },

      practice: {
        questions: [
          mc('p8mt-p1', 'connect',
            q('Nối Sự truyền nhiệt: bếp than nấu canh. A: than hồng tới bàn tay để bên hông; B: xuyên qua đáy nồi; C: nước đáy lên nước mặt. Mỗi đoạn theo cách nào?', 'Link to Heat transfer: soup on charcoal. A: coals to a hand held beside; B: through the pot base; C: bottom water to top water. How does heat travel in each?'),
            [
              [q('Đoạn A đối lưu, đoạn B bức xạ nhiệt qua đáy nồi, đoạn C dẫn nhiệt trong nước', 'Leg A convection, leg B thermal radiation through the base, leg C conduction in the water'),
                q('Khí nóng từ than bay lên hay tạt ngang sang tay? Đáy nồi kim loại đặc thì tia nhiệt có đi xuyên không?', 'Does hot air from the coals rise or drift sideways to the hand? Can heat rays pass through solid metal?')],
              [q('Đoạn A dẫn nhiệt qua không khí, đoạn B đối lưu, đoạn C bức xạ nhiệt trong nước', 'Leg A conduction through air, leg B convection, leg C thermal radiation in the water'),
                q('Không khí dẫn nhiệt tốt hay kém? Kim loại rắn có chảy thành dòng để đối lưu được không?', 'Does air conduct well or poorly? Can solid metal flow in currents to give convection?')],
              [q('Đoạn A bức xạ nhiệt, đoạn B dẫn nhiệt qua đáy nồi, đoạn C đối lưu trong nước', 'Leg A thermal radiation, leg B conduction through the base, leg C convection in the water'),
                q('Than hồng phát tia nhiệt sang ngang; kim loại đặc dẫn nhiệt; nước nóng nhẹ hơn nên nổi lên thành dòng.', 'Glowing coals send heat rays sideways; solid metal conducts; hot water is lighter, so it rises in currents.'), true],
              [q('Cả ba đoạn đều là dẫn nhiệt, vì nhiệt luôn đi từ chỗ nóng sang chỗ lạnh hơn', 'All three are conduction, because heat always moves from a hotter place to a cooler one'),
                q('Đúng là nhiệt đi từ nóng sang lạnh, nhưng đi bằng mấy cách? Nước nóng ở đáy nồi nằm yên hay nổi lên?', 'Heat does go from hot to cold, but in how many ways? Does hot water at the bottom stay put or rise?')]
            ],
            q('Tay để bên hông bếp nhận tia nhiệt từ than: bức xạ nhiệt. Đáy nồi kim loại đặc: dẫn nhiệt. Nước đáy nóng lên, nhẹ hơn, nổi lên và nước lạnh chìm xuống: đối lưu.', 'A hand beside the stove receives heat rays from the coals: radiation. The solid metal base: conduction. Hot water rises and cool water sinks: convection.'),
            { svg: figP1, alt: q('Khung liệt kê ba đoạn: A từ than hồng tới bàn tay, B qua đáy nồi, C từ nước đáy lên nước mặt, kèm dấu hỏi.', 'Frame listing three legs: A coals to hand, B through the pot base, C bottom water to top water, with a question mark.') }),
          mc('p8mt-p2', 'find-error',
            q('Giả sử bạn Lộc nói: "Tôn mỏng quá nên ánh nắng chui lọt qua tấm tôn rọi thẳng vào đầu mình". Lộc nhầm ở đâu?',
              'Suppose Loc says: "Tin is so thin that sunlight passes straight through the metal onto my head." Where is Loc wrong?'),
            [
              [q('Nắng chỉ lọt qua các lỗ đinh và khe nối giữa hai tấm tôn, vì vậy đầu mới nóng rát', 'Sun only slips through nail holes and seams between sheets, and that is what burns'),
                q('Ngồi chỗ không có lỗ đinh nào phía trên thì đầu có hết nóng không?', 'If you sit where there is no nail hole above, does your head stop feeling hot?')],
              [q('Nắng không chui qua tôn vì tôn không hề hấp thụ chút năng lượng nào từ mặt trời', 'Sunlight never enters because tin absorbs zero energy from the sun at all'),
                q('Nếu tôn không hấp thụ nắng thì sao mặt trên mái tôn lại nóng tới hơn 50 °C?', 'If tin absorbed no solar energy, how could its top reach over 50 °C?')],
              [q('Ánh nắng chui lọt qua được mái lá còn mái tôn thì chặn kín mọi loại nhiệt', 'Sunlight passes straight through leaf roofs while tin blocks all kinds of heat'),
                q('Nếu mái tôn chặn kín mọi nhiệt thì sao ngồi dưới mái tôn lại thấy đầu nóng hầm hập?', 'If tin blocked all heat, why does sitting under a tin roof feel scorching overhead?')],
              [q('Tôn đục chắn nắng; tôn hấp thụ nắng, dẫn xuống dưới rồi phát tia nhiệt', 'Light cannot pierce opaque tin; tin absorbs sun, conducts heat down, and radiates heat'),
                q('Tôn chắn ánh sáng thật, nhưng lại hấp thụ năng lượng, dẫn nhiệt xuống mặt dưới rồi phát bức xạ nhiệt xuống đầu.', 'Opaque tin blocks light, yet absorbs solar energy, conducts heat down, and radiates heat onto heads.'), true]
            ],
            q('Tôn là kim loại đục nên ánh nắng không chui lọt qua được. Cảm giác rát đầu là do tôn hấp thụ năng lượng nắng, dẫn nhiệt xuống mặt dưới rồi mặt dưới phát tia nhiệt xuống người.',
              'Opaque metal tin blocks sunlight completely. The scorching feeling comes from tin absorbing sunlight, conducting heat to its underside, and radiating thermal energy downward.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Lộc nói tôn mỏng quá nên nắng chui lọt qua rọi vào đầu, hỏi Lộc nhầm ở đâu.', 'Frame quoting Loc saying sunlight passes straight through thin tin, asking where Loc is wrong.') }),
          mc('p8mt-p3', 'what-if',
            q('Giả sử trời quang mây, từ 6 giờ chiều tới nửa đêm khi đã tắt nắng, mái tôn hay mái lá nguội nhanh hơn và vì sao?',
              'Suppose skies are clear from 6 pm to midnight after sunset. Does the tin roof or the leaf roof cool faster, and why?'),
            [
              [q('Mái lá nguội nhanh hơn, vì ban ngày nó vốn mát hơn nên mau bằng trời đêm', 'The leaf roof cools faster, as it was cooler by day and soon matches the night air'),
                q('Mát hơn lúc đầu chưa chắc nguội nhanh. Lớp dày cách nhiệt thì nhiệt bên trong thoát ra dễ hay khó?', 'Starting cooler does not mean cooling faster. Does heat leave a thick insulating layer easily?')],
              [q('Mái tôn nguội nhanh hơn vì tấm tôn mỏng, chứa ít năng lượng nhiệt và dẫn nhiệt tốt', 'The tin roof cools faster since thin tin stores little thermal energy and conducts fast'),
                q('Tôn mỏng chứa ít năng lượng nhiệt và dẫn nhiệt nhanh nên khi tắt nắng nó toả nhiệt ra ngoài rất lẹ.', 'Thin tin holds little thermal energy and conducts fast, shedding heat quickly once the sun sets.'), true],
              [q('Hai mái nguội nhanh hệt như nhau vì cùng nằm dưới một bầu trời đêm không có nắng', 'Both roofs cool at the exact same speed because both sit under the same night sky'),
                q('Một mái là kim loại mỏng dẫn nhiệt tốt, một mái là lớp lá dày cách nhiệt — tốc độ thoát nhiệt có bằng nhau không?', 'One is thin fast-conducting metal, the other is thick insulating thatch — do they shed heat equally fast?')],
              [q('Mái tôn nóng suốt tới sáng vì kim loại giữ nhiệt lâu hơn hẳn lớp lá khô dày', 'The tin roof stays scorching until dawn because metal holds heat far longer than thick thatch'),
                q('Tấm tôn mỏng nhẹ dẫn nhiệt tốt thì thoát nhiệt nhanh hay giữ nhiệt lâu hơn lớp lá dày?', 'Does a thin fast-conducting metal sheet lose heat faster or slower than thick dry leaves?')]
            ],
            q('Khi tắt nắng, mái tôn nguội nhanh hơn vì tấm tôn mỏng, chứa ít năng lượng nhiệt và dẫn nhiệt tốt nên toả nhiệt ra không khí đêm rất nhanh; mái lá dày cách nhiệt nên nguội chậm hơn.',
              'After sunset, the tin roof cools faster because thin tin stores little thermal energy and conducts heat rapidly to the night air, whereas thick insulating leaves cool more slowly.'),
            { svg: figP3, alt: q('Cảnh trời đêm quang mây có trăng, hai nhà mái tôn và mái lá đứng cạnh nhau, hỏi từ 18 giờ đến 24 giờ mái nào nguội nhanh hơn.', 'Clear night sky with moon over tin and leaf houses, asking which cools faster from 6 pm to midnight.') }),
          {
            id: 'p8mt-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử mái rộng 40 m²; mỗi giây mỗi m² nhận 800 J từ nắng; mái phản xạ 30%, hấp thụ phần còn lại; 25% phần hấp thụ đi xuống trong nhà. Mỗi giây nhà nhận bao nhiêu jun?',
              'Suppose a 40 m² roof receives 800 J per m² each second from sunlight; it reflects 30% and absorbs the rest; 25% of absorbed energy goes indoors. How many joules enter each second?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 40 mét vuông, 800 J mỗi mét vuông mỗi giây, phản xạ 30 phần trăm, 25 phần trăm phần hấp thụ đi xuống nhà, hỏi mỗi giây nhà nhận bao nhiêu J.', 'Box showing 40 m2, 800 J per m2 per second, 30 percent reflected, 25 percent of absorbed going indoors, asking J per second.') },
            answer: 5600, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 8000, feedback: q('Con đã trừ đi 30% phần mái phản xạ lại ra ngoài trước khi tính 25% chưa?', 'Have you subtracted the 30% reflected away before taking 25%?') },
              { value: 22400, feedback: q('Đó là toàn bộ phần năng lượng mái hấp thụ; đề chỉ hỏi 25% đi xuống trong nhà thôi nhé?', 'That is all energy absorbed by the roof; does the prompt ask for the 25% going indoors?') },
              { value: 16800, feedback: q('Con đang lấy 75% phần không đi vào nhà rồi; đề hỏi 25% đi xuống trong nhà cơ mà?', 'You took the 75% that does not enter the house; does the prompt ask for the 25% going indoors?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tổng năng lượng nắng tới cả mái, phần 70% mái hấp thụ, rồi 25% đi xuống nhà nhé?', 'Recheck three steps: total sunlight on the whole roof, the 70% absorbed, then the 25% going indoors?'),
            hint: q('Tính 40 · 800 trước, rồi lấy 70% phần hấp thụ, cuối cùng lấy 25% phần đi xuống trong nhà nhé?', 'Find 40 · 800 first, then take 70% absorbed, and finally take 25% going indoors?'),
            explain: q('Tổng nắng tới mái mỗi giây là 40 · 800 = 32 000 J. Mái phản xạ 30% nên hấp thụ 70%: 32 000 · 70% = 22 400 J. Đi xuống nhà 25%: 22 400 · 25% = 5 600 J.',
              'Total sunlight per second is 40 · 800 = 32 000 J. Reflecting 30% leaves 70% absorbed: 32 000 · 70% = 22 400 J. Going indoors (25%): 22 400 · 25% = 5 600 J.')
          },
          {
            id: 'p8mt-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng truyền nhiệt từ nắng trưa làm ấm bàn ghế dưới nhà mái tôn.',
              'Put the 5 heat-transfer stages in order from noon sunlight to warming furniture under a tin roof.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nắng chiếu tới mặt trên tấm tôn', 'Sunlight reaches the top of the tin sheet') },
              { text: q('Tấm tôn hấp thụ, mặt trên nóng lên', 'The tin absorbs energy and its top heats up') },
              { text: q('Nhiệt truyền tới mặt dưới tấm tôn', 'Heat conducts down to the tin underside') },
              { text: q('Mặt dưới mái phát tia nhiệt xuống', 'The hot underside radiates heat downward') },
              { text: q('Bàn ghế trong nhà ấm lên', 'Furniture inside the house warms up') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nắng chiếu tới mặt trên tấm tôn; tôn hấp thụ làm mặt trên nóng lên; nhiệt dẫn tới mặt dưới; mặt dưới phát tia nhiệt xuống; cuối cùng bàn ghế trong nhà ấm lên.',
              'Sunlight reaches the top; tin absorbs energy and heats up; heat conducts to the underside; the underside radiates heat down; furniture inside warms up.')
          },
          mc('p8mt-p6', 'real-world',
            q('Bảng bốn kiểu mái giả sử: gia đình cần mặt dưới mái lúc trưa không quá 40 °C và dùng được ít nhất 10 năm. Chọn kiểu nào?',
              'Table of four supposed roof types: a family needs the noon underside at most 40 °C and a lifespan of at least 10 years. Which type fits?'),
            [
              [q('Kiểu A, vì dùng được tới 20 năm là bền lâu nhất trong cả bốn kiểu ở bảng', 'Type A, lasting 20 years, the longest lifespan of all four types shown'),
                q('Kiểu A bền 20 năm thật, nhưng mặt dưới mái 50 °C có đạt mức không quá 40 °C không?', 'Type A lasts 20 years, yet does a 50 °C underside meet the at-most-40 °C limit?')],
              [q('Kiểu B, vì mặt dưới mái chỉ 31 °C là mát nhất trong bốn kiểu của bảng', 'Type B, with a 31 °C underside, the coolest of all four types shown'),
                q('Kiểu B rất mát thật, nhưng chỉ dùng được 4 năm có đạt mức ít nhất 10 năm không?', 'Type B is cool, yet does a 4-year lifespan meet the at-least-10-year requirement?')],
              [q('Kiểu C, vì mặt dưới 36 °C và dùng được 15 năm, đạt cả hai điều kiện', 'Type C, with 36 °C underside and 15-year life, meeting both requirements'),
                q('Kiểu C đạt cả hai mốc: mặt dưới 36 °C (≤ 40 °C) và dùng được 15 năm (≥ 10 năm).', 'Type C satisfies both limits: 36 °C underside (≤ 40 °C) and 15-year life (≥ 10 years).'), true],
              [q('Kiểu D, vì mặt dưới 44 °C và dùng được 8 năm nằm gần mức yêu cầu', 'Type D, with 44 °C underside and 8-year life close to both limits'),
                q('So 44 °C với mốc 40 °C và 8 năm với mốc 10 năm xem kiểu D có đạt điều kiện nào không?', 'Compare 44 °C with 40 °C and 8 years with 10 years — does Type D pass either limit?')]
            ],
            q('Chỉ kiểu C đạt cả hai điều kiện: mặt dưới 36 °C (≤ 40 °C) và dùng được 15 năm (≥ 10 năm). Kiểu A quá nóng (50 °C), kiểu B quá chóng hỏng (4 năm), kiểu D trượt cả hai.',
              'Only Type C meets both requirements: 36 °C underside (≤ 40 °C) and 15-year life (≥ 10 years). A is too hot (50 °C), B wears out too fast (4 years), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu mái giả sử A, B, C, D: A 50 độ C và 20 năm; B 31 độ C và 4 năm; C 36 độ C và 15 năm; D 44 độ C và 8 năm.', 'Table of four supposed roof types: A 50 C and 20 yr; B 31 C and 4 yr; C 36 C and 15 yr; D 44 C and 8 yr.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về mái tôn bám bụi đen, phép thử độ dày lớp lá và lời nói đùa của bà ngoại.',
          'Three supposed cases on a sooty tin roof, a fair test of leaf thickness, and grandmother’s joke.'
        ),
        questions: [
          mc('p8mt-a1', 'real-world',
            q('Giả sử hai nhà lợp cùng tôn, cùng hướng và độ dốc; mặt dưới mái trái luôn nóng hơn nhà phải 8 °C; mái trái mười năm bám bụi đen, mái phải sáng. Nghi gì và kiểm sao?',
              'Suppose two identical tin roofs face the same way; the left underside is always 8 °C hotter; left has ten-year black soot while right is bright. What to suspect and test?'),
            [
              [q('Nghi mặt sẫm hấp thụ nắng nhiều hơn; nhờ thợ rửa nửa mái trái rồi đứng trong nhà đo hai nửa', 'Suspect dark soot absorbs more sun; have pros wash half of left roof and measure both indoors at noon'),
                q('Rửa sạch một nửa trên cùng mái trái rồi đứng trong nhà đo mặt dưới hai nửa lúc trưa giúp kiểm tra trực tiếp và an toàn.', 'Washing half the left roof and measuring both undersides indoors at noon tests the cause directly and safely.'), true],
              [q('Nghi tôn mái trái mòn mỏng đi sau mười năm; nhờ thợ đo bề dày hai mái rồi so với nhau xem sao', 'Suspect the left tin has worn thin in ten years; ask workers to measure both thicknesses and compare'),
                q('Đứng dưới đất nhìn lên đã thấy hai mái khác nhau rõ nhất ở điều gì? Thử nghĩ tới điều ấy trước.', 'From the ground, what is the clearest difference between the two roofs? Think of that first.')],
              [q('Nghi nhà phải nhiều gió hơn; mở hết cửa cả hai nhà trong một buổi trưa rồi đo lại mặt dưới mái', 'Suspect the right house gets more wind; open all doors in both one noon and measure again'),
                q('Gió đổi theo từng ngày, mà mái trái lúc nào cũng nóng hơn. Điều gì luôn khác giữa hai mái?', 'Wind changes daily, yet the left roof is always hotter. What always differs between the roofs?')],
              [q('Nghi nhiệt kế nhà trái bị lệch; đổi hai nhiệt kế cho nhau, đo thêm một lần rồi dừng ở đó', 'Suspect the left thermometer is off; swap the two, measure once more and stop there'),
                q('Đổi nhiệt kế là bước tốt. Nhưng nếu đổi rồi vẫn chênh 8 °C thì còn điều gì khác giữa hai mái?', 'Swapping is a good step. But if the 8 °C gap stays, what else differs between the roofs?')]
            ],
            q('Bề mặt sẫm màu hấp thụ năng lượng bức xạ nhiệt từ nắng nhiều hơn bề mặt sáng. Nhờ thợ rửa sạch một nửa mái trái, trưa nắng đứng trong nhà đo nhiệt độ mặt dưới hai nửa sẽ kiểm chứng được an toàn.',
              'Dark surfaces absorb more solar radiation than bright ones. Having professionals wash half the left roof and measuring both undersides from indoors at noon tests this safely.'),
            { svg: figA1, alt: q('Hai nhà mái tôn giống nhau dưới cùng mặt trời: trái bám bụi đen nóng hơn 8 độ C, phải còn sáng, hỏi nghi gì và kiểm sao.', 'Two identical tin-roofed houses: left sooty and 8 C hotter, right bright, asking what to suspect and test.') }),
          mc('p8mt-a2', 'real-world',
            q('Giả sử nhóm kĩ sư muốn biết lớp lá dày hay mỏng ảnh hưởng độ nóng ra sao. Bày phép thử thế nào cho công bằng?',
              'Suppose engineers want to test how leaf-layer thickness affects underside heat. How should they design a fair test?'),
            [
              [q('Dùng lá dừa khô cho hộp dày, dùng rơm ướt cho hộp mỏng rồi đặt một hộp ngoài nắng, một hộp trong râm', 'Use dry palm leaves for the thick box and wet straw for the thin box, one in sun and one in shade'),
                q('Đổi cả loại vật liệu, độ ẩm lẫn ánh nắng thì sao biết độ nóng khác nhau là do độ dày lớp lá?', 'Changing material, wetness, and sunlight together hides whether leaf thickness caused the difference.')],
              [q('Chỉ làm đúng một hộp phủ lá thật dày, đo một lần vào 8 giờ sáng rồi suy ra cho mọi độ dày khác', 'Build only one thick-leaf box, measure once at 8 am, and estimate all other thicknesses from it'),
                q('Chỉ một độ dày và đo lúc sáng sớm không so sánh được lớp dày với lớp mỏng hay mái tôn trần lúc trưa.', 'One thickness measured at 8 am cannot compare thick versus thin layers or bare tin at noon.')],
              [q('Làm hai hộp khác cỡ bằng gỗ và sắt, lợp hai góc nghiêng khác nhau rồi đo mặt trên vào hai ngày khác nhau', 'Use two differently sized wood and iron boxes at different angles, measuring tops on different days'),
                q('Khác cỡ hộp, vật liệu, góc nghiêng và ngày đo sẽ làm lệch kết quả; hơn nữa cần đo mặt dưới mái.', 'Different box sizes, angles, and days skew results; besides, underside temperature is what matters.')],
              [q('Các hộp gỗ giống nhau, cùng lá, nắng, giờ, góc; chỉ đổi độ dày lá (có hộp tôn trần), đo mặt dưới nhiều ngày', 'Same wood boxes, leaves, sun, time, slope; vary only thickness (with tin), measure over days'),
                q('Giữ mọi yếu tố khác cố định, có hộp tôn trần đối chứng và đo mặt dưới cùng lúc qua nhiều ngày giúp phép thử công bằng.', 'Holding every other factor equal, including a bare-tin control, and measuring undersides over days is fair.'), true]
            ],
            q('Phép thử công bằng cần các hộp gỗ giống nhau, cùng loại lá, cùng nắng, cùng giờ, cùng độ dốc; chỉ đổi độ dày lớp lá (có hộp chỉ lợp tôn để đối chứng); đo mặt dưới mái cùng lúc và lặp nhiều ngày.',
              'A fair test uses identical wood boxes, leaf type, sunlight, time and slope, varies only leaf thickness (with a bare-tin control), and measures undersides simultaneously over multiple days.'),
            { svg: figA2, alt: q('Hai hộp mẫu trung tính hộp A lớp lá mỏng và hộp B lớp lá dày, kèm dấu hỏi cách thử công bằng.', 'Two neutral test boxes A with thin layer and B with thick layer, asking how to run a fair test.') }),
          {
            id: 'p8mt-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Bà ngoại nói đùa: "Mái lá nhà bà là máy lạnh đó con!". Em nhỏ tưởng thật, con giải thích cho em thế nào: mái lá có tự làm ra hơi lạnh không?',
              'Grandmother jokes: "My leaf roof is an air conditioner!" A younger sibling believes her. How do you explain whether a leaf roof makes cold air?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời nói đùa Mái lá nhà bà là máy lạnh đó con, hỏi con giải thích cho em thế nào.', 'Neutral frame quoting Grandma’s joke about the leaf roof being an AC, asking how you explain.') },
            points: [
              q('Mái lá không tự tạo ra hơi lạnh như máy lạnh.', 'A leaf roof does not create cold air like an air conditioner.'),
              q('Lớp lá dày và khe không khí cách nhiệt, cản bớt nhiệt từ nắng đi xuống.', 'Thick leaves and trapped air insulate, blocking solar heat from coming down.'),
              q('Mặt dưới mái dịu hơn nhiều nên đỡ rát đầu; còn mát phòng tuỳ thêm cửa và gió.', 'Its underside stays far cooler so heads feel relief; room coolness also needs breeze.')
            ],
            model: q(
              'Bà nói đùa thôi em: mái lá không tự làm ra hơi lạnh như máy lạnh đâu. Nhờ lớp lá dày và nhiều khe không khí cách nhiệt, mái lá cản bớt nhiệt từ nắng nên mặt dưới dịu hơn mái tôn nhiều, đầu không bị rát; nhà có thêm gió lùa nữa nên thấy mát dễ chịu hẳn.',
              'Grandma is joking: a leaf roof does not make cold air like an AC. Its thick layers and tiny air pockets insulate and block much of the sun’s heat, so the underside stays far cooler than tin; with a breeze through the house, it feels much nicer.'
            ),
            explain: q('Câu trả lời cần nói rõ mái lá không tự sinh hơi lạnh, chỉ cách nhiệt nhờ lớp lá dày và khe không khí giúp mặt dưới mái dịu hơn, còn độ mát trong phòng tuỳ thêm cửa và gió.',
              'A complete reply explains that a leaf roof makes no cold air; thick leaves and air pockets insulate so the underside stays cooler, while indoor comfort also depends on ventilation.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không trèo mái): gấp 2 mái nhà nhỏ, một bằng 1 lớp giấy bạc, một bằng nhiều lớp lá khô hoặc giấy báo vò nhẹ; đặt ngoài nắng 15 phút cùng người lớn, đưa mu bàn tay lại gần mặt dưới (không chạm) xem bên nào ấm hơn; vẽ đường đi của nhiệt và viết 2 câu nhận xét.',
          'At-home task (no climbing roofs): fold 2 mini roofs, one from 1 layer of foil and one from several layers of dry leaves or crumpled newspaper; place in sunlight for 15 minutes with an adult, hold the back of your hand near each underside (do not touch) to feel which is warmer; sketch heat flow and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'p8mt-r1', front: q('Cùng một trời nắng, vì sao mặt dưới mái tôn nóng hơn mặt dưới mái lá rất nhiều?', 'Under the same sun, why is a tin roof underside much hotter than a leaf roof underside?'),
            back: q('Tôn là kim loại mỏng dẫn nhiệt tốt nên mặt trên nóng bao nhiêu mặt dưới nóng gần bấy nhiêu; mái lá dày và có khe không khí cách nhiệt kém dẫn nhiệt.', 'Thin metal tin conducts heat rapidly so both sides get hot; thick leaf roofs trap still air pockets that insulate poorly conducting heat.') },
          { id: 'p8mt-r2', front: q('Nhiệt từ mặt trời đi tới đầu người ngồi yên dưới mái tôn qua ba cách truyền nhiệt nào?', 'Which heat-transfer modes carry energy from the sun to a seated person under a tin roof?'),
            back: q('Bức xạ nhiệt từ mặt trời tới mái; dẫn nhiệt từ mặt trên xuống mặt dưới tấm tôn; bức xạ nhiệt từ mặt dưới mái tới đầu người.', 'Thermal radiation from sun to roof; conduction across the tin sheet; thermal radiation from the hot underside down to the person.') },
          { id: 'p8mt-r3', front: q('Vì sao ngồi giữa phòng mái tôn có nhiệt kế chỉ 34 °C mà vẫn thấy đầu nóng rát?', 'Why does your head feel scorching under a tin roof even when mid-room air reads 34 °C?'),
            back: q('Vì mặt dưới mái tôn nóng hơn không khí rất nhiều và phát thẳng tia bức xạ nhiệt xuống đầu; còn lớp khí nóng nhẹ hơn tụ lại sát mái.', 'Because the hot tin underside radiates thermal energy straight onto your head, while lighter hot air stays pooled up near the roof.') },
          { id: 'p8mt-r4', front: q('Mái lá có tự làm ra hơi lạnh như máy lạnh không?', 'Does a leaf roof produce cold air like an air conditioner?'),
            back: q('Không: mái lá chỉ là vật cách nhiệt dày giúp cản bớt nhiệt từ nắng xuống mặt dưới mái; không khí trong nhà mát còn tuỳ cửa và gió.', 'No: a leaf roof only insulates to slow solar heat reaching the underside; indoor air temperature also depends on windows and breeze.') },
          { id: 'p8mt-r5', front: q('Cần giữ quy tắc an toàn nào khi quan sát hay sửa chữa mái tôn và mái lá?', 'What safety rules matter around tin roofs and leaf roofs?'),
            back: q('Không trèo lên mái, không chạm tôn phơi nắng vì dễ bỏng; mái lá dễ cháy nên không đốt lửa gần; mọi việc trên cao để thợ làm.', 'Never climb roofs or touch sun-baked tin (burn hazard); keep fire far from flammable leaf roofs; leave roof repairs to professionals.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
