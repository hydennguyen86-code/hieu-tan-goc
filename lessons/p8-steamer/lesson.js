/* Lesson: p8-steamer — Xửng hấp: bánh không chạm lửa, sao vẫn chín? /
 * The steamer: how do buns cook without touching the fire?
 * Bài mở rộng phần Sự truyền nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-xh-why: p8xh-c1 p8xh-p1 p8xh-p2 p8xh-p3 p8xh-a1
 * - p8-xh-act: p8xh-c2 p8xh-p4 p8xh-p5 p8xh-p6 p8xh-a2 p8xh-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-168.md):
 * - Bai và cộng sự 2026, Foods 15(4):615 (PMC12939501) [trích]:
 *   bánh bao nặng 60 g, rộng 6 cm, hấp ở 100 °C trên vỉ cách nước sôi 4 cm; sau 9 phút giữa bánh 92 °C,
 *   cách giữa 1 cm 95 °C, cách giữa 2 cm 99 °C; khoảng 15 phút mọi chỗ gần 99 °C; bên trong bánh nhiệt đi
 *   chủ yếu bằng dẫn nhiệt; mặt bánh nhận nhiệt nhờ hơi nước đọng lại.
 * - Tạp chí Khoa học Nấu ăn Nhật Bản 2018, 51(3):165 [trích]:
 *   hấp làm nóng đồ ăn nhờ nhiệt nhả ra khi hơi nước đọng trên mặt đồ ăn.
 * - Harold McGee, On Food and Cooking [trích]:
 *   hơi nước nhả nhiều nhiệt khi đọng lại nên nấu mau hơn không khí cùng nhiệt độ.
 * - Genuine Ideas [trích]:
 *   một gam hơi nước nhả khoảng 2 260 J khi đọng lại (bài ghi tròn khoảng 2 300 J);
 *   thử với thanh nhựa cho thấy hơi nước làm nóng nhanh gấp khoảng 3 lần không khí khô 100 °C.
 * - Lớp Học Trực Quan (YouTube, id AE_pcuCGSa4) [xem, tiếng Việt]
 * - Bite Scized Education (YouTube, id UsfDjd5_hyA) [xem, tiếng Anh]
 *
 * Quy ước số liệu: ghi tròn khoảng 2 300 J mỗi gam hơi đọng lại; không nói hấp luôn mau hơn luộc;
 * mọi số liệu trong câu hỏi (trừ số đo thật ở p1) và Phòng thử đều ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    POT = '#cbd5e1', POT_ST = '#475569',
    WATER = '#38bdf8', WATER_ST = '#0284c7',
    TRAY = '#92400e',
    BUN = '#ffffff', BUN_ST = '#b45309',
    STEAM = '#64748b',
    CLOTH = '#fef08a', CLOTH_ST = '#ca8a04';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|g|J|°C|phút|lít|cái|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|g|J|°C|min|L|buns?|sentences?|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function bun(cx, baseY, r) {
    var rw = r || 20, rh = Math.round(rw * 0.72);
    return '<path d="M' + (cx - rw) + ',' + baseY + ' Q' + (cx - rw) + ',' + (baseY - rh) + ' ' + cx + ',' + (baseY - rh) +
      ' Q' + (cx + rw) + ',' + (baseY - rh) + ' ' + (cx + rw) + ',' + baseY + ' Z" fill="' + BUN + '" stroke="' + BUN_ST + '" stroke-width="1.6"/>';
  }

  function pot(cx, yTop, w, h, opts) {
    var o = opts || {}, x = cx - w / 2, bot = yTop + h;
    var s = rect(x, yTop, w, h, POT, POT_ST, 1.8, 8);
    var wh = o.highWater ? Math.round(h * 0.44) : Math.round(h * 0.24);
    s += rect(x + 4, bot - wh - 2, w - 8, wh, o.cold ? '#bae6fd' : WATER, WATER_ST, 1.2, 4);
    if (!o.cold) {
      s += '<circle cx="' + (cx - 22) + '" cy="' + (bot - wh + 5) + '" r="2.6" fill="#ffffff"/>' +
        '<circle cx="' + cx + '" cy="' + (bot - wh + 4) + '" r="3" fill="#ffffff"/>' +
        '<circle cx="' + (cx + 22) + '" cy="' + (bot - wh + 6) + '" r="2.6" fill="#ffffff"/>';
    }
    var ty = yTop + Math.round(h * 0.56);
    s += '<line x1="' + (x + 5) + '" y1="' + ty + '" x2="' + (x + w - 5) + '" y2="' + ty + '" stroke="' + TRAY + '" stroke-width="3" stroke-dasharray="10,6"/>';
    if (o.buns !== 0) {
      s += bun(cx - 26, ty - 2, 16) + bun(cx + 26, ty - 2, 16);
    }
    if (o.lid !== false) {
      var dy = o.tilted ? -8 : 0;
      s += '<path d="M' + (x - 2) + ',' + yTop + ' Q' + cx + ',' + (yTop - 22 + dy) + ' ' + (x + w + 2) + ',' + (yTop + dy) + ' Z" fill="#94a3b8" stroke="' + POT_ST + '" stroke-width="1.6"/>';
      if (o.cloth) {
        s += '<path d="M' + (x + 2) + ',' + yTop + ' Q' + cx + ',' + (yTop - 16) + ' ' + (x + w - 2) + ',' + yTop + '" fill="none" stroke="' + CLOTH + '" stroke-width="5"/>' +
          '<path d="M' + (x + 2) + ',' + yTop + ' Q' + cx + ',' + (yTop - 16) + ' ' + (x + w - 2) + ',' + yTop + '" fill="none" stroke="' + CLOTH_ST + '" stroke-width="1.2" stroke-dasharray="4,3"/>';
      }
    }
    if (o.steam) {
      s += '<path d="M' + (cx - 22) + ',' + (ty + 8) + ' Q' + (cx - 28) + ',' + (ty - 6) + ' ' + (cx - 22) + ',' + (ty - 18) +
        ' M' + (cx + 22) + ',' + (ty + 8) + ' Q' + (cx + 28) + ',' + (ty - 6) + ' ' + (cx + 22) + ',' + (ty - 18) + '" fill="none" stroke="' + STEAM + '" stroke-width="2" stroke-dasharray="4,3"/>';
    }
    if (o.heat) {
      s += go(cx - 26, ty - 22, cx - 26, ty - 8, AMBER, 2.6) + go(cx + 26, ty - 22, cx + 26, ty - 8, AMBER, 2.6);
    }
    if (o.drops) {
      s += '<circle cx="' + (cx - 14) + '" cy="' + (yTop + 10) + '" r="2.6" fill="' + WATER_ST + '"/>' +
        '<circle cx="' + (cx + 14) + '" cy="' + (yTop + 12) + '" r="2.6" fill="' + WATER_ST + '"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    pot(200, 38, 176, 76, { cloth: true, steam: true }) +
    lab(200, 148, 'không chạm lửa, sao chín?', 'no fire—how do buns cook?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figSteamHeat = card(
    pot(108, 36, 152, 74, { steam: true, heat: true, drops: true }) +
    rect(214, 34, 166, 76, '#f8fafc', SLATE, 1.5, 8) +
    bun(298, 94, 36) +
    '<circle cx="272" cy="70" r="3" fill="' + WATER_ST + '"/><circle cx="324" cy="70" r="3" fill="' + WATER_ST + '"/>' +
    go(268, 60, 286, 76, AMBER, 3) + go(328, 60, 310, 76, AMBER, 3) +
    lab(108, 148, 'hơi bay lên', 'steam rises', BLUE, 22) +
    lab(296, 148, 'đọng & nóng', 'condense: hot', AMBER, 22),
    186
  );

  var figConduction = card(
    rect(34, 20, 332, 92, '#f8fafc', SLATE, 1.5, 8) +
    bun(200, 100, 56) +
    '<circle cx="200" cy="76" r="16" fill="#fde68a" stroke="' + BUN_ST + '" stroke-width="1.4"/>' +
    go(148, 76, 180, 76, AMBER, 3) + go(252, 76, 220, 76, AMBER, 3) + go(200, 46, 200, 58, AMBER, 3) +
    lab(200, 148, 'dẫn nhiệt từ vỏ vào nhân', 'conduction: crust to core', AMBER, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật về hơi nước', 'Measured steam facts', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '1 g hơi đọng nhả ≈ 2 300 J', '1 g condensing ≈ 2 300 J', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Hơi 100 °C nhanh hơn khí', '100 °C steam beats air', AMBER, 22),
    208
  );

  var figSummary = card(
    pot(104, 34, 144, 68, { steam: true, heat: true }) +
    rect(218, 32, 160, 70, '#f8fafc', SLATE, 1.4, 8) +
    bun(298, 92, 34) + go(268, 66, 286, 76, AMBER, 2.8) + go(328, 66, 310, 76, AMBER, 2.8) +
    path('M200,114 V224', '#cbd5e1', 2) +
    lab(104, 148, 'hơi đọng nóng', 'steam heats', BLUE, 22) +
    lab(296, 148, 'dẫn vào nhân', 'to the core', AMBER, 22) +
    lab(104, 198, '≈ 2 300 J / g', '≈ 2 300 J / g', GREEN, 22) +
    lab(296, 198, 'khói = giọt', 'mist = drops', SLATE, 22),
    236
  );

  var figC1 = card(
    rect(16, 24, 172, 86, '#f8fafc', SLATE, 1.5, 8) +
    bun(102, 96, 34) +
    '<circle cx="80" cy="70" r="3" fill="' + WATER_ST + '"/><circle cx="102" cy="64" r="3" fill="' + WATER_ST + '"/><circle cx="124" cy="70" r="3" fill="' + WATER_ST + '"/>' +
    rect(212, 24, 172, 86, '#f8fafc', SLATE, 1.5, 8) +
    bun(298, 96, 34) +
    lab(102, 142, 'đầu: ướt mau', 'early: wet fast', BLUE, 22) +
    lab(296, 142, 'sau: bớt ướt', 'later: slows', AMBER, 22) +
    lab(200, 194, 'vì sao lúc sau ít đọng hơn?', 'why less later?', RED, 22),
    228
  );

  var figC2 = card(
    pot(108, 36, 148, 72, { cloth: true }) +
    pot(292, 36, 148, 72, { drops: true }) +
    lab(108, 142, 'nắp bọc khăn', 'cloth on lid', BLUE, 22) +
    lab(292, 142, 'nắp trần', 'bare lid', AMBER, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which check is best?', RED, 22),
    228
  );

  var figP1 = card(
    rect(30, 18, 340, 94, '#f8fafc', SLATE, 1.5, 8) +
    bun(200, 102, 58) +
    '<circle cx="200" cy="78" r="14" fill="#fde68a" stroke="' + BUN_ST + '" stroke-width="1.4"/>' +
    lab(104, 142, 'gần vỏ: 99 °C', 'near crust: 99 °C', AMBER, 22) +
    lab(296, 142, 'giữa: 92 °C', 'core: 92 °C', BLUE, 22) +
    lab(200, 194, 'sao giữa nóng chậm hơn?', 'why is core slower?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Đổ nước cao sát vỉ,', 'Fill right up to tray,', INK, 22) +
    lab(200, 102, 'nhiều nước thì nhiều hơi!', 'more water, more steam!', BLUE, 22) +
    lab(200, 184, 'Bạn Tí sai ở đâu?', 'Where is Ti wrong?', RED, 22),
    224
  );

  var figP3 = card(
    pot(200, 38, 176, 74, { cold: true }) +
    go(130, 18, 162, 46, WATER_ST, 3.2) +
    lab(200, 142, 'đổ thêm 1 lít nước lạnh', 'pour in 1 L cold water', BLUE, 22) +
    lab(200, 194, 'bánh ra sao mấy phút sau?', 'what happens next?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '46 000 J/bánh · 2 300 J/g', '46 000 J/bun · 2 300 J/g', INK, 22) +
    lab(200, 110, '4 bánh · thoát 30 g hơi', '4 buns · 30 g escapes', BLUE, 22) +
    lab(200, 194, 'tổng cộng mấy gam nước?', 'how many grams total?', RED, 22),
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
      ['A', '1', '40'],
      ['B', '5', '12'],
      ['C', '4', '25'],
      ['D', '2', '10']
    ];
    var s = lab(56, 28, 'Xửng', 'Pot', SLATE, 22) +
      lab(176, 28, 'Cách vỉ', 'Gap (cm)', SLATE, 22) +
      lab(326, 28, 'Sôi (ph)', 'Boil (m)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-pot="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(326, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 3 cm · ≥ 20 phút: ?', '≥ 3 cm · ≥ 20 min: ?', RED, 22), 392);
  })();

  var figA1 = card(
    pot(104, 38, 148, 72, { steam: true }) +
    pot(296, 38, 148, 72, { tilted: true, steam: true }) +
    lab(104, 142, 'trái: 14 phút', 'left: 14 min', BLUE, 22) +
    lab(296, 142, 'phải: nắp kênh', 'right: tilted lid', AMBER, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    pot(108, 38, 148, 72, { steam: true }) +
    pot(292, 38, 148, 72, { steam: false }) +
    '<line x1="224" y1="78" x2="360" y2="78" stroke="' + GREEN + '" stroke-width="5"/>' +
    lab(108, 142, 'vỉ hở lỗ', 'open vents', BLUE, 22) +
    lab(292, 142, 'lót kín lá', 'full leaf cover', GREEN, 22) +
    lab(200, 194, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Bánh chín, để em mở nắp', 'Buns ready—let me open', INK, 22) +
    lab(200, 104, 'thò tay lấy cho lẹ!', 'and grab one fast!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altSteamer = q('Xửng hấp màu xám có nước sôi xanh ở đáy, vỉ nâu đứt đoạn và bánh bao trắng bên trên.', 'Grey steamer with boiling blue water below, dashed brown tray, and white buns above.');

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
    id: 'p8-steamer',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Sự truyền nhiệt: bánh bao nằm trên vỉ không chạm lửa, cái gì đem nhiệt tới?',
      'Heat transfer extension: buns sit above water without touching fire—what brings heat?'
    ),
    terms: [
      q('nhiệt năng', 'thermal energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('nhiệt độ', 'temperature'),
      q('jun (J)', 'joule (J)'),
      q('ngưng tụ', 'condensation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-31', title: q('Giọt nước trên nắp nồi từ đâu ra?', 'Where do the drops on a pot lid come from? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=AE_pcuCGSa4' },
      { kind: 'video', lang: 'en', source: 'Bite Scized Education', verified: '2026-12-31', title: q('Vì sao hấp làm bánh nóng rất mau? (tiếng Anh)', 'Why is steaming such a fast way to cook?'), url: 'https://www.youtube.com/watch?v=UsfDjd5_hyA' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng sớm, dì Năm bán bánh bao đầu hẻm nhấc nắp xửng lên, khói trắng bốc mù mịt. Bánh nằm trên vỉ, cách mặt nước cả gang tay, không đụng nước cũng không đụng lửa, vậy mà nóng hổi tới nhân. Nắp xửng nào của dì cũng bọc một cái khăn.',
          'Early in the morning, Aunt Nam lifts her steamer lid and white mist billows out. The buns rest on a tray a handspan above the water—touching neither fire nor water—yet they are piping hot inside, with a cloth wrapped around every lid.'
        ),
        prompt: q(
          'Bánh bao đâu có chạm vào lửa hay nước sôi, vậy cái gì đã đem nhiệt tới làm chín bánh?',
          'The buns touch neither the flame nor boiling water—what brings heat to cook them?'
        ),
        figure: { svg: figHook, alt: q('Xửng hấp có khăn vàng bọc nắp, bánh bao trên vỉ cách mặt nước sôi, hỏi sao bánh chín.', 'Steamer with yellow cloth on lid and buns on tray above boiling water, asking how they cook.') },
        options: [
          { text: q('Mặt vỉ kim loại dẫn nhiệt trực tiếp từ lửa lên đáy bánh nên cả cái bánh chín đều từ dưới lên', 'The metal tray conducts heat straight from the flame into the bun base so the whole bun cooks') },
          { text: q('Hơi nước nóng bay lên, đọng lại trên mặt bánh và nhả rất nhiều nhiệt cho bánh', 'Hot invisible steam rises, condenses on the bun surface, and releases lots of heat') },
          { text: q('Lớp khói trắng mù mịt bốc lên dưới nắp xửng bám quanh vỏ bánh rồi đốt nóng phần nhân bên trong', 'The thick white mist rising under the lid clings around the crust and heats the filling inside') }
        ],
        answer: 1,
        reveal: q(
          'Chính hơi nước nóng bay lên qua lỗ vỉ, gặp mặt bánh nguội hơn liền đọng lại thành nước và nhả phần nhiệt lớn cho bánh.',
          'Hot steam rises through the tray vents, condenses into water on the cooler bun surface, and releases a large amount of heat.'
        )
      },

      explore: {
        intro: q(
          'Xửng mẫu giả sử: bánh rộng 6 cm xếp sát kín lỗ vỉ, nước sôi mạnh, nắp kín, 12 phút chín. Đoán trước rồi xem.',
          'Supposed baseline: 6 cm buns packed tight on tray, boiling hard, tight lid, 12 min to cook. Guess first.'
        ),
        widget: 'p8-steamer/lab',
        tasks: [
          { id: 'p8xh-t1', auto: true, text: q('Mở Bánh chín mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do the buns cook faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8xh-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8xh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào thời gian chín gần như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the cooking time about the same, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hơi nước mang nhiệt lên bánh thế nào?', 'How steam carries heat to the buns'),
            items: [
              { svg: figSteamHeat, alt: q('Xửng hấp có hơi nước bay lên từ nước sôi và đọng thành giọt nhả mũi tên nhiệt cam vào bánh.', 'Steamer with steam rising from boiling water and condensing to send orange heat arrows into a bun.'),
                text: q('Muốn biến nước sôi thành hơi, bếp phải cấp nhiều **nhiệt năng**, dù **nhiệt độ** vẫn 100 °C.', 'Turning boiling water into steam takes lots of **thermal energy**, even though **temperature** stays 100 °C.') },
              { svg: figSteamHeat, alt: altSteamer,
                text: q('Hơi nước nóng bay lên qua lỗ vỉ bằng **đối lưu**; hơi nước thật trong suốt, mắt không thấy.', 'Hot steam rises through tray vents by **convection**; real steam is invisible to the eye.') },
              { svg: figSteamHeat, alt: altSteamer,
                text: q('Khi gặp vật nguội hơn, hơi **ngưng tụ** thành nước và nhả hết phần nhiệt ấy cho vật.', 'When meeting a cooler surface, steam **condenses** into water and releases all that heat.') },
              { svg: figRealNum, alt: q('Con số thực nghiệm: 1 g hơi nước đọng nhả khoảng 2 300 J; hơi 100 °C nóng mau hơn khí khô 100 °C.', 'Measured facts: 1 g condensing steam releases about 2 300 J; 100 °C steam heats faster than dry 100 °C air.'),
                text: q('Vì vậy hơi nước 100 °C **truyền nhiệt** làm nóng đồ ăn mau hơn không khí khô 100 °C.', 'So 100 °C steam transfers heat and warms food much faster than dry 100 °C air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Khói trắng bốc lên là hơi nước? Không: khói trắng là giọt nước li ti; hơi nước thật trong suốt, mắt không thấy.', 'Is white mist real steam? No: white mist is tiny water droplets; real steam is invisible.') },
          {
            type: 'check',
            question: mc('p8xh-c1', 'explain',
              q('Giả sử nhìn qua nắp kính: ba phút đầu mặt bánh ướt thêm rất mau, tới phút thứ mười gần như không ướt thêm dù nước vẫn sôi mạnh. Vì sao?',
                'Suppose through a glass lid buns wet fast in the first three minutes, then barely wet more by minute ten though water still boils hard. Why?'),
              [
                [q('Tới phút thứ mười, nước dưới đáy nồi chỉ còn bốc hơi khô chứ không tạo giọt nước nữa', 'By minute ten, the boiling water below only makes dry vapour that cannot form drops'),
                  q('Nước vẫn sôi mạnh như lúc đầu thì hơi bay lên có gì khác lúc đầu không?', 'The water still boils as hard as before, so is the rising steam any different from the start?')],
                [q('Mặt bánh đã nóng gần bằng hơi nước nên hơi ít đọng lại trên đó hơn hẳn', 'The bun surface has warmed close to steam temperature, so far less steam condenses'),
                  q('Hơi nước chỉ ngưng tụ mạnh trên bề mặt nguội hơn nó; khi vỏ bánh nóng gần 100 °C, sự ngưng tụ giảm hẳn.', 'Steam condenses strongly on cooler surfaces; once the crust nears 100 °C, condensation slows sharply.'), true],
                [q('Lớp bột ngoài mặt bánh đã nở kín lỗ nên hơi nước không bám vào mặt bánh được nữa', 'The outer dough pores have sealed shut so rising steam can no longer touch the crust'),
                  q('Giọt nước có cần lỗ hổng mới đọng được trên mặt kính hay nắp nồi trơn láng không?', 'Does steam need pores to condense on a smooth glass lid or metal pot?')],
                [q('Sau ba phút đầu, hơi nước chỉ đọng ở nắp kính thôi', 'After three minutes, all rising steam moves straight to the glass lid instead of the buns'),
                  q('Hơi nước vẫn bao quanh mặt bánh — điều gì giữa hơi nước và mặt bánh đã thu hẹp lại?', 'Steam still surrounds the buns—what difference between steam and crust has shrunk?')]
              ],
              q('Hơi nước chỉ ngưng tụ mạnh khi gặp vật nguội hơn. Ba phút đầu bánh còn nguội nên hơi đọng rất nhanh; tới phút thứ mười mặt bánh đã nóng gần bằng hơi nước nên hơi ít đọng thêm.',
                'Steam condenses rapidly only on cooler objects. Early on the bun is cool so it wets fast; by minute ten the surface is nearly as hot as the steam, so condensation drops off.'),
              { svg: figC1, alt: q('Bánh lúc đầu ướt mau, lúc sau ít ướt thêm dù nước vẫn sôi, hỏi vì sao.', 'Bun wets fast at first then barely wets more later despite boiling water, asking why.') })
          },
          {
            type: 'chain',
            title: q('Mỗi gam hơi nhả bao nhiêu nhiệt và nhiệt đi vào nhân', 'How much heat each gram releases and how heat enters the core'),
            items: [
              { svg: figRealNum, alt: altSteamer,
                text: q('Mỗi gam hơi nước đọng lại nhả khoảng 2 300 **jun (J)** cho bề mặt nó chạm vào.', 'Each gram of condensing steam releases about 2 300 **joules (J)** to the surface it hits.') },
              { svg: figConduction, alt: q('Mặt cắt bánh bao có các mũi tên cam chỉ nhiệt dẫn từ lớp vỏ ngoài vào nhân giữa.', 'Bun cross-section with orange arrows showing heat conducting from outer crust into the core.'),
                text: q('Từ lớp mặt bánh, nhiệt đi dần vào phần nhân bên trong bằng **dẫn nhiệt**.', 'From the heated surface, heat travels gradually into the inner filling by **conduction**.') },
              { svg: figConduction, alt: altSteamer,
                text: q('Nắp xửng cũng nguội hơn hơi nước nên mặt dưới nắp cũng hay đọng giọt nước.', 'The steamer lid is also cooler than steam, so water drops readily form underneath it.') },
              { svg: figSteamHeat, alt: altSteamer,
                text: q('Khi hấp, bánh không cần chạm nước; chỉ cần hơi nước nóng tiếp xúc đều quanh mặt bánh.', 'Steaming needs no water contact; hot steam simply needs steady contact around the buns.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bánh phải chạm nước sôi mới chín? Không: hơi nước đọng trên mặt bánh đã nhả lượng nhiệt rất lớn.', 'Must buns touch boiling water to cook? No: steam condensing on the surface delivers huge heat.') },
          {
            type: 'check',
            question: mc('p8xh-c2', 'real-world',
              q('Giả sử nhóm con muốn biết bọc khăn quanh nắp có làm mặt bánh bớt lỗ chỗ thật không. Cách kiểm nào chắc nhất?',
                'Suppose your group wants to test whether wrapping a cloth on the lid really reduces soggy pits on buns. Which check is best?'),
              [
                [q('Hấp nhiều mẻ cùng bột, cỡ, số phút; nửa bọc khăn, nửa không, đếm bánh lỗ', 'Steam several matched batches, half with cloth and half without, and count pitted buns'),
                  q('Giữ giống bột, cỡ và giờ hấp, chỉ đổi có hay không có khăn qua nhiều mẻ mới kết luận chắc được.', 'Matching dough, size, and time across multiple batches with and without cloth gives a solid test.'), true],
                [q('Hấp một mẻ có bọc khăn rồi xem mặt bánh có đẹp không', 'Steam one single batch with a wrapped lid and inspect whether the bun tops look smooth'),
                  q('Chỉ hấp một mẻ có khăn mà không có mẻ nắp trần để đối chiếu thì sao biết khăn có tác dụng?', 'Testing only one cloth batch without a bare-lid comparison cannot prove the cloth helped.')],
                [q('Hấp mẻ có bọc khăn trong 10 phút còn mẻ không bọc khăn thì hấp kéo dài tới 20 phút', 'Steam the cloth-lid batch for 10 min and steam the bare-lid batch for 20 min'),
                  q('Đổi luôn thời gian hấp từ 10 phút sang 20 phút thì sao tách riêng được tác dụng của cái khăn?', 'Changing the time from 10 to 20 min mixes time effects with the effect of the cloth.')],
                [q('Đi hỏi các cô dì bán bánh bao ngoài chợ xem họ thường thích dùng cách bọc khăn nào', 'Ask local bun sellers at the market which lid-wrapping method they like to use most'),
                  q('Ý kiến người bán rất đáng tham khảo, nhưng có thay cho phép đo đối chứng trực tiếp không?', 'Sellers’ habits are useful clues, yet do they replace a direct controlled comparison?')]
              ],
              q('Muốn biết chắc khăn bọc nắp có làm giảm lỗ ướt trên bánh không, phải hấp nhiều mẻ giống nhau về bột, cỡ bánh và thời gian, chia đôi nửa bọc khăn nửa không rồi đếm số bánh bị lỗ.',
                'To test reliably, steam multiple batches with the same dough, bun size, and time—half with cloth, half without—and count pitted buns in both groups.'),
              { svg: figC2, alt: q('Hai xửng hấp: một nắp bọc khăn vàng, một nắp trần có giọt nước, hỏi cách kiểm chắc nhất.', 'Two steamers: one with yellow cloth on lid and one bare with drops, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Hơi nước nóng gây phỏng rất nặng; không tự mở nắp nồi, xửng hay lại gần hơi xì; việc bếp để người lớn làm, con đứng xa một sải tay.', 'Hot steam causes severe burns; never open pot or steamer lids or bring hands or face near escaping steam; let an adult handle the stove and stand an arm’s length away.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hơi đọng nhả nhiệt, dẫn nhiệt vào nhân, khoảng 2 300 J mỗi gam, khói trắng là giọt nhỏ.', 'Summary of four points: condensation releases heat, conduction warms core, about 2 300 J/g, white mist is droplets.') },
        keyPoints: [
          { svg: figSteamHeat, alt: altSteamer,
            text: q('Hơi nước đọng trên mặt bánh nhả nhiều nhiệt làm bánh nóng mau.', 'Steam condensing on buns releases lots of heat to cook them fast.') },
          { svg: figRealNum, alt: altSteamer,
            text: q('Hơi nước 100 °C làm nóng mau hơn không khí khô 100 °C.', 'Steam at 100 °C heats food faster than dry air at 100 °C.') },
          { svg: figConduction, alt: altSteamer,
            text: q('Mỗi gam hơi đọng nhả ≈ 2 300 J; vào nhân bằng dẫn nhiệt.', 'Each gram releases ≈ 2 300 J; heat enters core by conduction.') },
          { svg: figSummary, alt: altSteamer,
            text: q('Khói trắng là giọt nước li ti; hơi nước thật trong suốt.', 'White mist is tiny water drops; real steam is invisible.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối Sự truyền nhiệt: phân biệt đối lưu đưa hơi lên và dẫn nhiệt đưa nhiệt vào nhân bánh.', 'Links to Heat transfer: separate convection lifting steam from conduction into the bun core.') },
          { lesson: 'p8-thermal-energy', note: q('Nối Nhiệt năng: nhiệt năng truyền từ hơi nước ngưng tụ sang làm tăng nhiệt độ bánh.', 'Links to Thermal energy: thermal energy from condensing steam raises bun temperature.') }
        ]
      },

      practice: {
        questions: [
          mc('p8xh-p1', 'connect',
            q('Nối Truyền nhiệt: số đo thật ở bánh bao 60 g sau 9 phút hấp cho thấy cách tâm 2 cm đã 99 °C mà chính giữa mới 92 °C. Vì sao chính giữa nóng chậm hơn?',
              'Link to Heat transfer: real data on a 60 g bun after 9 min steaming show 99 °C at 2 cm from centre, yet only 92 °C at the centre. Why does the centre warm slower?'),
            [
              [q('Hơi nước chui thẳng qua lớp bột ngoài rồi mất bớt nhiệt năng trước khi vào tới tâm bánh', 'Steam flows straight through the dough and loses thermal energy before reaching the centre'),
                q('Hơi nước ngưng tụ ở mặt ngoài bánh hay đi xuyên qua khối bột đặc vào tới giữa bánh?', 'Does steam condense on the outer surface, or pass freely through dense dough to the core?')],
              [q('Ở chính giữa bánh có không khí lạnh giữ nhiệt độ đứng yên mãi ở 92 °C không tăng nữa', 'Cool trapped air at the centre holds the temperature permanently fixed at 92 °C'),
                q('Nhiệt độ giữa bánh vẫn tiếp tục tăng tới gần 99 °C nếu hấp thêm — vì sao nó tăng chậm hơn lớp ngoài?', 'Core temperature keeps rising toward 99 °C with more time—why does it lag behind the outer layer?')],
              [q('Nhiệt phải dẫn từ vỏ ngoài vào nhân, mà bột và nhân bánh dẫn nhiệt kém', 'Heat must conduct from the crust inward, and dough and filling conduct poorly'),
                q('Hơi nước làm nóng mặt ngoài trước, rồi nhiệt truyền dần vào tâm bằng dẫn nhiệt qua lớp bột dẫn nhiệt kém.', 'Steam heats the outside first, and heat then crawls inward by conduction through poorly conducting dough.'), true],
              [q('Lỗ vỉ hở nên nhiệt thoát hết trước khi vào tâm', 'Open tray vents let heat escape downward before it can reach the bun centre'),
                q('Lỗ vỉ giúp hơi nước bay lên bao quanh bánh, chứ có làm phần giữa lạnh hơn lớp vỏ không?', 'Tray vents let hot steam rise around the bun—why is the centre cooler than the outer layer?')]
            ],
            q('Hơi nước đọng làm nóng mặt ngoài bánh trước. Từ đó nhiệt phải truyền dần vào chính giữa bằng dẫn nhiệt, mà bột và nhân dẫn nhiệt kém nên sau 9 phút tâm bánh mới 92 °C.',
              'Condensing steam heats the crust first. Heat then travels inward by conduction, and because dough and filling conduct heat poorly, the core is still 92 °C at 9 min.'),
            { svg: figP1, alt: q('Mặt cắt bánh bao: cách tâm 99 °C, chính giữa 92 °C, hỏi vì sao giữa nóng chậm hơn.', 'Bun cross-section showing 99 °C outer and 92 °C centre, asking why the centre warms slower.') }),
          mc('p8xh-p2', 'find-error',
            q('Bạn Tí nói: "Muốn có nhiều hơi thì đổ nước cho cao tới sát vỉ, càng nhiều nước càng nhiều hơi." Bạn Tí sai ở đâu?',
              'Ti says: "For more steam, fill water right up to the tray—the more water, the more steam." Where is Ti wrong?'),
            [
              [q('Đổ nước cao tới sát vỉ sẽ làm nước trong nồi không thể sôi lên tới 100 °C được', 'Filling water up to the tray prevents water in the pot from ever reaching 100 °C'),
                q('Nước nhiều chỉ lâu sôi hơn thôi chứ vẫn sôi ở 100 °C — đổ sát vỉ gây hại gì cho bánh và lượng hơi?', 'More water takes longer to boil yet still reaches 100 °C—what really goes wrong with filling up to the tray?')],
              [q('Khi đổ nước cao sát vỉ thì mặt vỉ bị lạnh đi làm hơi nước tan hết không bay lên', 'Water up to the tray cools the tray so steam vanishes instead of rising'),
                q('Nước đang sôi 100 °C không làm lạnh vỉ — khi sôi sục mạnh sát vỉ, nước sẽ chạm vào đâu?', 'Boiling 100 °C water does not cool the tray—when boiling right below the tray, what will it hit?')],
              [q('Đổ ít nước mới sinh ra được hơi nước nóng 100 °C để hấp bánh chín nhanh', 'Only a tiny amount of water can produce 100 °C steam to cook buns quickly'),
                q('Nước sôi đều cho hơi 100 °C bất kể nhiều hay ít — cái gì mới quyết định lượng hơi sinh ra mỗi phút?', 'Boiling water gives 100 °C steam regardless of volume—what decides how much steam forms per minute?')],
              [q('Nước sát vỉ dễ trào làm ướt bánh; lượng hơi sinh ra phụ thuộc nhiệt bếp cấp', 'Water near the tray surges to soak buns; steam output depends on stove heat input'),
                q('Nước sát vỉ khi sôi trào lên làm nhão bánh, còn lượng hơi sinh ra tuỳ thuộc nhiệt bếp cấp chứ không phải mực nước cao.', 'High water boils up to soak buns, while steam rate depends on heat supplied by the burner, not water depth.'), true]
            ],
            q('Đổ nước sát vỉ khi sôi sẽ trào lên làm ướt nhão đáy bánh. Ngoài ra, khi nước đã sôi thì lượng hơi bay lên nhiều hay ít phụ thuộc vào mức nhiệt bếp cấp, không phải đổ thật đầy nước.',
              'Water filled up to the tray surges onto the buns and makes them soggy. Once boiling, steam rate depends on heat from the stove, not on having a brim-full pot.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tí đòi đổ nước sát vỉ để có nhiều hơi, hỏi bạn Tí sai ở đâu.', 'Box quoting Ti wanting to fill water up to the tray for more steam, asking where Ti is wrong.') }),
          mc('p8xh-p3', 'what-if',
            q('Giả sử đang hấp dở, nước gần cạn, có người đổ ngay 1 lít nước lạnh vào nồi. Bánh sẽ ra sao trong mấy phút sau đó, vì sao?',
              'Suppose mid-steam, when water runs low, someone pours 1 L of cold water straight in. What happens to the buns over the next few minutes and why?'),
            [
              [q('Bánh chậm nóng lại vì nồi ngưng sôi, ít hơi bay lên tới khi nước sôi lại', 'Buns slow down warming as boiling stops and little steam rises until it reboils'),
                q('Nước lạnh kéo nhiệt độ nước trong nồi tụt xuống dưới 100 °C làm ngưng sôi, hụt hơi nóng truyền lên bánh.', 'Cold water drops pot temperature below 100 °C, halting boiling and cutting off hot steam until reboiled.'), true],
              [q('Bánh chín mau hơn vì nước lạnh làm hơi bốc mạnh hơn', 'Buns cook faster because freshly added cold water doubles the burst of rising steam'),
                q('Nước lạnh có thể tự sôi và tạo thêm hơi ngay lập tức khi vừa đổ vào nồi không?', 'Can cold water instantly boil and create extra steam the moment it is poured in?')],
              [q('Bánh vẫn nóng lên với tốc độ y hệt vì lửa bếp bên dưới vẫn bật nguyên như cũ', 'Buns keep warming at the exact same speed because the stove flame stays unchanged'),
                q('Lửa bếp lúc đó phải dành nhiệt để đun nóng lít nước lạnh hay tiếp tục tạo hơi ngay?', 'Must the flame spend heat warming the cold water first, or can it keep making steam right away?')],
              [q('Bánh lập tức đông cứng lại vì nước lạnh dưới đáy hút ngược hết nhiệt từ bánh xuống', 'Buns freeze solid at once as cold water below pulls all heat back out of the buns'),
                q('Bánh không chạm nước dưới đáy nên không thể đông cứng — điều gì đã tạm ngưng khi nước nguội đi?', 'Buns do not touch the water below—what process pauses when the pot water cools below boiling?')]
            ],
            q('Đổ nước lạnh làm nước trong nồi nguội xuống dưới 100 °C và ngưng sôi. Trong mấy phút chờ nước sôi lại, rất ít hơi nước bay lên nên bánh gần như ngừng nóng thêm.',
              'Cold water cools the pot below 100 °C and stops boiling. Until the water boils again, very little steam rises, so the buns stall in heating.'),
            { svg: figP3, alt: q('Xửng hấp được rót thêm 1 lít nước lạnh vào đáy nồi, hỏi bánh ra sao mấy phút sau.', 'Steamer with 1 L of cold water poured in, asking what happens to buns over the next minutes.') }),
          {
            id: 'p8xh-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử mỗi cái bánh cần 46 000 J mới chín; mỗi gam hơi đọng nhả 2 300 J; mẻ có 4 cái và 30 g hơi thoát kẽ nắp. Nước phải bay hơi bao nhiêu gam?',
              'Suppose each bun needs 46 000 J to cook; each gram of condensing steam releases 2 300 J; a batch has 4 buns and 30 g steam escapes at the lid. How many grams must boil?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 46 000 J mỗi bánh, 2 300 J mỗi gam, 4 bánh và 30 g thoát ra, hỏi tổng mấy gam.', 'Box showing 46 000 J per bun, 2 300 J/g, 4 buns and 30 g escaping, asking total grams.') },
            answer: 110, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 80, feedback: q('Con mới tính phần hơi đọng lên 4 cái bánh — còn 30 g hơi thoát ra kẽ nắp thì sao?', 'You only counted steam condensing on the 4 buns—what about the 30 g escaping at the lid?') },
              { value: 50, feedback: q('Con mới tính cho 1 cái bánh cộng phần thoát ra — cả mẻ này có mấy cái bánh?', 'You only counted 1 bun plus the escaped steam—how many buns are in this batch?') },
              { value: 200, feedback: q('30 g là hơi thoát ra cho cả mẻ hay cho từng cái bánh mà con lại nhân với 4?', 'Does 30 g escape for the whole batch, or per bun that you multiplied it by 4?') }
            ],
            wrongFeedback: q('Chưa khớp. Con ghi riêng hai phần: hơi làm chín cả mẻ bánh, và hơi đi đâu nữa?', 'Not matching yet. Write two parts separately: steam that cooks the whole batch, and where else does steam go?'),
            hint: q('Bắt đầu từ một cái bánh: cần bao nhiêu gam hơi đọng để nhả đủ nhiệt cho nó?', 'Start with one bun: how many grams of condensing steam release enough heat for it?'),
            explain: q('Mỗi cái bánh cần: 46 000 ÷ 2 300 = 20 g hơi. Bốn cái bánh cần: 20 × 4 = 80 g. Cộng 30 g thoát kẽ nắp: 80 + 30 = 110 g.',
              'Each bun needs 46 000 ÷ 2 300 = 20 g. Four buns need 20 × 4 = 80 g. Adding 30 g escaped: 80 + 30 = 110 g.')
          },
          {
            id: 'p8xh-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng theo trình tự của một dòng hơi nước làm chín bánh bao.',
              'Put the 5 stages of a steam flow cooking a bun into the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Nước dưới đáy nồi sôi', 'Water at the pot bottom boils') },
              { text: q('Hơi nước bay lên qua lỗ vỉ', 'Steam rises through the tray vents') },
              { text: q('Hơi nước chạm mặt bánh còn nguội', 'Steam meets the cooler bun surface') },
              { text: q('Hơi nước đọng thành giọt trên mặt bánh', 'Steam condenses into drops on the crust') },
              { text: q('Chính giữa bánh nóng lên', 'The centre of the bun warms up') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: chuyện gì phải xảy ra trước thì mới có chặng này?', 'Not the right order yet. For each stage, ask: what must happen first before it can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước đáy nồi sôi -> hơi bay lên qua lỗ vỉ -> chạm mặt bánh nguội -> đọng thành giọt trên mặt bánh -> chính giữa bánh nóng lên.',
              'Water boils -> steam rises through vents -> meets cooler crust -> condenses into drops -> bun centre warms up.')
          },
          mc('p8xh-p6', 'real-world',
            q('Bảng bốn xửng giả sử (sôi từ 10 tới 40 phút): cần mặt nước cách vỉ ít nhất 3 cm và nước đủ sôi ít nhất 20 phút. Chọn xửng nào?',
              'Table of four supposed steamers (10 to 40 min boil): need at least a 3 cm gap to the tray and at least 20 min of boiling water. Which steamer?'),
            [
              [q('Xửng A, vì lượng nước đủ sôi tới 40 phút, lâu cạn nhất bảng', 'Steamer A, because 40 min of boiling water lasts the longest'),
                q('Xửng A đủ sôi 40 phút (≥ 20), nhưng cách vỉ chỉ 1 cm có đạt ít nhất 3 cm không?', 'Steamer A boils 40 min (≥ 20), yet does a 1 cm gap meet at least 3 cm?')],
              [q('Xửng B, vì mặt nước cách vỉ 5 cm, thoáng và không sợ trào', 'Steamer B, because a 5 cm gap gives plenty of room below the tray'),
                q('Xửng B cách vỉ 5 cm đạt, nhưng chỉ đủ sôi 12 phút có đạt mức ít nhất 20 phút không?', 'Steamer B meets the 5 cm gap, yet does 12 min boil meet at least 20 min?')],
              [q('Xửng C, vì mặt nước cách vỉ 4 cm và nước đủ sôi 25 phút', 'Steamer C, because it has a 4 cm gap and 25 min of boiling water'),
                q('Xửng C đạt đồng thời cả hai yêu cầu: cách vỉ 4 cm (≥ 3 cm) và đủ sôi 25 phút (≥ 20 phút).', 'Steamer C passes both rules at once: 4 cm gap (≥ 3 cm) and 25 min boil (≥ 20 min).'), true],
              [q('Xửng D, vì khoảng cách 2 cm gần vỉ nên hơi đi lên nhanh hơn', 'Steamer D, because a 2 cm gap is closer so steam reaches faster'),
                q('So cả 2 cm lẫn 10 phút của Xửng D với hai điều kiện xem có đạt mức nào không?', 'Check both 2 cm and 10 min for Steamer D—does it pass either rule?')]
            ],
            q('Chỉ Xửng C đạt cả hai điều kiện: mặt nước cách vỉ 4 cm (≥ 3 cm) và nước đủ sôi 25 phút (≥ 20 phút). Xửng A quá sát vỉ (1 cm), B nhanh cạn (12 phút), D không đạt cả hai.',
              'Only Steamer C passes both rules: 4 cm gap (≥ 3 cm) and 25 min boil (≥ 20 min). A is too close (1 cm), B boils dry too soon (12 min), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn xửng giả sử: A 1 cm 40 phút; B 5 cm 12 phút; C 4 cm 25 phút; D 2 cm 10 phút.', 'Table of four supposed steamers: A 1 & 40; B 5 & 12; C 4 & 25; D 2 & 10.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử trong bếp hấp: hai xửng khác thời gian chín, thử lót lá chuối kín vỉ và lời em nhỏ đòi tự mở nắp.',
          'Three supposed steaming cases: two pots with different cook times, testing a full banana-leaf liner, and a child wanting to lift the lid.'
        ),
        questions: [
          mc('p8xh-a1', 'real-world',
            q('Giả sử hai xửng cùng cỡ, cùng bếp, cùng mẻ bột; xửng trái chín sau 14 phút, xửng phải 22 phút chưa chín, nắp phải bị kênh xì hơi. Nghi gì, kiểm sao?',
              'Suppose two identical pots on matching stoves hold the same dough; left cooks in 14 min, right is raw at 22 min with a tilted lid leaking steam. Suspect and test?'),
            [
              [q('Nghi bột bánh ở xửng phải nhào đặc hơn nên lâu chín; chỉ cần tăng thời gian lên 30 phút', 'Suspect the right dough was mixed denser so it cooks slower; just steam it for 30 min'),
                q('Đề cho biết hai xửng dùng chung một mẻ bột — dấu hiệu rõ nhất ở xửng phải là gì?', 'The prompt states both pots use the same batch of dough—what obvious fault is on the right pot?')],
              [q('Nghi hơi xì kẽ nắp nên ít hơi đọng lên bánh; nhờ người lớn đậy kín, đổi nắp thử lại', 'Suspect steam leaked out so less condensed on buns; have an adult seal and swap lids to retest'),
                q('Hơi thoát ra kẽ nắp kênh làm giảm nhiệt truyền cho bánh; nhờ người lớn đậy kín và đổi nắp hai xửng sẽ kiểm chứng rõ.', 'Steam escaping the gap cuts heat delivery; having an adult seal and swap lids tests this cleanly.'), true],
              [q('Nghi xửng phải có lỗ vỉ nhỏ hơn nên hơi không lên; bỏ luôn vỉ, thả bánh vào nước sôi', 'Suspect the right tray vents are smaller; remove the tray and drop buns into boiling water'),
                q('Hai xửng giống cùng cỡ nhau, hơn nữa nắp phải đang bị kênh xì hơi mạnh — thả vào nước có kiểm được lỗi nắp không?', 'Both pots are identical and the right lid is visibly tilted—boiling buns will not test the lid fault.')],
              [q('Nghi đáy xửng phải dày hơn nên nóng chậm; giữ nguyên nắp kênh và thêm gấp đôi nước', 'Suspect the right pot base is thicker; keep the tilted lid and pour in double the water'),
                q('Để nguyên nắp bị kênh xì hơi mà chỉ thêm nước thì hơi có còn thoát ra ngoài nữa không?', 'Leaving the tilted lid open while adding more water still lets steam escape out the side.')]
            ],
            q('Nắp xửng phải bị kênh khiến hơi nước xì ra ngoài, ít hơi đọng lên bánh nên bánh lâu chín. Kiểm bằng cách nhờ người lớn đậy lại thật kín rồi hấp mẻ giống hệt, đổi nắp hai xửng cho nhau.',
              'The tilted lid lets steam escape so less condenses on the buns. Test by having an adult seal it tightly and swap the two lids on a matched batch.'),
            { svg: figA1, alt: q('Xửng trái nắp khít chín sau 14 phút, xửng phải nắp kênh, hỏi nghi gì và kiểm sao.', 'Left steamer with a snug lid done in 14 min, right one with a tilted lid, asking what to suspect and test.') }),
          mc('p8xh-a2', 'real-world',
            q('Giả sử nhóm con muốn biết lót lá chuối kín hết mặt vỉ có làm bánh lâu chín không. So thế nào cho công bằng?',
              'Suppose your group wants to test whether covering all tray vents with banana leaf slows cooking. How do you compare fairly?'),
            [
              [q('Xửng lót lá chuối kín để lửa nhỏ, còn xửng không lót lá thì vặn lửa lớn nhất', 'Use low flame for the leaf-covered tray and maximum flame for the uncovered tray'),
                q('Đổi cả mức lửa giữa hai xửng thì sao biết bánh chín chậm là do lá chuối hay do lửa nhỏ?', 'Changing flame height mixes stove power with the effect of the banana leaf.')],
              [q('Xửng lót lá hấp 10 cái bánh lớn, còn xửng không lót lá chỉ hấp 3 cái bánh nhỏ', 'Steam 10 large buns on the covered tray and only 3 small buns on the uncovered tray'),
                q('Khác cả số bánh lẫn cỡ bánh thì thời gian chín thay đổi do đâu?', 'Changing both bun count and size makes it impossible to isolate the leaf liner.')],
              [q('Hấp một mẻ lót lá chuối kín rồi sờ nhẹ bên ngoài vỏ bánh đoán xem đã chín chưa', 'Steam one covered batch and touch the outer crust to guess if it is cooked'),
                q('Không có mẻ đối chứng không lót lá và không đo nhiệt giữa bánh thì sao so công bằng được?', 'Without an uncovered control batch and core check, how can you compare fairly?')],
              [q('Cùng loại bánh, số cái, nước, mức lửa; chỉ đổi cách lót lá, đo giờ chín vài mẻ', 'Same buns, count, water, and flame; change only leaf cover and time core cooking over batches'),
                q('Giữ cố định mọi yếu tố khác, chỉ đổi cách lót lá và lặp lại vài mẻ đo tới khi giữa bánh đủ nóng mới công bằng.', 'Holding every other factor constant while varying only the leaf cover across several batches is a fair test.'), true]
            ],
            q('Muốn so công bằng, phải giữ nguyên loại bánh, số cái, lượng nước và mức lửa; chỉ khác một bên lót lá kín, một bên hở lỗ vỉ, đo thời gian tới khi giữa bánh đủ nóng và lặp vài mẻ.',
              'Keep bun type, count, water, and flame identical; change only the leaf liner, time how long the bun centre takes to cook, and repeat over several batches.'),
            { svg: figA2, alt: q('Xửng trái vỉ hở lỗ, xửng phải lót kín lá xanh trên vỉ, hỏi so sao cho công bằng.', 'Left tray with open vents, right tray covered by green leaf, asking how to compare fairly.') }),
          {
            id: 'p8xh-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Bánh chín rồi, để em mở nắp thò tay lấy cho lẹ!" Con trả lời em thế nào?',
              'A younger child says: "Buns are done—let me lift the lid and grab one fast!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi tự mở nắp thò tay lấy bánh, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to lift the lid and grab a bun, asking how you reply.') },
            points: [
              q('Ngăn em lại: hơi nước đọng trên da nhả rất nhiều nhiệt, gây phỏng nặng.', 'Stop them: steam condensing on skin releases huge heat and causes severe burns.'),
              q('Nhờ người lớn mở, nghiêng nắp cho hơi bay về phía không có người.', 'Ask an adult to open, tilting the lid so steam vents away from people.'),
              q('Đợi hơi tan bớt rồi dùng kẹp dài gắp bánh ra, không thò tay vào.', 'Wait for steam to clear, then use long tongs—never reach in by hand.')
            ],
            model: q(
              'Đừng mở em ơi! Hơi nước nóng đọng lên da cũng nhả nhiệt mạnh y như trên bánh nên phỏng rất nặng. Mình nhờ người lớn mở, nghiêng nắp cho hơi bay ra phía trống, đợi bớt hơi rồi dùng kẹp dài gắp bánh ra cho an toàn.',
              'Stop—don’t open it! Steam condensing on skin releases huge heat just like on buns and burns badly. Let an adult lift it, tilt the lid so steam vents away, wait a moment, and use long tongs.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: ngăn em vì hơi nước đọng lên da nhả nhiệt gây phỏng nặng; nhờ người lớn mở và nghiêng nắp cho hơi bay hướng trống; đợi bớt hơi rồi gắp bằng kẹp dài.',
              'A strong reply covers three points: stop them because condensing steam burns skin severely, ask an adult to tilt the lid away from people, and wait before using long tongs.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng bếp): rót nước lạnh có đá vào một li khô, để trên bàn 10 phút; cứ 2 phút ngó một lần, ghi thành li có giọt nước chưa, giọt bám tới mức nào; lau khô rồi lặp lại với li nước thường; viết 2 câu nói giọt nước ở thành ngoài từ đâu ra và vì sao li kia không có.',
          'At-home task (no stove): pour iced cold water into a dry glass and leave on a table for 10 min; check every 2 min for outside drops and how high they reach; dry it and repeat with room-temperature water; write 2 sentences on where the outside drops came from and why the other glass stayed dry.'
        )
      },

      review: {
        cards: [
          { id: 'p8xh-r1', front: q('Vì sao hơi nước 100 °C làm nóng bánh mau hơn không khí khô 100 °C?', 'Why does 100 °C steam heat buns faster than dry 100 °C air?'),
            back: q('Khi đọng lại thành nước trên mặt bánh nguội hơn, hơi nước nhả ra phần nhiệt lớn đã nhận lúc hoá hơi (khoảng 2 300 J/g).', 'When condensing on cooler buns, steam releases the large heat it absorbed while boiling (about 2 300 J/g).') },
          { id: 'p8xh-r2', front: q('Khói trắng bốc lên khi mở nắp xửng có phải hơi nước không?', 'Is the white mist rising from an open steamer real steam?'),
            back: q('Không: đó là các giọt nước li ti do hơi gặp không khí mát ngưng tụ lại; hơi nước thật trong suốt, mắt không thấy.', 'No: it is tiny water droplets formed as steam meets cool air; real steam is invisible.') },
          { id: 'p8xh-r3', front: q('Nhiệt truyền từ nước sôi vào tới chính giữa nhân bánh qua những cách nào?', 'How does heat travel from boiling water into the centre of a bun?'),
            back: q('Hơi nước mang nhiệt lên mặt bánh bằng đối lưu và ngưng tụ nhả nhiệt, rồi nhiệt đi vào nhân bằng dẫn nhiệt.', 'Steam carries heat up by convection, condenses to heat the crust, and heat moves inward by conduction.') },
          { id: 'p8xh-r4', front: q('Vì sao dì bán bánh hay bọc khăn quanh nắp xửng hấp?', 'Why do bun sellers often wrap a cloth around the steamer lid?'),
            back: q('Nắp nguội hơn hơi nên hay đọng giọt nước; khăn thấm bớt nước đọng để giọt không nhỏ xuống làm nhão mặt bánh.', 'Cooler lids collect condensation; the cloth absorbs drops so they do not drip and pit the buns.') },
          { id: 'p8xh-r5', front: q('Cần giữ quy tắc an toàn nào trước nồi hấp hay nồi đang sôi?', 'What safety rules apply near a steamer or boiling pot?'),
            back: q('Hơi nước gây phỏng rất nặng; không tự mở nắp hay đưa tay mặt lại gần hơi xì; việc bếp để người lớn làm, con đứng xa một sải tay.', 'Steam causes severe burns; never lift lids or put hands or face near steam; let adults handle the stove and stand an arm’s length away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
