/* Lesson: b8-hopper-lamp — Bẫy đèn đếm rầy: đêm nào thì gieo lúa được? /
 * Counting planthoppers by lamp: when is it time to sow?
 * Bài mở rộng phần Quần thể sinh vật (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-dr-why: b8dr-c1 b8dr-p1 b8dr-p2 b8dr-p3 b8dr-a1
 * - b8-dr-act: b8dr-c2 b8dr-p4 b8dr-p5 b8dr-p6 b8dr-a2 b8dr-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-173.md):
 * - Khuyến nông và DVNN Cần Thơ (YouTube, id HujOdGq7Ky4) [xem, tiếng Việt]: lịch né rầy Đông Xuân 2026-2027,
 *   dự báo rầy rộ 3-13/11 và 28/11-8/12, khuyến cáo xuống giống 13-20/11 và 8-15/12, gieo đồng loạt, cách ly ít nhất 3 tuần.
 * - Lam et al. 2016 (eudl.eu/pdf/10.1007/978-3-319-46909-6_10) [trích]: Đồng bằng sông Cửu Long có hơn 340 bẫy đèn từ năm 2006.
 * - FAO Long An 2007 (africanagriculture.africa) [trích]: thử nghiệm xuống giống né rầy ở Long An.
 * - Đinh Văn Thành et al. (delphacid.s3.amazonaws.com/7315.pdf) [trích]: Long An 2006-2007: ruộng né rầy 1,7% bệnh vs ruộng thường 39,1%.
 * - Otuka 2013 (pmc.ncbi.nlm.nih.gov/articles/PMC3836001/) [trích]: vòng đời rầy nâu từ trứng tới trứng 26-30 ngày (~4 tuần).
 * - Fabian et al. 2024 (nature.com/articles/s41467-024-44785-3) & Yinuo Jiang (YouTube, id SMe4JDrDnTQ) [xem, tiếng Anh]:
 *   côn trùng bay gần đèn ban đêm hay bị rối hướng bay, lượn vòng quanh đèn (quay trên nhiều loài côn trùng khác).
 *
 * Quy ước số liệu & lưu ý: thí nghiệm quay phim rối hướng bay của Fabian 2024 thực hiện trên các loài côn trùng khác
 * nên bài viết cẩn trọng nói "côn trùng bay gần đèn hay bị rối đường bay"; lịch né rầy thay đổi theo từng vụ và địa phương;
 * mọi số liệu trong tình huống câu hỏi và Phòng thử ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b', POLE = '#92400e',
    BULB = '#facc15', GLOW = '#fef9c3', BASIN = '#cbd5e1',
    HOPPER = '#78350f', FIELD = '#e7cfa6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|đêm|con|ngày|tuần|phút|khóm|m|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (pm|am|nights?|days?|weeks?|min|hills?|m|sentences?)(?![a-z])/g, '$1\u00a0$2');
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

  function lampTrap(cx, yTop) {
    return '<line x1="' + cx + '" y1="' + yTop + '" x2="' + cx + '" y2="' + (yTop + 86) + '" stroke="' + POLE + '" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + (yTop + 6) + '" x2="' + (cx + 26) + '" y2="' + (yTop + 6) + '" stroke="' + POLE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + (cx + 26) + '" cy="' + (yTop + 20) + '" r="18" fill="' + GLOW + '"/>' +
      '<circle cx="' + (cx + 26) + '" cy="' + (yTop + 20) + '" r="8" fill="' + BULB + '" stroke="' + AMBER + '" stroke-width="1.5"/>' +
      '<polygon points="' + (cx + 4) + ',' + (yTop + 66) + ' ' + (cx + 48) + ',' + (yTop + 66) + ' ' +
      (cx + 40) + ',' + (yTop + 86) + ' ' + (cx + 12) + ',' + (yTop + 86) + '" fill="' + BASIN + '" stroke="' + SLATE + '" stroke-width="2"/>';
  }
  function hopper(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5" ry="3" fill="' + HOPPER + '"/>';
  }
  function ricePatch(x, y, w, tall) {
    var s = rect(x, y + 36, w, 18, FIELD, POLE, 1.5, 4);
    var hLine = tall ? 34 : 14;
    for (var i = 0; i < 4; i++) {
      var lx = x + 16 + i * Math.round((w - 32) / 3);
      s += '<line x1="' + lx + '" y1="' + (y + 36) + '" x2="' + lx + '" y2="' + (y + 36 - hLine) + '" stroke="' + GREEN + '" stroke-width="3.6" stroke-linecap="round"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    lampTrap(120, 20) +
    hopper(156, 36) + hopper(172, 48) + hopper(134, 52) +
    rect(224, 32, 106, 70, '#ffffff', SLATE, 2, 8) +
    same(277, 66, '13/11', BLUE, 22) +
    lab(200, 146, 'đếm rầy để chọn ngày gieo?', 'count hoppers to pick sow day?', RED, 22) +
    same(200, 194, '?', RED, 26),
    220
  );

  var figLampWave = card(
    lampTrap(46, 20) +
    hopper(84, 34) + hopper(98, 48) +
    go(122, 62, 162, 62, AMBER, 3) +
    rect(176, 86, 24, 22, BLUE, null, 0, 3) +
    rect(206, 66, 24, 42, BLUE, null, 0, 3) +
    rect(236, 32, 24, 76, AMBER, null, 0, 3) +
    rect(266, 54, 24, 54, BLUE, null, 0, 3) +
    rect(296, 80, 24, 28, BLUE, null, 0, 3) +
    lab(94, 146, 'rầy vào đèn', 'lamp catch', POLE, 22) +
    lab(266, 146, 'tăng rồi hạ', 'peak then fall', AMBER, 22),
    184
  );

  var figCycle = card(
    rect(6, 24, 116, 58, '#ffffff', BLUE, 1.8, 8) + lab(64, 48, '3–13/11', '3–13/11', AMBER, 22) +
    go(124, 53, 138, 53, GREEN, 3) +
    rect(140, 24, 134, 58, '#ffffff', GREEN, 1.8, 8) + lab(207, 48, '13–20/11', '13–20/11', GREEN, 22) +
    go(276, 53, 290, 53, BLUE, 3) +
    rect(292, 24, 102, 58, '#ffffff', SLATE, 1.8, 8) + lab(343, 48, '4 tuần', '4 wks', BLUE, 22) +
    lab(200, 122, 'vòng đời rầy: 26–30 ngày', 'life cycle: 26–30 days', INK, 22) +
    lab(200, 176, 'đồng loạt · trống ≥ 3 tuần', 'sow together · ≥ 3 wks', GREEN, 22),
    206
  );

  var figSummary = card(
    lampTrap(36, 20) +
    rect(140, 74, 20, 30, BLUE, null, 0, 3) +
    rect(166, 40, 20, 64, AMBER, null, 0, 3) +
    rect(192, 68, 20, 36, BLUE, null, 0, 3) +
    go(228, 64, 260, 64, GREEN, 3) +
    ricePatch(272, 50, 92, true) +
    path('M200,122 V226', '#cbd5e1', 2) +
    lab(100, 150, 'đèn báo đợt', 'lamp tracks', AMBER, 22) +
    lab(300, 150, '26–30 ngày', '26–30 days', BLUE, 22) +
    lab(100, 198, 'gieo sau đỉnh', 'sow post-peak', GREEN, 22) +
    lab(300, 198, 'đồng loạt', 'sow together', POLE, 22),
    236
  );

  var figC1 = card(
    ricePatch(44, 48, 120, false) +
    ricePatch(236, 48, 120, false) +
    hopper(270, 56) + hopper(298, 52) + hopper(324, 58) +
    lab(104, 140, 'ấp Trên: sau', 'Upper: after', GREEN, 22) +
    lab(296, 140, 'ấp Dưới: trước', 'Lower: before', AMBER, 22) +
    lab(200, 192, 'vì sao ấp Dưới bệnh nặng?', 'why is Lower hit harder?', RED, 22),
    226
  );

  var figC2 = card(
    lampTrap(72, 22) +
    ricePatch(228, 48, 118, true) +
    lab(104, 140, 'sổ bẫy đèn', 'lamp log', AMBER, 22) +
    lab(292, 140, 'đếm 20 khóm', '20 rice hills', GREEN, 22) +
    lab(200, 192, 'kiểm bằng cách nào chắc?', 'which check is reliable?', RED, 22),
    226
  );

  var figP1 = card(
    lampTrap(62, 22) +
    ricePatch(222, 48, 124, true) +
    hopper(252, 78) + hopper(272, 76) + hopper(292, 80) + hopper(312, 76) +
    lab(98, 140, 'đèn: gần 0', 'lamp: near 0', SLATE, 22) +
    lab(290, 140, 'gốc: rầy con', 'base: nymphs', HOPPER, 22) +
    lab(200, 192, 'vì sao 2 tuần nữa rộ?', 'why a wave in 2 weeks?', RED, 22),
    226
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Thắp thật nhiều bẫy đèn', 'Light lots of lamp traps', INK, 22) +
    lab(200, 102, 'giết sạch rầy, khỏi né!', 'to kill all, skip schedule!', BLUE, 22) +
    lab(200, 184, 'Bạn Khoa sai ở đâu?', 'Where is Khoa wrong?', RED, 22),
    224
  );

  var figP3 = card(
    ricePatch(32, 46, 94, false) +
    ricePatch(152, 46, 94, true) +
    ricePatch(272, 46, 94, false) +
    lab(200, 140, 'gieo rải rác suốt hai tháng', 'staggered over two months', AMBER, 22) +
    lab(200, 192, 'điều gì xảy ra ở lứa sau?', 'what happens next wave?', RED, 22),
    226
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Đỉnh: 10/11 · Gieo: 13/11', 'Peak: Nov 10 · Sow: Nov 13', INK, 22) +
    lab(200, 110, 'Đỉnh sau: 28 ngày nữa', 'Next peak: 28 days later', BLUE, 22) +
    lab(200, 194, 'lúa mấy ngày tuổi?', 'how old is the rice?', RED, 22),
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
      ['A', '3', '26'],
      ['B', '17', '6'],
      ['C', '4', '7'],
      ['D', '16', '21']
    ];
    var s = lab(50, 28, 'Đồng', 'Field', SLATE, 22) +
      lab(178, 28, 'Sau đỉnh', 'Post-peak', SLATE, 22) +
      lab(320, 28, 'Số ngày', 'Span', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 58, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-field="' + r[0] + '"') +
        same(50, y0 + 24, r[0], INK, 22) +
        same(178, y0 + 24, r[1], INK, 22) +
        same(320, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 354, '1–7 ngày · gieo ≤ 8 ngày?', '1–7 days · sow ≤ 8 days?', RED, 22), 394);
  })();

  var figA1 = card(
    lampTrap(54, 22) +
    '<circle cx="136" cy="36" r="14" fill="' + BULB + '" stroke="' + AMBER + '" stroke-width="2"/>' +
    lampTrap(270, 22) +
    lab(100, 140, 'Đông: tụt hẳn', 'East: way down', AMBER, 22) +
    lab(296, 140, 'Tây: đủ', 'West: full', BLUE, 22) +
    lab(200, 192, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    226
  );

  var figA2 = card(
    lampTrap(84, 22) +
    '<line x1="256" y1="22" x2="256" y2="108" stroke="' + POLE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="256" y1="28" x2="282" y2="28" stroke="' + POLE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="282" cy="42" r="18" fill="#ffffff" stroke="' + SLATE + '" stroke-width="1.5"/>' +
    '<circle cx="282" cy="42" r="8" fill="#f8fafc" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<polygon points="260,88 304,88 296,108 268,108" fill="' + BASIN + '" stroke="' + SLATE + '" stroke-width="2"/>' +
    lab(104, 140, 'đèn vàng', 'yellow lamp', AMBER, 22) +
    lab(288, 140, 'đèn trắng', 'white lamp', BLUE, 22) +
    lab(200, 192, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    226
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Tôi gieo sớm một mình', 'I will sow early alone', INK, 22) +
    lab(200, 104, 'cho bán lúa được giá!', 'to sell my harvest first!', INK, 22) +
    lab(200, 186, 'Con khuyên cậu Ba sao?', 'How do you advise Uncle Ba?', '#334155', 22),
    224
  );

  var altLamp = q('Minh hoạ bẫy đèn cọc nâu, bóng vàng trên chậu nước xám cùng biểu đồ số rầy vào đèn tăng rồi giảm.', 'Illustration of a brown-pole yellow light trap over a grey basin beside a rising-then-falling bar chart.');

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
    id: 'b8-hopper-lamp',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Quần thể sinh vật: sao cán bộ đứng đếm rầy dưới bẫy đèn rồi cả đồng mới chọn ngày gieo lúa?',
      'Populations extension: why do officers count planthoppers at a light trap before the whole field picks a sowing date?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('nhóm tuổi', 'age group'),
      q('quần xã', 'community'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('vòng đời', 'life cycle'),
      q('thiên địch', 'natural enemy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khuyến nông và DVNN Cần Thơ', verified: '2026-12-31', title: q('Lịch xuống giống né rầy ở Cần Thơ', 'Sowing calendar that dodges planthoppers, Can Tho (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=HujOdGq7Ky4' },
      { kind: 'video', lang: 'en', source: 'Yinuo Jiang', verified: '2026-12-31', title: q('Vì sao côn trùng lượn quanh đèn? (tiếng Anh)', 'Why are insects attracted to artificial light?'), url: 'https://www.youtube.com/watch?v=SMe4JDrDnTQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chập tối ở Phong Điền, Cần Thơ, bóng đèn nhỏ giữa đồng lúa sáng lên trên chậu nước. Cán bộ bảo vệ thực vật đứng đếm từng con rầy nâu nhỏ hơn hạt lúa rồi ghi sổ. Ông Sáu hỏi tối nay đã gieo lúa được chưa.',
          'At dusk in Phong Dien, Can Tho, a small bulb lights up over a water basin in the rice field. An officer counts brown planthoppers smaller than rice grains in a logbook. Grandpa Sau asks if it is time to sow.'
        ),
        prompt: q(
          'Đếm rầy dưới bóng đèn giúp ích gì cho chuyện chọn ngày gieo lúa?',
          'How does counting planthoppers under a lamp help pick the sowing date?'
        ),
        figure: { svg: figHook, alt: q('Bẫy đèn có rầy nâu bay quanh và tờ lịch ghi 13/11, hỏi đếm rầy giúp chọn ngày gieo ra sao.', 'Light trap with brown planthoppers beside a Nov 13 calendar, asking how counting helps pick sowing day.') },
        options: [
          { text: q('Ánh đèn làm hạt lúa giống nảy mầm nhanh hơn nên tối nào sáng đèn mới đem ra gieo', 'Lamp light makes rice seeds sprout faster, so farmers only sow on nights when the lamp is on') },
          { text: q('Số rầy vào đèn báo đợt rầy bay qua đỉnh, giúp cả đồng chọn ngày gieo né lứa rầy', 'Lamp counts show when a flight wave peaks, helping the field sow right after to dodge hoppers') },
          { text: q('Chỉ cần đếm đủ một đêm đèn sáng là biết chính xác toàn bộ sản lượng lúa cả vụ thu hoạch', 'Counting on one single lit night tells farmers the exact total rice yield for the whole harvest') }
        ],
        answer: 1,
        reveal: q(
          'Rầy nâu chích hút nhựa lúa và truyền bệnh vàng lùn, lùn xoắn lá. Theo dõi số rầy vào bẫy đèn mỗi đêm giúp biết đợt rầy bay vừa qua đỉnh lúc nào để cả cánh đồng chọn ngày gieo né rầy.',
          'Brown planthoppers suck rice sap and spread dwarf diseases. Logging nightly lamp counts shows when a flight wave peaks and drops, helping the whole field pick a sowing window that dodges hoppers.'
        )
      },

      explore: {
        intro: q(
          'Đêm mẫu giả sử: đèn thắp 19 tới 22 giờ giữa đồng trống, êm gió, không trăng, đếm 2 000 con rầy. Đoán trước rồi xem.',
          'Supposed baseline: lamp on 7 to 10 pm in an open field, calm, moonless, 2,000 planthoppers. Guess first.'
        ),
        widget: 'b8-hopper-lamp/lab',
        tasks: [
          { id: 'b8dr-t1', auto: true, text: q('Mở Đèn đếm được nhiều rầy hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer planthoppers at the lamp? Get 4 cases right on the first guess.') },
          { id: 'b8dr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8dr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: sổ bẫy đèn cho con biết điều gì về quần thể rầy ngoài đồng, và còn điều gì nó chưa cho biết?', 'Answer for yourself, then tick: what does the trap log tell you about the field population, and what can it not tell you?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bẫy đèn đo được đợt rầy bay?', 'Why does a light trap track flight waves?'),
            items: [
              { svg: figLampWave, alt: altLamp,
                text: q('Ban đêm, côn trùng bay gần đèn hay bị rối đường bay rồi lượn vòng và rơi xuống chậu nước.', 'At night, insects flying near a lamp often lose flight orientation, circle it, and drop into the basin.') },
              { svg: figLampWave, alt: altLamp,
                text: q('Đèn đặt giữa đồng gom mẫu từ **quần thể** rầy có cánh đang bay tìm ruộng lúa mới.', 'A field lamp samples the winged **population** of planthoppers flying out to find fresh rice.') },
              { svg: figLampWave, alt: altLamp,
                text: q('Số rầy vào đèn tăng lên đỉnh rồi giảm dần là tín hiệu đợt di cư ngoài đồng vừa đi qua.', 'Lamp counts rising to a peak then dropping signal that a migration wave has just passed.') },
              { svg: figLampWave, alt: altLamp,
                text: q('Từ năm 2006, Đồng bằng sông Cửu Long đã lập hơn 340 bẫy đèn để theo dõi **mật độ** rầy.', 'Since 2006, the Mekong Delta has run over 340 light traps to monitor planthopper **density**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rầy chích là cây chết ngay? Không: hại lớn nhất là bệnh vàng lùn, lùn xoắn lá do rầy truyền, vài tuần sau mới lộ.', 'Does a planthopper bite kill rice right away? No: the biggest harm is transmitted dwarf disease showing weeks later.') },
          {
            type: 'check',
            question: mc('b8dr-c1', 'explain',
              q('Giả sử hai ấp gieo cùng giống lúa: ấp Trên gieo 3 ngày sau đỉnh rầy, ấp Dưới gieo 12 ngày trước đỉnh. Ấp Dưới bệnh nặng hơn nhiều. Vì sao?',
                'Suppose two hamlets sow the same rice variety: Upper sows 3 days after peak flight, Lower 12 days before peak. Lower gets far more disease. Why?'),
              [
                [q('Lúa ở ấp Dưới bị nước ruộng cuốn trôi sạch phân bón nên không còn sức chống chọi với sâu bệnh', 'Running water washed all the fertilizer out of Lower field, so its rice had no strength to resist pests'),
                  q('Đề chỉ cho khác ngày gieo so với đỉnh rầy — lúc đợt rầy bay rộ, ruộng mỗi ấp đang ở trạng thái nào?', 'Only the sowing date relative to the peak differs—what stage was each hamlet’s rice at peak flight?')],
                [q('Lúc rầy bay rộ, ấp Dưới đang có mạ non dễ nhiễm bệnh, còn ấp Trên lúc ấy chưa có lúa', 'At peak flight, Lower had tender seedlings vulnerable to disease while Upper had no rice yet'),
                  q('Gieo sau đỉnh rầy giúp tránh đúng lúc lúa còn non mềm; ở Long An 2006–2007 ruộng né rầy chỉ 1,7% bệnh so với 39,1%.', 'Sowing after the peak keeps young seedlings out of the main wave; in Long An 2006–2007, dodged fields had 1.7% disease vs 39.1%.'), true],
                [q('Giống lúa trồng ở ấp Trên tự tiết ra mùi hăng làm đàn rầy nâu bay thẳng sang bên ấp Dưới', 'The rice variety in Upper hamlet gave off a strong smell that drove hoppers straight to Lower'),
                  q('Đề đã nêu hai ấp gieo cùng một giống lúa. Vậy vào đêm rầy bay rộ, ruộng mỗi ấp trông ra sao?', 'The two hamlets sowed the same variety. So what did each field look like on the peak night?')],
                [q('Cán bộ ở ấp Trên đặt bóng đèn sáng hơn nên thu hút hết sạch rầy trên trời không cho đậu', 'Officers in Upper hamlet used a brighter bulb that pulled every hopper out of the sky'),
                  q('Một bóng đèn nhỏ gom được bao nhiêu phần đàn rầy của cả vùng? Con đọc lại xem hai ấp khác nhau ở điều gì.', 'How much of a whole region of hoppers can one small lamp collect? Reread: what differs between the hamlets?')]
              ],
              q('Vào đêm rầy bay rộ, ruộng ấp Dưới đang có mạ non nên rầy tập trung chích hút và truyền bệnh nặng, còn ấp Trên chưa gieo. Thực tế Long An 2006–2007: ruộng né rầy chỉ 1,7% bệnh so với 39,1% ở ruộng thường.',
                'At peak flight, Lower hamlet had young seedlings that attracted hoppers and caught disease, while Upper had not sown yet. In Long An 2006–2007 trials, dodged fields had 1.7% disease vs 39.1% normally.'),
              { svg: figC1, alt: q('Ruộng ấp Trên gieo sau đỉnh và ruộng ấp Dưới gieo trước đỉnh có rầy đậu, hỏi vì sao ấp Dưới bệnh nặng.', 'Upper field sown after peak vs Lower field sown before peak with hoppers, asking why Lower has more disease.') })
          },
          {
            type: 'chain',
            title: q('Vòng đời rầy và lịch xuống giống né rầy', 'Planthopper life cycle and the dodge-hopper schedule'),
            items: [
              { svg: figCycle, alt: q('Lịch Cần Thơ: rầy rộ 3–13/11, gieo 13–20/11, vòng đời 26–30 ngày, gieo đồng loạt và cách ly ít nhất 3 tuần.', 'Can Tho schedule: flight Nov 3–13, sow Nov 13–20, 26–30 day cycle, sow together, fallow at least 3 weeks.'),
                text: q('**Vòng đời** rầy nâu từ trứng tới trứng dài 26 tới 30 ngày, gần bốn tuần một đợt bay.', 'The brown planthopper **life cycle** from egg to egg lasts 26 to 30 days, nearly four weeks per wave.') },
              { svg: figCycle, alt: altLamp,
                text: q('Cần Thơ dự báo rầy rộ 3–13/11 nên khuyên gieo 13–20/11, đồng loạt và đất trống ít nhất 3 tuần.', 'Can Tho forecasts flight Nov 3–13 and advises sowing Nov 13–20 together after 3 fallow weeks.') },
              { svg: figCycle, alt: altLamp,
                text: q('Nhiệt độ, mưa, trăng và **thiên địch** trong **quần xã** là những **nhân tố sinh thái** ảnh hưởng số rầy.', 'Weather, moonlight, and **natural enemies** in the **community** are **ecological factors** shaping counts.') },
              { svg: figCycle, alt: altLamp,
                text: q('Vì vậy lịch né rầy mỗi vụ được cập nhật liên tục theo sổ đèn và điều tra đồng ruộng.', 'So each season’s sowing calendar is updated continuously from trap logs and field checks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Côn trùng thích đèn vì ấm? Không: ánh đèn ban đêm làm chúng rối hướng bay nên cứ lượn vòng quanh bóng đèn.', 'Do insects love lamps for warmth? No: night lights disrupt their flight orientation so they keep circling the bulb.') },
          {
            type: 'check',
            question: mc('b8dr-c2', 'real-world',
              q('Giả sử muốn kiểm xem số rầy vào bẫy đèn có thật sự phản ánh rầy ngoài ruộng không. Cách kiểm nào chắc nhất?',
                'Suppose you want to check whether lamp counts truly reflect planthoppers in the field. Which method is most reliable?'),
              [
                [q('Đếm cả bẫy đèn lẫn 20 khóm lúa ngoài ruộng mỗi ngày suốt 30 ngày rồi so đường tăng giảm', 'Count both the light trap and 20 field rice hills daily for 30 days and compare their curves'),
                  q('Theo dõi song song đèn và ruộng nhiều ngày liên tiếp mới thấy hai đường tăng giảm có khớp nhau không.', 'Tracking both trap and field daily for a month directly tests whether their trends move together.'), true],
                [q('Chỉ đứng đếm đúng một tối trời trong ở bẫy đèn rồi suy ra lượng rầy của cả cánh đồng', 'Count at the light trap on just one clear night and estimate the entire field from that single number'),
                  q('Một đêm đơn lẻ không có số đếm ngoài ruộng để đối chiếu thì làm sao kiểm được độ khớp?', 'Without field counts or multiple nights to compare, how could one trap count prove a match?')],
                [q('Đem bẫy đèn đặt ở xã này còn việc đếm khóm lúa ngoài ruộng thì làm ở tận xã bên cạnh', 'Place the light trap in this commune while counting rice hills out in a neighboring commune'),
                  q('Hai nơi khác nhau có thể có lịch gieo và mật độ rầy khác hẳn — có so trực tiếp được không?', 'Different communes may have different rice stages and hopper numbers—is that a fair comparison?')],
                [q('Chỉ hỏi thăm vài người đi ngang bờ ruộng xem năm nay họ thấy rầy nhiều hay ít hơn năm ngoái', 'Just ask a few passersby on the levee whether hoppers look heavier or lighter than last year'),
                  q('Cảm giác chung chung không có số đo theo ngày thì có kiểm chứng được sổ bẫy đèn không?', 'Can casual impressions without daily counts verify whether the light-trap log matches the field?')]
              ],
              q('Muốn biết số rầy ở đèn có phản ánh rầy ngoài ruộng hay không, phải đếm song song cả bẫy đèn lẫn 20 khóm lúa trên cùng cánh đồng trong nhiều ngày (như 30 ngày) rồi so hai đường tăng giảm.',
                'To verify whether trap counts mirror field density, count both the light trap and 20 rice hills in the same field daily over 30 days and compare their rise-and-fall curves.'),
              { svg: figC2, alt: q('Sổ bẫy đèn bên trái và 20 khóm lúa ngoài ruộng bên phải, hỏi cách kiểm nào chắc nhất.', 'Light-trap log on left and 20 rice hills on right, asking which check is most reliable.') })
          },
          { type: 'callout', kind: 'warning', text: q('Bẫy đèn có điện và chậu nước, người lớn mới bật hay di chuyển; con đứng xa, không thò tay vô chậu; trời giông sét không ra đồng.', 'Light traps use electricity and water—only adults switch or move them; stand back, never touch the basin; stay off fields in storms or lightning.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đèn báo đợt bay, vòng đời 26–30 ngày, gieo sau đỉnh, cả đồng gieo đồng loạt.', 'Summary of four points: lamp tracks wave, 26–30 day cycle, sow after peak, sow together.') },
        keyPoints: [
          { svg: figLampWave, alt: altLamp,
            text: q('Số rầy vào đèn tăng rồi hạ báo đợt bay vừa qua đỉnh.', 'Lamp counts rising then falling signal a flight wave passed peak.') },
          { svg: figCycle, alt: altLamp,
            text: q('Vòng đời rầy nâu dài 26–30 ngày, gần bốn tuần một lứa.', 'The planthopper life cycle lasts 26–30 days, nearly four weeks.') },
          { svg: figCycle, alt: altLamp,
            text: q('Gieo sau đỉnh giúp mạ né bệnh nặng (1,7% so với 39,1%).', 'Sowing post-peak cuts seedling disease sharply (1.7% vs 39.1%).') },
          { svg: figCycle, alt: altLamp,
            text: q('Cả đồng gieo đồng loạt, để đất trống ít nhất 3 tuần.', 'The whole field sows together after at least 3 fallow weeks.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể và quần xã: mật độ, nhóm tuổi quần thể và thiên địch.', 'Links to Populations and communities: density, age groups, and natural enemies.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: chuỗi thức ăn trên ruộng lúa và giữ cân bằng.', 'Links to Ecosystems: rice-field food chains and keeping balance.') }
        ]
      },

      practice: {
        questions: [
          mc('b8dr-p1', 'connect',
            q('Nối bài Quần thể: giả sử bẫy đèn hôm nay gần bằng không, nhưng vạch gốc lúa thấy dày đặc rầy con chưa mọc cánh. Vì sao cán bộ báo sắp có đợt bay sau khoảng 2 tuần?',
              'Link to Populations: suppose the lamp reads near zero today, yet rice bases swarm with wingless nymphs. Why does the officer warn of a flight wave in about 2 weeks?'),
            [
              [q('Đàn rầy con chưa mọc cánh đó sẽ lập tức bay hết vào bẫy đèn ngay trong tối hôm nay', 'Those wingless nymphs will immediately fly straight into the light trap later tonight'),
                q('Rầy con chưa có cánh thì tối nay chúng có bay lên đèn được không, hay cần thời gian lớn lên?', 'Can wingless nymphs fly to the lamp tonight, or do they need time to mature first?')],
              [q('Bẫy đèn hôm nay chắc chắn bị hỏng bóng nên không đếm được đàn rầy trưởng thành đang bay', 'The light trap bulb must be broken today, missing adult planthoppers already in flight'),
                q('Đề cho thấy gốc lúa dày đặc rầy con chưa có cánh — nhóm tuổi này liên quan gì tới đợt bay sau 2 tuần?', 'Rice bases are packed with wingless nymphs—how does that age group explain a wave in 2 weeks?')],
              [q('Quần thể đang có rất đông nhóm tuổi non; khoảng 2 tuần nữa chúng trưởng thành, mọc cánh rộ', 'The population is heavy in the young age group; in about 2 weeks they mature and grow wings'),
                q('Đông rầy non ở nhóm tuổi trước sinh sản báo trước chúng sẽ cùng lớn lên và mọc cánh thành đợt bay rộ.', 'A large young age group means many individuals will mature and grow wings together in about 2 weeks.'), true],
              [q('Số rầy con ngoài ruộng nhiều chứng tỏ quần thể đang già đi và sắp tự tan rã hết trong tháng tới', 'So many nymphs in the field prove the population is ageing and will collapse on its own next month'),
                q('Rầy con thuộc nhóm tuổi non hay già — khi nhóm này lớn lên thì mật độ rầy có cánh tăng hay giảm?', 'Are nymphs young or old—when they mature, will winged planthoppers rise or fall?')]
            ],
            q('Rầy con chưa có cánh nên chưa bay vào đèn. Quần thể có rất đông nhóm tuổi non báo trước khoảng 2 tuần nữa chúng sẽ đồng loạt trưởng thành, mọc cánh và tạo đợt di cư mạnh.',
              'Wingless nymphs cannot reach the lamp yet. A huge young age group signals that in about 2 weeks they will mature together, grow wings, and launch a major flight wave.'),
            { svg: figP1, alt: q('Bẫy đèn gần 0 con bên trái và gốc lúa dày rầy con bên phải, hỏi vì sao 2 tuần nữa rộ.', 'Lamp near zero on left vs rice base packed with nymphs on right, asking why a wave arrives in 2 weeks.') }),
          mc('b8dr-p2', 'find-error',
            q('Bạn Khoa nói: "Chỉ cần thắp thật nhiều bẫy đèn ngoài đồng để giết sạch rầy, khỏi phải chờ lịch gieo né rầy." Khoa sai ở đâu?',
              'Khoa says: "Just light lots of lamp traps in the field to kill every planthopper and skip the sowing calendar." Where is Khoa wrong?'),
            [
              [q('Bẫy đèn chỉ thu hút rầy vào ban ngày còn ban đêm rầy ngủ hết nên không bắt được con nào', 'Light traps only attract hoppers by day while hoppers sleep at night so none get caught'),
                q('Cán bộ đếm rầy lúc mấy giờ trong bài này? Điều đó có khớp với câu con chọn không?', 'At what hours do the officers count in this lesson? Does that fit the answer you picked?')],
              [q('Thắp nhiều bẫy đèn sẽ làm hạt lúa mới gieo bị cháy khô hết trước khi kịp mọc mầm xanh', 'Lighting many traps will scorch newly sown rice seeds dry before they can sprout green shoots'),
                q('Bóng đèn treo trên chậu nước có đủ nóng để làm khô hạt ngoài ruộng không? Con nghĩ lại xem đèn gom được những con nào.', 'Is a lamp above a basin hot enough to dry seeds in the field? Think again about which insects it collects.')],
              [q('Bẫy đèn hoàn toàn không bắt được con rầy nâu nào mà chỉ bắt nhầm mỗi bướm đêm thôi', 'Light traps catch zero brown planthoppers at all and only ever trap night moths by mistake'),
                q('Nếu không bắt được con rầy nào thì cán bộ lấy số đâu mà ghi sổ mỗi đêm?', 'If it caught no hoppers at all, where would the nightly numbers in the log come from?')],
              [q('Đèn chỉ gom một phần rầy có cánh để báo đợt bay, không diệt được trứng, rầy non và cả quần thể', 'Lamps sample only some winged hoppers to track waves; they cannot kill eggs, nymphs, or the whole pest'),
                q('Bẫy đèn dùng để theo dõi đợt bay, không diệt sạch trứng hay rầy non và còn hại thiên địch nếu thắp tràn lan.', 'Light traps monitor flight waves—they miss eggs and nymphs and can even harm natural enemies if overused.'), true]
            ],
            q('Bẫy đèn chỉ thu một phần nhỏ rầy có cánh để dự báo đợt bay, không tiêu diệt được trứng, rầy non chưa cánh hay toàn bộ quần thể rầy, lại có thể kéo chết nhiều thiên địch. Vì vậy vẫn phải gieo đúng lịch né rầy.',
              'Light traps only sample a fraction of winged adults to forecast waves; they cannot wipe out eggs, wingless nymphs, or the whole population, and overuse harms natural enemies. The sowing calendar remains essential.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khoa đòi thắp nhiều bẫy đèn giết sạch rầy để khỏi theo lịch, hỏi Khoa sai ở đâu.', 'Box quoting Khoa wanting many lamp traps to kill all hoppers and skip the calendar, asking where he is wrong.') }),
          mc('b8dr-p3', 'what-if',
            q('Giả sử cả cánh đồng không gieo đồng loạt mà nhà gieo trước, nhà gieo sau rải rác suốt hai tháng. Chuyện gì xảy ra ở lứa rầy kế?',
              'Suppose the field does not sow together, and farms sow staggered across two months. What happens in the next hopper wave?'),
            [
              [q('Lứa rầy kế luôn tìm thấy ruộng lúa non để đậu, đẻ trứng nối tiếp nên rất khó cắt vòng đời', 'The next wave always finds young rice to land and breed on, making it hard to break the cycle'),
                q('Gieo rải rác tạo "cầu nối" thức ăn liên tục cho rầy di chuyển từ ruộng già sang ruộng non kế bên.', 'Staggered sowing creates a continuous bridge of young rice, letting hoppers hop from field to field.'), true],
              [q('Đàn rầy nâu sẽ bị rối loạn vì ruộng chỗ cao chỗ thấp nên tự bỏ đi sang tỉnh khác sinh sống', 'Brown planthoppers get confused by uneven rice heights and leave for another province on their own'),
                q('Rầy nâu thích nguồn thức ăn non nối tiếp hay bị rối vì ruộng khác tuổi nhau?', 'Does a steady supply of young rice drive hoppers away, or help them keep breeding?')],
              [q('Những ruộng gieo sau cùng sẽ hoàn toàn sạch rầy vì đàn rầy đã ở yên hết bên ruộng gieo sớm', 'The latest-sown fields stay completely pest-free because hoppers stay put in the earliest fields'),
                q('Khi lúa ruộng sớm đã già và lứa rầy mới mọc cánh, chúng sẽ bay sang ruộng nào kế bên?', 'When early rice hardens and the next winged wave emerges, which nearby fields will they fly to?')],
              [q('Vòng đời rầy nâu sẽ tự kéo dài thành sáu tháng nên không còn kịp gây hại trong cùng vụ lúa', 'The planthopper life cycle stretches to six months so it can no longer harm the same crop'),
                q('Lịch gieo rải rác có làm đổi vòng đời sinh học 26–30 ngày của rầy nâu không?', 'Does staggered sowing change the planthopper’s 26–30 day biological life cycle?')]
            ],
            q('Khi gieo rải rác suốt hai tháng, lứa rầy kế mọc cánh luôn có sẵn ruộng lúa non kế bên để đáp xuống chích hút và sinh sản nối tiếp, nên không cắt được vòng đời rầy.',
              'When sowing drags across two months, each emerging winged wave always finds fresh young rice nearby to feed and breed on, preventing farmers from breaking the pest cycle.'),
            { svg: figP3, alt: q('Ba thửa ruộng cao thấp khác nhau vì gieo rải rác hai tháng, hỏi chuyện gì xảy ra ở lứa rầy kế.', 'Three uneven rice plots staggered over two months, asking what happens in the next hopper wave.') }),
          {
            id: 'b8dr-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử đỉnh rầy bay rơi vào đêm 10/11, ông Sáu gieo lúa ngày 13/11 và lứa rầy kế đạt đỉnh sau đêm đỉnh trước 28 ngày. Tới đỉnh rầy kế, lúa ông Sáu được mấy ngày tuổi?',
              'Suppose the flight peak falls on 10/11, Grandpa Sau sows on 13/11, and the next wave peaks 28 days after the previous peak. How many days old is his rice at the next peak?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi đỉnh rầy 10/11, gieo 13/11, đỉnh sau cách 28 ngày, hỏi lúa mấy ngày tuổi.', 'Box showing peak Nov 10, sow Nov 13, next peak 28 days later, asking how old the rice is.') },
            answer: 25, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 28, feedback: q('28 ngày là khoảng cách giữa hai đỉnh rầy — ông Sáu gieo sau đỉnh đầu mấy ngày nên tuổi lúa phải ít hơn?', '28 days is the gap between the two peaks—since he sowed after the first peak, is the rice younger?') },
              { value: 31, feedback: q('Con đã cộng thêm phần gieo muộn thay vì trừ đi — gieo sau đỉnh thì tới đỉnh sau cây lúa ít ngày tuổi hơn chứ?', 'You added the late-sowing gap instead of subtracting—sowing later makes the rice younger at the next peak?') },
              { value: 15, feedback: q('Con đã lấy 28 trừ thẳng ngày 13 — trước hết hãy tìm ông Sáu gieo sau đêm đỉnh đầu (10/11) bao nhiêu ngày?', 'You subtracted 13 directly from 28—first find how many days after the Nov 10 peak he sowed?') }
            ],
            wrongFeedback: q('Con vẽ một trục ngày, chấm ba mốc: đêm đỉnh đầu, ngày gieo, đêm đỉnh kế. Tuổi lúa là đoạn nào trên trục?', 'Draw a day line with three marks: first peak, sowing day, next peak. Which stretch is the age of the rice?'),
            hint: q('Tuổi lúa bắt đầu đếm từ ngày nào, và 28 ngày kia bắt đầu đếm từ ngày nào?', 'From which day do you count the age of the rice, and from which day do you count the 28 days?'),
            explain: q('Ông Sáu gieo sau đỉnh rầy: 13 − 10 = 3 ngày. Tới đỉnh rầy kế sau 28 ngày, tuổi lúa là: 28 − 3 = 25 ngày.',
              'Grandpa Sau sowed 13 − 10 = 3 days after the peak. When the next peak arrives 28 days later, the rice is 28 − 3 = 25 days old.')
          },
          {
            id: 'b8dr-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm một vụ lúa né rầy trên cánh đồng.',
              'Put the 5 stages of running a dodge-hopper rice season in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Cày ải để đất trống ba tuần', 'Plow and leave the field fallow three weeks') },
              { text: q('Thắp đèn và đếm rầy mỗi đêm', 'Run the light trap and count hoppers nightly') },
              { text: q('Số rầy lên tới đỉnh rồi giảm', 'Lamp counts rise to a peak then drop') },
              { text: q('Cả cánh đồng cùng gieo trong ít ngày', 'The whole field sows together in a few days') },
              { text: q('Lứa rầy kế bay tới lúc lúa đã cứng cây', 'The next wave arrives when rice is already sturdy') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cày ải để đất trống ba tuần -> thắp đèn đếm rầy mỗi đêm -> số rầy lên đỉnh rồi giảm -> cả cánh đồng gieo đồng loạt -> lứa rầy kế tới khi lúa đã cứng cây.',
              'Leave field fallow three weeks -> count at lamp nightly -> counts peak and drop -> whole field sows together -> next wave hits sturdy rice.')
          },
          mc('b8dr-p6', 'real-world',
            q('Bảng bốn cánh đồng giả sử: yêu cầu bắt đầu gieo sau đỉnh rầy 1 tới 7 ngày và gieo xong cả đồng trong tối đa 8 ngày. Chọn cánh đồng nào?',
              'Table of four supposed fields: start sowing 1 to 7 days after peak flight and finish the whole field within 8 days. Which field?'),
            [
              [q('Đồng A, vì bắt đầu gieo sau đỉnh 3 ngày, rất sát với ngày khuyến cáo của trạm', 'Field A, because it starts sowing 3 days after the peak, very close to the advised date'),
                q('Đồng A bắt đầu sau 3 ngày là đạt, nhưng kéo dài 26 ngày có đạt mức tối đa 8 ngày không?', 'Field A passes the start rule, yet does a 26-day sowing span fit within 8 days?')],
              [q('Đồng B, vì cả đồng gieo xong rất gọn chỉ trong 6 ngày là nhanh nhất bảng', 'Field B, because finishing the entire field in just 6 days is the fastest in the table'),
                q('Đồng B gieo gọn 6 ngày là đạt, nhưng bắt đầu sau đỉnh tới 17 ngày có nằm trong 1–7 ngày không?', 'Field B passes the 8-day span, yet does starting 17 days after peak fit 1–7 days?')],
              [q('Đồng C, vì bắt đầu gieo sau đỉnh 4 ngày và gieo xong cả đồng trong 7 ngày', 'Field C, because it starts sowing 4 days after peak and finishes in 7 days'),
                q('Đồng C đạt cả hai điều kiện: sau đỉnh 4 ngày (trong 1–7 ngày) và gieo gọn 7 ngày (≤ 8 ngày).', 'Field C meets both rules: 4 days after peak (within 1–7) and finished in 7 days (≤ 8).'), true],
              [q('Đồng D, vì bắt đầu gieo sau đỉnh 16 ngày và kéo dài cả đồng tới 21 ngày', 'Field D, because it starts 16 days after peak and spreads sowing across 21 days'),
                q('So cả 16 ngày và 21 ngày của Đồng D với điều kiện 1–7 ngày và ≤ 8 ngày xem có đạt mục nào không?', 'Check 16 days and 21 days for Field D against 1–7 days and ≤ 8 days—does either pass?')]
            ],
            q('Chỉ Đồng C đạt cả hai điều kiện: bắt đầu sau đỉnh 4 ngày (trong 1–7 ngày) và gieo xong trong 7 ngày (≤ 8 ngày). Đồng A gieo quá dài (26 ngày), Đồng B gieo quá trễ (17 ngày), Đồng D không đạt cả hai.',
              'Only Field C meets both rules: starts 4 days after peak (within 1–7) and finishes in 7 days (≤ 8). Field A drags too long (26), B starts too late (17), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cánh đồng giả sử: A 3 và 26 ngày; B 17 và 6 ngày; C 4 và 7 ngày; D 16 và 21 ngày.', 'Table of four supposed fields: A 3 and 26 days; B 17 and 6 days; C 4 and 7 days; D 16 and 21 days.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài đồng: bẫy đèn Đông tụt số đột ngột, so bóng đèn vàng với trắng ở sân nhà và lời cậu Ba muốn gieo sớm một mình.',
          'Three supposed field cases: a sudden drop at the East trap, comparing yellow vs white bulbs in the yard, and Uncle Ba wanting to sow early alone.'
        ),
        questions: [
          mc('b8dr-a1', 'real-world',
            q('Giả sử hai bẫy đèn Đông và Tây vốn đếm ngang nhau; ba đêm nay đèn Đông chỉ bằng một phần tư đèn Tây từ khi dựng dãy đèn đường sáng rực sát bên. Nghi gì, kiểm sao?',
              'Suppose East and West traps usually match; for three nights East dropped to a quarter of West right after bright streetlights went up beside it. Suspect and test?'),
            [
              [q('Nghi rầy bên Đông tự chết hết vì gió; cứ giữ nguyên vị trí đèn và báo bên Đông đã an toàn', 'Suspect hoppers in the East all died from wind; keep the trap there and declare East safe'),
                q('Rầy chết hết vì gió thì bẫy bên Tây có còn đếm được như cũ không? Quanh bẫy Đông vừa có gì mới?', 'If wind killed the hoppers, would the West trap still count as before? What is new around the East trap?')],
              [q('Nghi đèn đường kéo rầy tản bớt làm số đếm sai; thử tắt đèn đường vài đêm hoặc dời bẫy ra xa rồi đếm lại', 'Suspect streetlights draw hoppers away, skewing counts; turn them off a few nights or move the trap and recount'),
                q('Ánh sáng mạnh ở gần chia bớt côn trùng bay tới bẫy; tắt đèn đường vài đêm hoặc dời bẫy ra xa sẽ kiểm rõ.', 'Nearby bright lights pull insects away from the trap; turning them off or moving the trap tests this directly.'), true],
              [q('Nghi bóng đèn bên Tây đột nhiên sáng gấp bốn lần; tháo luôn bẫy đèn bên Tây khỏi đếm nữa', 'Suspect the West bulb suddenly grew four times brighter; remove the West trap and stop counting it'),
                q('Thay đổi mới xuất hiện nằm bên bẫy Đông hay bẫy Tây — bỏ bẫy Tây có giải thích được dãy đèn đường không?', 'Did the new change appear beside East or West—would removing West test the streetlight effect?')],
              [q('Nghi chậu nước bên Đông bị bốc hơi làm rầy bay ra ngoài; đổ thêm thật nhiều nước nóng vào chậu', 'Suspect East’s water evaporated so hoppers flew out; pour lots of hot water into the basin'),
                q('Chậu nước vốn đã có nước giữ rầy — nhân tố mới dựng sát bẫy Đông trong 3 đêm qua là gì?', 'The basin already holds water—what new factor appeared right beside the East trap 3 nights ago?')]
            ],
            q('Nghi dãy đèn đường sáng rực hút bớt rầy khiến số đếm ở bẫy Đông giảm giả chứ không phải rầy ngoài ruộng ít đi. Kiểm bằng cách tạm tắt đèn đường vài đêm (hoặc dời bẫy ra xa) rồi đếm so lại cả hai bẫy.',
              'Suspect the bright streetlights draw insects away, lowering East’s count artificially rather than field density. Test by turning the streetlights off a few nights or moving the trap away and recounting both.'),
            { svg: figA1, alt: q('Bẫy đèn Đông có đèn đường sáng sát bên đếm 1/4, bẫy Tây đếm đủ, hỏi nghi gì và kiểm sao.', 'East trap beside a bright streetlight at 1/4 vs West trap full, asking what to suspect and test.') }),
          mc('b8dr-a2', 'real-world',
            q('Giả sử nhóm con muốn biết đèn vàng hay đèn trắng hút nhiều côn trùng hơn ở sân nhà. So sao cho công bằng và an toàn?',
              'Suppose your group wants to test whether a yellow or white bulb attracts more insects in the yard. How do you compare fairly and safely?'),
            [
              [q('Bật đèn vàng tối nay còn đèn trắng bật tối mai, mỗi tối đếm một lần rồi kết luận ngay', 'Run the yellow bulb tonight and the white bulb tomorrow night, count once each, and conclude'),
                q('Hai tối khác nhau có thể khác gió, mưa hay ánh trăng — so khác đêm như vậy có công bằng không?', 'Two different nights may differ in wind, rain, or moonlight—is comparing across separate nights fair?')],
              [q('Dùng bóng trắng công suất lớn gấp đôi bóng vàng để nhìn côn trùng bay quanh cho rõ hơn', 'Use a white bulb twice as bright as the yellow bulb so circling insects are easier to see'),
                q('Đổi cả độ sáng lẫn màu đèn thì sao biết chênh lệch là do màu ánh sáng hay do độ sáng?', 'Changing both brightness and colour mixes up which factor caused the difference.')],
              [q('Treo hai bóng sát nhau cách một gang tay và để các bạn nhỏ tự cắm điện, tự vớt chậu nước', 'Hang both bulbs a handspan apart and let children plug in the cords and scoop the basins'),
                q('Treo sát nhau ánh sáng trộn lẫn, và học sinh có được tự cắm điện hay thò tay vào chậu nước không?', 'Hanging bulbs right next to each other blends light, and should children handle plugs or trap basins?')],
              [q('Cùng độ sáng, chậu, độ cao, đặt cách xa, bật cùng giờ, đổi chỗ qua nhiều đêm, người lớn bật điện', 'Same brightness, basin, height, spaced apart, same hours, swap spots over nights, adults handle power'),
                q('Giữ giống độ sáng, chậu, độ cao, giờ bật, đổi vị trí nhiều đêm và người lớn phụ trách điện là công bằng, an toàn.', 'Matching brightness, basin, height, and hours while swapping spots over several nights with adult wiring is fair and safe.'), true]
            ],
            q('Dùng hai bóng cùng độ sáng, cùng cỡ chậu và độ cao, đặt đủ xa nhau, bật cùng khung giờ, đổi vị trí hai bóng qua nhiều đêm để loại sai lệch chỗ đặt, và để người lớn phụ trách điện và chậu nước.',
              'Match brightness, basin size, and height, space the lamps apart, run the same hours, swap positions across several nights, and let adults handle all wiring and basins.'),
            { svg: figA2, alt: q('Bẫy đèn vàng bên trái và bẫy đèn trắng bên phải, hỏi so sao cho công bằng và an toàn.', 'Yellow lamp trap on left vs white lamp trap on right, asking how to compare fairly and safely.') }),
          {
            id: 'b8dr-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Cậu Ba nói: "Tôi gieo sớm một mình trước cả đồng cho bán lúa được giá!" Con khuyên cậu Ba thế nào?',
              'Uncle Ba says: "I will sow early on my own ahead of the whole field to sell first!" How do you advise him?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời cậu Ba muốn gieo sớm một mình, hỏi con khuyên sao.', 'Neutral frame quoting Uncle Ba wanting to sow early alone, asking how you advise him.') },
            points: [
              q('Gieo sớm một mình làm mạ non thành đích cho rầy cả vùng dồn tới.', 'Sowing early alone makes your young seedlings a magnet for hoppers across the area.'),
              q('Nên xem lịch khuyến nông và sổ bẫy đèn chờ qua đỉnh rầy rồi mới gieo.', 'Check the extension calendar and trap log to wait until the peak passes.'),
              q('Gieo đồng loạt cùng cả cánh đồng giúp cắt vòng đời và giảm bệnh.', 'Sowing together with the whole field helps break the cycle and cut disease.')
            ],
            model: q(
              'Khoan gieo cậu Ba ơi! Gieo sớm một mình thì cả đồng đang trống, rầy nâu sẽ dồn hết vào ruộng mạ non nhà mình gây bệnh vàng lùn, lùn xoắn lá. Cậu xem sổ bẫy đèn và lịch khuyến nông, đợi qua đỉnh rầy rồi gieo đồng loạt cùng bà con cho chắc ăn nhé.',
              'Hold off, Uncle Ba! If you sow early alone while nearby fields sit empty, planthoppers will crowd into your young seedlings and spread dwarf disease. Check the trap log and sowing calendar, wait past the peak, and sow together with everyone.'
            ),
            explain: q('Lời khuyên tốt nêu đủ ba ý: gieo sớm một mình kéo rầy cả vùng dồn về lúa non; cần xem sổ bẫy đèn và lịch né rầy; gieo đồng loạt cùng cả cánh đồng để giảm bệnh.',
              'A strong reply covers three points: sowing early alone draws hoppers to young rice, check trap logs and the sowing calendar, and sow synchronously with the whole field.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (có người lớn đi cùng): ba tối liền, đứng cách bóng đèn hiên nhà ít nhất 2 m trong 5 phút lúc 19 giờ và 21 giờ; đếm số côn trùng bay quanh đèn, ghi thêm trời mưa hay khô, có trăng hay không; vẽ biểu đồ cột 6 lần đếm rồi viết 2 câu giải thích vì sao đếm một lần không đủ.',
          'At-home task (with an adult): for three nights in a row, stand at least 2 m from a porch light for 5 minutes at 7 pm and 9 pm; count circling insects, note rain or dry and moon or no moon; draw a bar chart of the 6 counts and write 2 sentences on why one count is not enough.'
        )
      },

      review: {
        cards: [
          { id: 'b8dr-r1', front: q('Vì sao bẫy đèn giúp theo dõi được đợt rầy nâu di cư?', 'Why does a light trap help track brown planthopper migration waves?'),
            back: q('Ban đêm côn trùng gần đèn hay bị rối đường bay rồi rơi vào chậu nước; số rầy đếm tăng tới đỉnh rồi hạ cho thấy đợt bay vừa qua.', 'At night insects near lamps often lose flight orientation and drop into the basin; counts rising to a peak then falling show a wave just passed.') },
          { id: 'b8dr-r2', front: q('Vòng đời rầy nâu dài bao lâu và mỗi đợt bay cách nhau khoảng mấy tuần?', 'How long is the brown planthopper life cycle and how far apart are flight waves?'),
            back: q('Vòng đời từ trứng tới trứng dài 26 tới 30 ngày, tức gần 4 tuần lại có một đợt rầy mọc cánh bay rộ.', 'Egg-to-egg life cycle takes 26 to 30 days, so winged flight waves arrive roughly every 4 weeks.') },
          { id: 'b8dr-r3', front: q('Vì sao nên gieo lúa ngay sau đỉnh rầy chứ không gieo trước đỉnh?', 'Why should rice be sown right after the flight peak rather than before it?'),
            back: q('Gieo sau đỉnh giúp tránh lúc rầy bay rộ chích hút và truyền bệnh vàng lùn, lùn xoắn lá vào mạ non; tới lứa sau lúa đã cứng cây hơn.', 'Sowing after the peak keeps young seedlings out of heavy migration and dwarf-disease spread; by the next wave rice is sturdier.') },
          { id: 'b8dr-r4', front: q('Vì sao cả cánh đồng cần gieo đồng loạt và để đất trống ít nhất 3 tuần giữa hai vụ?', 'Why must the whole field sow together and stay fallow at least 3 weeks between crops?'),
            back: q('Để cắt nguồn thức ăn liên tục cho rầy nâu; nếu gieo rải rác thì lứa rầy mới luôn có lúa non để đậu và sinh sản tiếp.', 'To cut off continuous young rice; staggered sowing lets every new wave find tender seedlings to land and breed on.') },
          { id: 'b8dr-r5', front: q('Cần nhớ quy tắc an toàn nào khi quan sát bẫy đèn hoặc đèn ngoài trời ban đêm?', 'What safety rules apply around light traps or outdoor lamps at night?'),
            back: q('Bẫy đèn có điện và nước nên chỉ người lớn bật hay dời; đứng xa, không thò tay vào chậu nước; trời giông sét không ra đồng.', 'Light traps involve electricity and water, so only adults switch or move them; stand back, never touch the basin, and avoid fields in storms.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
