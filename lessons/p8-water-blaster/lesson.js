/* Lesson: p8-water-blaster — Súng nước bơm khí: sao bơm khí mà nước lại vọt xa? /
 * The pump-up water blaster: why does pumping air throw water?
 * Bài mở rộng phần Áp suất chất lỏng và chất khí (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-sn-why: p8sn-c1 p8sn-p1 p8sn-p2 p8sn-p3 p8sn-a1
 * - p8-sn-act: p8sn-c2 p8sn-p4 p8sn-p5 p8sn-p6 p8sn-a2 p8sn-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Los Angeles Times 1999, https://www.latimes.com/archives/la-xpm-1999-jul-29-mn-60697-story.html [trích]:
 *   cần bơm nén khí tới khoảng 240 000 Pa cao hơn ngoài trời; loại lớn phun xa khoảng mười hai mét; bóp cò mở van, khí nén đẩy nước ra.
 * - iSoaker, http://www.isoaker.com/Tech/air-pressure-pressurized-reservoir-water-blaster-technology.php [trích]:
 *   nên đổ nước từ hai phần ba tới ba phần tư bình; hai van một chiều; đầu ống nằm dưới mặt nước; có van xả khi ép quá mạnh.
 * - Super Soaker Central, https://www.sscentral.org/physics/works.html [trích]:
 *   khí bị nén trong bình đẩy nước ra; sức ép giảm dần khi nước ra bớt.
 * - Tình teacher, https://www.youtube.com/watch?v=XqQNlIs7fM0 [xem]:
 *   bình tưới cây nén khí chạy cùng nguyên lí: bơm nén khí qua van một chiều, khí đẩy nước lên ống.
 * - Mark Rober, https://www.youtube.com/watch?v=T1KRQ3RcvXA [xem một phần]:
 *   người phát minh súng nước bơm khí kể cách hoạt động: bơm thêm khí thì ép mạnh hơn.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', TOY_O = '#f97316', TOY_G = '#22c55e', WATER = '#38bdf8', PUMP = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|kg|m|cm²|m²|giây|cái|lần|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|kg|m|cm²|m²|s|pumps?|times?|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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

  function dots(x1, x2, y1, y2, n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var x = x1 + ((i * 23 + 7) % Math.max(10, x2 - x1));
      var y = y1 + ((i * 13 + 4) % Math.max(8, y2 - y1));
      s += '<circle cx="' + x + '" cy="' + y + '" r="2.1" fill="' + SLATE + '"/>';
    }
    return s;
  }

  function blaster(x, y, opts) {
    opts = opts || {};
    var airDots = opts.dots !== undefined ? opts.dots : 8;
    var waterFrac = opts.waterFrac !== undefined ? opts.waterFrac : 0.6;
    var tankH = 52, waterH = Math.round(tankH * waterFrac);
    var tankY = y, waterY = tankY + tankH - waterH;
    var s = rect(x + 24, tankY, 102, tankH, '#ffffff', LINE, 1.8, 16) +
      rect(x + 26, waterY, 98, Math.max(4, waterH - 2), WATER, null, 0, 8);
    if (airDots > 0 && waterY > tankY + 10) s += dots(x + 32, x + 118, tankY + 6, waterY - 4, airDots);
    s += path('M' + (x + 112) + ',' + (tankY + tankH - 5) + ' V' + (tankY + 32) + ' Q' + (x + 112) + ',' + (tankY + 24) + ' ' + (x + 136) + ',' + (tankY + 24) + ' H' + (x + 174), LINE, 2.8) +
      rect(x + 126, tankY + 16, 52, 28, TOY_O, LINE, 1.5, 11) +
      rect(x + 172, tankY + 22, 12, 14, TOY_G, LINE, 1.4, 4) +
      rect(x + 108, tankY + 50, 20, 30, TOY_G, LINE, 1.4, 7) +
      rect(x + 132, tankY + 50, 44, 11, PUMP, LINE, 1.4, 4) +
      rect(x + 50, tankY - 7, 26, 8, TOY_O, LINE, 1.4, 3);
    if (opts.arrows && waterY > tankY + 12) {
      s += S.arrow(x + 60, tankY + 10, x + 60, waterY - 2, RED, 2.2) +
        S.arrow(x + 90, tankY + 10, x + 90, waterY - 2, RED, 2.2);
    }
    if (opts.jet) s += path('M' + (x + 186) + ',' + (tankY + 28) + ' Q' + (x + 228) + ',' + (tankY + 24) + ' ' + (x + 264) + ',' + (tankY + 48), WATER, 3.2);
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    blaster(56, 40, { dots: 14, arrows: true, jet: true }) +
    lab(200, 156, 'bơm khí -> tia nước vọt xa', 'pump air -> long water jet', RED, 22) +
    same(200, 208, '?', RED, 26),
    232
  );

  var figPump = card(
    blaster(104, 42, { dots: 6 }) + S.arrow(222, 96, 266, 96, BLUE, 3) +
    lab(200, 160, 'bơm khí qua van 1 chiều', 'pumps air via 1-way valve', BLUE, 22),
    206
  );

  var figCompress = card(
    rect(24, 32, 152, 82, '#ffffff', LINE, 1.8, 14) + rect(26, 70, 148, 42, WATER, null, 0, 8) + dots(34, 166, 38, 66, 5) +
    rect(224, 32, 152, 82, '#ffffff', LINE, 1.8, 14) + rect(226, 70, 148, 42, WATER, null, 0, 8) + dots(234, 366, 38, 66, 18) +
    S.arrow(272, 42, 272, 66, RED, 2.2) + S.arrow(324, 42, 324, 66, RED, 2.2) +
    lab(100, 148, 'ít khí: nhẹ', 'low air', SLATE, 22) +
    lab(300, 148, 'nén chặt: cao', 'packed: high', RED, 22),
    198
  );

  var figValve = card(
    blaster(98, 40, { dots: 14, arrows: true }) +
    lab(200, 158, 'van đóng -> nước đứng yên', 'valve shut -> water waits', GREEN, 22),
    204
  );

  var figAtm = card(
    blaster(56, 40, { dots: 16, arrows: true, jet: true }) +
    lab(200, 158, 'ép trong bình > khí quyển', 'tank pressure > outside air', RED, 22),
    204
  );

  var figRealNum = card(
    lab(200, 26, 'Súng nước bơm khí cỡ lớn', 'Large pump-up water blaster', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Nén thêm ~240 000 Pa', 'Extra ~240,000 Pa', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Tia xa ~mười hai mét', 'Stream ~twelve metres', RED, 22),
    208
  );

  var figSummary = card(
    blaster(58, 22, { dots: 14, arrows: true, jet: true }) +
    path('M200,124 V234', '#cbd5e1', 2) +
    lab(100, 154, 'bơm nén khí', 'pump -> pack', BLUE, 22) +
    lab(300, 154, 'khí ép nước', 'air pushes', RED, 22) +
    lab(100, 206, 'van giữ ép', 'valve holds', GREEN, 22) +
    lab(300, 206, 'mở -> vọt xa', 'open -> shoots', TOY_O, 22),
    250
  );

  var figC1 = card(
    rect(24, 28, 150, 86, '#ffffff', LINE, 1.8, 14) + rect(26, 62, 146, 50, WATER, null, 0, 8) + dots(34, 164, 34, 58, 14) +
    rect(226, 28, 150, 86, '#ffffff', LINE, 1.8, 14) + rect(228, 42, 146, 70, WATER, null, 0, 8) + dots(236, 366, 31, 40, 8) +
    lab(99, 148, '2/3 nước: lâu', '2/3 water: long', BLUE, 22) +
    lab(301, 148, 'gần đầy: mau', 'near full: short', RED, 22) +
    lab(200, 202, 'sao cây trái phun lâu hơn?', 'why does left shoot longer?', RED, 22),
    242
  );

  var figC2 = card(
    blaster(96, 40, { waterFrac: 0.48, dots: 5 }) +
    lab(200, 158, 'còn nửa nước, tia gần dần', 'half full, stream weakens', INK, 22) +
    lab(200, 208, 'nên làm gì?', 'what to do?', RED, 22),
    246
  );

  var figP1 = card(
    rect(56, 22, 92, 46, '#dbeafe', BLUE, 1.8, 6) + rect(58, 36, 88, 30, WATER, null, 0, 4) +
    path('M102,68 V116 H148', LINE, 3) +
    blaster(172, 44, { dots: 12 }) +
    lab(200, 156, 'bồn cao thay cho phần nào?', 'high tank acts like what?', RED, 22),
    202
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Khí chỉ ép mặt trên,', 'Air pushes only top,', INK, 22) +
    lab(200, 106, 'đáy bình đâu có bị ép?', 'bottom feels nothing?', INK, 22) +
    lab(200, 188, 'Duy nhầm ở chỗ nào?', 'Where is Duy wrong?', RED, 22),
    230
  );

  var figP3 = card(
    rect(112, 30, 176, 84, '#ffffff', LINE, 1.8, 14) + rect(114, 72, 172, 40, WATER, null, 0, 8) + dots(122, 276, 36, 68, 14) +
    path('M240,48 V34 H304', LINE, 3) +
    lab(200, 152, 'lật ngửa: đầu ống trên nước', 'flipped: tube above water', BLUE, 22) +
    lab(200, 204, 'bóp cò thì chuyện gì xảy ra?', 'trigger pulled: what happens?', RED, 22),
    244
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'áp suất thêm: 150 000 Pa', 'extra pressure: 150,000 Pa', INK, 22) +
    lab(200, 108, 'nắp 8 cm² (1 kg = 10 N)', 'cap 8 cm² (1 kg = 10 N)', BLUE, 22) +
    lab(200, 192, 'lực đẩy bằng vật mấy kg?', 'push equals how many kg?', RED, 22),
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
      ['A', '11', '2'],
      ['B', '4', '15'],
      ['C', '9', '8'],
      ['D', '6', '5']
    ];
    var s = lab(56, 28, 'Súng', 'Blaster', SLATE, 22) +
      lab(178, 28, 'Xa (m)', 'Range (m)', SLATE, 22) +
      lab(320, 28, 'Phun (s)', 'Time (s)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-gun="' + r[0] + '" data-range="' + r[1] + '" data-sec="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(320, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 8 m và ≥ 6 giây: ?', '≥ 8 m & ≥ 6 s: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(24, 30, 150, 82, '#ffffff', LINE, 1.8, 12) + rect(26, 70, 146, 40, WATER, null, 0, 6) + dots(34, 164, 36, 66, 9) +
    rect(226, 30, 150, 82, '#ffffff', LINE, 1.8, 12) + rect(228, 70, 146, 40, WATER, null, 0, 6) + dots(236, 366, 36, 66, 9) +
    lab(99, 146, 'trái: rỉ yếu', 'left: weak', RED, 22) +
    lab(301, 146, 'phải: vọt xa', 'right: far', BLUE, 22) +
    lab(200, 202, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'mức A', 'level A', INK, 22) +
    lab(298, 86, 'mức B', 'level B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Súng chạy bằng nước,', 'It runs on water,', INK, 22) +
    lab(200, 106, 'khí nhẹ làm được gì?', 'light air does what?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altPump = q('Súng nước đồ chơi màu cam xanh cắt ngang, mũi tên chỉ cần bơm đẩy khí qua van một chiều vào bình.', 'Cross-section orange-and-green toy blaster with arrow showing pump pushing air via one-way valve.');
  var altCompress = q('Hai bình: trái ít chấm khí xám ép nhẹ; phải nhiều chấm khí sát nhau kèm mũi tên đỏ ép mạnh lên mặt nước.', 'Two tanks: left sparse grey air dots; right dense air dots with red arrows pressing down on water.');
  var altValve = q('Súng nước bơm khí có chấm khí dày trong bình nhưng van nòng đóng nên nước đứng yên.', 'Pressurized toy blaster with dense air dots in tank and closed valve holding water still.');
  var altAtm = q('Súng nước đồ chơi có áp suất khí trong bình lớn hơn khí quyển ngoài đẩy tia nước xanh vọt ra.', 'Toy blaster with higher inside pressure than outside air pushing a blue water jet out.');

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
    id: 'p8-water-blaster',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng áp suất chất khí: chỉ bơm khí vào bình, sao tia nước lại vọt qua bên kia sân?',
      'Extension on gas pressure: pumping air into a toy tank—how does that throw water across the yard?'
    ),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'pressing force'),
      q('diện tích bị ép', 'pressed area'),
      q('chất lỏng truyền áp suất', 'liquid transmits pressure'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('thể tích', 'volume')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tình teacher', verified: '2026-12-31', title: q('Bình tưới cây nén khí hoạt động ra sao?', 'How a pump-up plant sprayer works (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=XqQNlIs7fM0' },
      { kind: 'video', lang: 'en', source: 'Mark Rober', verified: '2026-12-31', title: q('Cây súng nước lớn nhất thế giới (tiếng Anh)', 'The world’s largest water blaster and how it works'), url: 'https://www.youtube.com/watch?v=T1KRQ3RcvXA' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Tết té nước ở khu phố, cây súng nhỏ của em bóp một phát chỉ được tia ngắn bằng cái bàn. Cây súng có bình to của anh thì khác: anh kéo đẩy cần bơm hai chục cái, càng về sau càng nặng tay, rồi giữ cò là tia nước vọt qua bên kia sân.',
          'At the street water festival, your sibling’s tiny blaster only squirts a table’s length. Your older brother’s tank blaster is different: he pumps twenty strokes, heavier each time, then holds the trigger and water shoots across the yard.'
        ),
        prompt: q(
          'Cần bơm chỉ đưa thêm không khí vào bình — vì sao nước lại vọt ra xa như vậy?',
          'The pump only adds air into the tank—why does water shoot out so far?'
        ),
        figure: {
          svg: figHook,
          alt: q('Súng nước đồ chơi màu cam xanh cắt ngang, bình có nước xanh và khí chấm xám dày đẩy tia nước vọt xa, kèm dấu hỏi.', 'Cross-section orange-and-green toy water blaster with dense air dots pushing a long blue stream, plus question mark.')
        },
        options: [
          { text: q('Không khí bơm vào đẩy nước nặng xuống làm nước tự nóng sôi rồi phun ra nòng', 'Pumped air heats the water inside until it boils and sprays out of the nozzle') },
          { text: q('Không khí bị nén mạnh trong bình ép lên nước và đẩy nước vọt ra khi mở van', 'Compressed air presses on water and pushes it out when the valve opens') },
          { text: q('Cần bơm hút nước trực tiếp từ đáy bình lên rồi phóng thẳng ra phía trước', 'The pump sucks water directly from the bottom and flings it straight forward') }
        ],
        answer: 1,
        reveal: q(
          'Cần bơm dồn thêm không khí vào khoảng trống kín trong bình. Khí bị nén có áp suất lớn hơn không khí ngoài trời nên ép mạnh lên nước; khi bóp cò mở van, sức ép đó đẩy nước vọt xa qua nòng.',
          'The pump packs extra air into the sealed space inside the tank. Compressed air reaches higher pressure than outside air and presses hard on the water; opening the valve lets that pressure push water far out.'
        )
      },

      explore: {
        intro: q(
          'Súng mẫu giả sử: đầy 2/3 nước, bơm 15 cái, nòng ngang, lặng gió; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline blaster: 2/3 full, 15 pumps, level nozzle, calm air; game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-water-blaster/lab',
        tasks: [
          { id: 'p8sn-t1', auto: true, text: q('Mở Tia nước xa hơn hay gần hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Farther stream or shorter? Get 4 cases right on the first guess.') },
          { id: 'p8sn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8sn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi tầm bắn có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the range have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong chiếc bình bơm khí diễn ra chuyện gì?', 'What happens inside the pumped tank?'),
            items: [
              { svg: figPump, alt: altPump,
                text: q('Cần bơm đưa không khí ngoài trời vào bình qua một van chỉ cho đi một chiều.', 'The pump pushes outside air into the tank through a one-way valve.') },
              { svg: figCompress, alt: altCompress,
                text: q('Trong bình có nước và khí; dồn thêm khí vào **thể tích** chật làm **áp suất** tăng.', 'The tank holds water and air; packing air into tight **volume** raises **pressure**.') },
              { svg: figValve, alt: altValve,
                text: q('Khi van ở cò đóng kín thì nước đứng yên, dù đang chịu **áp lực** lớn.', 'While the trigger valve stays shut, water stays still under strong **pressing force**.') },
              { svg: figAtm, alt: altAtm,
                text: q('Không khí bên ngoài cũng tạo **áp suất khí quyển**, khoảng 100 000 Pa lên mọi vật.', 'Outside air also exerts **atmospheric pressure**, roughly 100,000 Pa on everything.') },
              { svg: figAtm, alt: altAtm,
                text: q('Mở van, khí nén mạnh hơn khí quyển đẩy nước qua nòng; bình tưới cây chạy cùng nguyên lí.', 'Open the valve and higher tank pressure pushes water out; plant sprayers work identically.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kéo cần bơm là để hút nước lên nòng? Không: cần bơm chỉ đẩy thêm không khí vào khoảng trống phía trên mặt nước.', 'Does the pump suck water up? No: it only pushes extra air into the space above the water.') },
          {
            type: 'check',
            question: mc('p8sn-c1', 'explain',
              q('Giả sử hai súng giống nhau cùng bơm căng: bình trái hai phần ba nước, bình phải gần đầy miệng; giữ cò, cây phải yếu ngay còn trái phun lâu hơn. Vì sao?',
                'Suppose two identical blasters are pumped equally tight: left tank is two-thirds full, right is nearly brim-full; holding the trigger, the right weakens right away while the left shoots much longer. Why?'),
              [
                [q('Bình phải chứa nhiều nước làm súng nặng khiến tia nước rơi xuống đất nhanh', 'The right tank holds so much water that the heavy blaster drags the stream down fast'),
                  q('Độ nặng của vỏ súng có làm sức ép khí bên trong bình tụt nhanh hơn không?', 'Does the weight of the blaster make the internal air pressure drop faster?')],
                [q('Bình phải ít chỗ cho khí nén nên nước vừa ra là khí giãn, ép yếu ngay', 'The right tank leaves tiny air space, so water leaving drops its pressure right away'),
                  q('Chừa khoang khí đủ rộng giúp dự trữ nhiều khí nén, nhờ đó áp suất giảm từ từ hơn.', 'Leaving enough air space stores more compressed air, so pressure drops much more gradually.'), true],
                [q('Bình trái ít nước hơn nên nước lỏng hơn và chảy qua nòng dễ hơn', 'The left tank has less water so the liquid is thinner and flows through the nozzle easier'),
                  q('Cùng một loại nước — đổ ít đi hay nhiều lên có làm nước lỏng hay đặc đi không?', 'Same water—does filling less make water any thinner or easier to flow?')],
                [q('Nước đầy ở bình phải làm ướt nắp khiến van ở cò bị kẹt đóng ngay', 'Water near the brim wets the cap and jams the trigger valve shut right away'),
                  q('Van ở cò vốn luôn tiếp xúc với nước; nguyên nhân nằm ở lượng khí nén trữ được trong bình.', 'The trigger valve always touches water; compare how much compressed air each tank can store.')]
              ],
              q('Bình đổ gần sát miệng chỉ còn chút xíu chỗ cho khí, nên chỉ cần ít nước chảy ra là thể tích khí tăng gấp nhiều lần, áp suất tụt rất nhanh. Bình 2/3 nước trữ được nhiều khí nén nên phun lâu hơn.',
                'A nearly brim-full tank leaves almost no air pocket, so losing a little water expands the air sharply and drops pressure at once. A 2/3-full tank stores far more compressed air.'),
              { svg: figC1, alt: q('Trái: bình hai phần ba nước, phun lâu; phải: bình gần đầy nước, mau yếu; hỏi vì sao trái phun lâu hơn.', 'Left: two-thirds-full tank, shoots long; right: nearly full tank, soon weak; asking why the left lasts longer.') })
          },
          {
            type: 'chain',
            title: q('Con số đo thật ở súng nước bơm khí', 'Measured figures from pump-up water blasters'),
            items: [
              { svg: figRealNum, alt: q('Súng nước bơm khí có thể nén thêm khoảng 240 000 Pa cao hơn không khí bên ngoài.', 'Pump-up water blasters can compress air roughly 240,000 Pa above outside air.'),
                text: q('Súng bơm khí nén được tới khoảng 240 000 Pa cao hơn **áp suất khí quyển**.', 'Pump-up blasters compress air up to about 240,000 Pa above **atmospheric pressure**.') },
              { svg: figRealNum, alt: q('Nhờ áp suất chênh lệch lớn, loại cỡ lớn bắn tia nước xa khoảng mười hai mét.', 'With that large pressure difference, big models shoot water about twelve metres.'),
                text: q('Nhờ chênh lệch **áp suất** lớn, loại cỡ lớn bắn tia nước xa khoảng mười hai mét.', 'With that large **pressure** gap, big models throw a stream roughly twelve metres.') },
              { svg: figValve, alt: altValve,
                text: q('Áp lực đẩy lên nắp bình tỉ lệ với áp suất chênh lệch và **diện tích bị ép**.', 'The force on the cap scales with the pressure difference and **pressed area**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Súng bình to bắn xa chỉ vì chứa nhiều nước? Không: tia xa hay gần do áp suất khí nén quyết định, bình to chỉ giúp chơi lâu hơn.', 'Do big tanks shoot farther just from more water? No: compressed air pressure sets range; big tanks mainly last longer.') },
          {
            type: 'check',
            question: mc('p8sn-c2', 'real-world',
              q('Giả sử đang chơi, tia nước rớt gần dần trong khi bình vẫn còn một nửa nước. Con nên làm gì để tia lại xa?',
                'Suppose while playing, the stream falls shorter even though the tank is still half full of water. What should you do to shoot far again?'),
              [
                [q('Thả cò, kéo đẩy cần bơm thêm chừng chục cái rồi mới tiếp tục bắn', 'Release the trigger, pump about ten more strokes, and then shoot again'),
                  q('Nước ra bớt làm khoang khí rộng ra nên áp suất giảm; bơm thêm khí sẽ nâng lại áp suất.', 'Water leaving enlarged the air space and lowered pressure; pumping more air restores it.'), true],
                [q('Đổ thêm thật nhiều nước cho đầy tràn miệng bình rồi đóng nắp, khỏi cần bơm', 'Fill the tank to the very brim with extra water and cap it without pumping'),
                  q('Đóng nắp mà không bơm thêm khí thì áp suất trong bình có lớn hơn ngoài trời không?', 'Capping without pumping leaves inside pressure equal to outside air—will that shoot far?')],
                [q('Cứ giữ chặt cò thật lâu để nước trong ống chảy ra có đà rồi sẽ vọt xa lại', 'Keep holding the trigger longer so water builds momentum and shoots far again'),
                  q('Càng giữ cò nước càng ra thêm thì khoang khí càng rộng ra — áp suất tăng hay giảm tiếp?', 'As more water leaves, the air pocket gets even larger—does pressure rise or drop further?')],
                [q('Lắc thật mạnh thân bình cho nước và không khí bên trong trộn đều vào nhau', 'Shake the blaster hard so the water and air inside mix thoroughly together'),
                  q('Lắc bình có đưa thêm không khí từ bên ngoài vào để tăng áp suất hay không?', 'Does shaking add any extra air from outside to raise the pressure inside the tank?')]
              ],
              q('Khi nước đã bắn bớt, khoang khí rộng hơn khiến áp suất giảm dần. Thả cò và bơm thêm không khí vào bình sẽ nâng lại áp suất để tia nước vọt xa trở lại.',
                'As water leaves, the air space grows and pressure drops. Releasing the trigger and pumping extra air restores high pressure so the stream shoots far again.'),
              { svg: figC2, alt: q('Súng nước còn nửa bình nước, ít chấm khí xám, hỏi nên làm gì để tia lại xa.', 'Blaster half full of water with sparse grey air dots, asking what to do for a longer stream.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không bắn vào mặt, mắt, ổ điện hay xe đang chạy; bình căng thì xả hết khí rồi mới mở nắp từ từ; không tự chế bình nén khí.', 'Never aim at faces, eyes, outlets, or traffic; release pressure before slowly unscrewing a cap; never build DIY pressurized tanks.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: bơm nén khí, khí ép nước, van giữ sức ép, mở van vọt xa.', 'Summary of four points: pump packs air, air pushes water, valve holds pressure, open shoots far.') },
        keyPoints: [
          { svg: figPump, alt: altPump, text: q('Cần bơm đẩy thêm không khí vào bình qua van một chiều.', 'The pump forces outside air into the tank via a one-way valve.') },
          { svg: figCompress, alt: altCompress, text: q('Khí dồn trong chỗ chật tạo áp suất lớn hơn khí quyển.', 'Air packed into a tight space exceeds atmospheric pressure.') },
          { svg: figValve, alt: altValve, text: q('Van cò đóng giữ nước đứng yên và trữ sẵn áp suất.', 'A closed trigger valve holds water still and stores pressure.') },
          { svg: figAtm, alt: altAtm, text: q('Mở van, áp suất cao trong bình đẩy nước vọt qua nòng.', 'Opening the valve lets higher tank pressure throw water out.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Nối Áp suất chất lỏng: nước truyền áp suất đi khắp trong bình tới nòng.', 'Links to Fluid pressure: water transmits pressure throughout the tank to the nozzle.') },
          { lesson: 'p8-pressure', note: q('Nối Áp suất: áp lực đẩy lên nắp bình bằng áp suất nhân diện tích bị ép.', 'Links to Pressure: force on the cap equals pressure times pressed area.') }
        ]
      },

      practice: {
        questions: [
          mc('p8sn-p1', 'connect',
            q('Nối Áp suất chất lỏng: giả sử vòi nước trong nhà chảy mạnh nhờ bồn nước đặt trên mái cao, không ai bơm khí. Độ cao của bồn đang làm thay việc của bộ phận nào ở súng nước?',
              'Link to Fluid pressure: suppose a house tap flows strongly because a roof tank sits high up, with no air pump. Which blaster part does the tank’s height replace, and why?'),
            [
              [q('Thay cho cần gạt cò, vì cột nước cao tự động đóng mở dòng chảy trong ống', 'Replaces the trigger valve, because a tall water column opens and shuts the pipe'),
                q('Cái vòi nước ở bồn rửa vẫn có van đóng mở — cột nước cao tạo ra thứ gì cho dòng nước?', 'The sink tap still has its own shutoff valve—what does the tall water column provide?')],
              [q('Thay cho ống hút nhựa, vì bồn đặt trên cao không cần ống dẫn nước xuống nhà', 'Replaces the dip tube, because a roof tank needs no pipe to bring water down'),
                q('Nước từ mái vẫn đi qua đường ống xuống vòi — độ cao cột nước tạo ra điều gì giống khí nén?', 'Pipes still carry water down—what does the tall water column create that matches compressed air?')],
              [q('Thay cho vỏ nhựa ngoài bình, vì bồn trên mái không chịu sức ép nào của nước', 'Replaces the outer plastic shell, because a roof tank feels no water pressure'),
                q('Bồn trên mái vẫn cần vỏ chắc chắn; độ cao cột nước đang tạo ra yếu tố nào để đẩy nước?', 'A roof tank still needs strong walls—what force-building factor does height create?')],
              [q('Thay cho khoang khí nén, vì cột nước cao tạo áp suất lớn đẩy nước chảy mạnh ra vòi', 'Replaces the air pocket, because tall water builds pressure to push water out'),
                q('Cột nước cao tạo áp suất thuỷ tĩnh lớn ở vòi, đóng vai trò đẩy nước giống khoang khí nén.', 'A tall water column builds high pressure at the tap, pushing water out just like compressed air.'), true]
            ],
            q('Độ cao của bồn trên mái tạo ra áp suất chất lỏng lớn tại vòi ở tầng dưới, làm thay vai trò tạo áp suất đẩy nước của khoang khí nén trong súng nước.',
              'The roof tank’s height creates high fluid pressure at the downstairs tap, playing the same water-pushing role as the compressed air pocket in a water blaster.'),
            { svg: figP1, alt: q('Trái: bồn nước trên cao có ống xuống vòi; phải: súng nước bơm khí, hỏi độ cao bồn thay cho phần nào.', 'Left: high roof water tank with pipe; right: pump-up blaster, asking what height replaces.') }),
          mc('p8sn-p2', 'find-error',
            q('Bạn Duy nói: "Khí nén chỉ ép lên mặt nước ở phía trên thôi, còn miệng ống hút nằm tận đáy bình thì đâu có bị khí ép!". Duy nhầm ở đâu?',
              'Duy says: "Compressed air only presses on the top water surface; the dip-tube opening at the very bottom isn’t pressed by air!" Where is Duy wrong?'),
            [
              [q('Khí nén nặng hơn nước nên chìm thẳng xuống đáy bình để đẩy vào miệng ống hút', 'Compressed air is heavier than water so it sinks straight down to push the tube'),
                q('Khí vẫn nhẹ hơn nước và nổi ở phần trên bình — vậy nhờ tính chất nào của nước mà đáy vẫn bị ép?', 'Air stays above water—which property of liquids carries pressure down to the bottom?')],
              [q('Ống hút trong bình tự tạo ra lực hút chân không kéo nước lên nên không cần khí', 'The dip tube creates its own suction to pull water up without needing air pressure'),
                q('Nếu không bơm khí thì nước có tự vọt ra khỏi ống hút không?', 'If you never pump air into the tank, does water shoot out through the dip tube?')],
              [q('Chất lỏng truyền nguyên vẹn áp suất theo mọi hướng nên sức ép truyền tới tận đáy bình', 'Liquids transmit pressure in all directions, so the push reaches the tank bottom'),
                q('Nước truyền áp suất từ mặt thoáng đi khắp mọi điểm trong bình, kể cả miệng ống hút ở đáy.', 'Water transmits pressure from the surface to every point inside, including the bottom tube.'), true],
              [q('Thành bình nhựa đàn hồi co bóp liên tục như quả bóng để đẩy nước vào miệng ống', 'The plastic walls squeeze inward like a rubber balloon to push water into the tube'),
                q('Vỏ bình súng nước cứng và dày — thứ truyền áp suất từ mặt thoáng xuống đáy là gì?', 'The blaster tank is rigid—what inside transmits the top pressure down to the bottom?')]
            ],
            q('Duy quên rằng chất lỏng truyền áp suất theo mọi hướng. Áp suất của khí nén ép lên mặt thoáng được nước truyền nguyên vẹn tới tận đáy bình và đẩy nước vào miệng ống hút.',
              'Duy overlooked that liquids transmit pressure in all directions. Air pressure on the top surface is transmitted throughout the water right to the dip-tube opening at the bottom.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Duy nói khí chỉ ép mặt trên, đáy bình không bị ép, hỏi Duy nhầm ở đâu.', 'Frame quoting Duy claiming air presses only top and not bottom, asking where Duy is wrong.') }),
          mc('p8sn-p3', 'what-if',
            q('Giả sử con lật ngửa cây súng đang căng sao cho đầu ống hút trong bình nhô lên khỏi mặt nước, rồi giữ cò. Chuyện gì xảy ra?',
              'Suppose you flip a pressurized blaster upside down so the dip-tube tip rises above the water surface, then hold the trigger. What happens?'),
            [
              [q('Nước vẫn phun ra xa bình thường vì áp suất trong bình vẫn lớn hơn khí quyển', 'Water still shoots far as usual because tank pressure still exceeds outside air'),
                q('Đầu ống hút lúc này đang ngập trong nước hay đang nằm trong phần khí nén?', 'Is the dip-tube opening sitting in water or in the compressed air pocket now?')],
              [q('Khí nén thoát xì ra nòng làm áp suất tụt nhanh, còn nước hầu như không vọt ra', 'Air hisses out the nozzle, dropping pressure quickly while barely any water exits'),
                q('Đầu ống nằm trong vùng khí nên khí nén tràn ra trước, làm mất áp suất đẩy nước.', 'With the tube tip in air, compressed air escapes first and pressure drops without throwing water.'), true],
              [q('Nước dâng ngược lên lơ lửng phía trên để phủ kín đầu ống hút đang nhô cao', 'Water floats upward to the top of the tank to cover the raised dip-tube opening'),
                q('Trọng lực kéo nước nằm ở phần dưới bình — nước có tự lơ lửng lên trên khí không?', 'Gravity keeps water at the bottom—does water float up above air?')],
              [q('Van ở cò tự khoá chặt không cho cả khí lẫn nước thoát ra khỏi nòng súng', 'The trigger valve locks itself shut so neither air nor water can leave the nozzle'),
                q('Khi con giữ cò thì van đang mở; chất nào đang bao quanh đầu ống hút sẽ tràn ra?', 'Holding the trigger opens the valve—which fluid surrounds the tube tip and escapes?')]
            ],
            q('Khi đầu ống hút nhô lên khỏi mặt nước và nằm trong khoang khí, mở cò sẽ làm khí nén thoát xì ra ngoài qua nòng. Áp suất trong bình tụt rất nhanh còn nước hầu như không bắn ra được.',
              'With the dip-tube tip sitting in the air pocket, pulling the trigger vents compressed air out through the nozzle. Tank pressure drops rapidly while almost no water shoots out.'),
            { svg: figP3, alt: q('Bình lật ngược với đầu ống nhô lên vùng khí trên mặt nước, hỏi bóp cò thì chuyện gì xảy ra.', 'Flipped tank with dip-tube tip above water in air pocket, asking what happens on pulling trigger.') }),
          {
            id: 'p8sn-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử khí trong bình ép mạnh hơn không khí bên ngoài 150 000 Pa; mặt trong nắp bình rộng 8 cm². Sức đẩy lên nắp bằng sức nặng của vật bao nhiêu kg (coi 1 kg nặng 10 N)?',
              'Suppose tank air presses 150,000 Pa harder than outside air, and the cap’s inner area is 8 cm². The outward push equals the weight of how many kg (take 1 kg as 10 N)?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi áp suất thêm 150 000 Pa, nắp 8 cm², 1 kg bằng 10 N, hỏi lực đẩy bằng vật mấy kg.', 'Box showing 150,000 Pa extra pressure, 8 cm² cap, 1 kg = 10 N, asking equivalent kg.') },
            answer: 12, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 120, feedback: q('Đó mới là áp lực tính theo đơn vị niutơn (120 N); đề hỏi bằng sức nặng của vật bao nhiêu kg (1 kg = 10 N) nhé?', 'That is the force in newtons (120 N); how many kg does that equal at 10 N per kg?') },
              { value: 1200, feedback: q('Kiểm lại bước đổi đơn vị: 1 m² bằng 10 000 cm² chứ không phải 100 cm², nên 8 cm² bằng bao nhiêu m²?', 'Recheck unit conversion: 1 m² is 10,000 cm², not 100 cm²—what is 8 cm² in m²?') },
              { value: 1.2, feedback: q('Con chia nhầm thêm một lần cho 10 ở bước đổi cm² sang m² rồi; 1 m² = 10 000 cm² nhé?', 'You divided by an extra factor of 10 when converting cm² to m²; 1 m² = 10,000 cm²—recheck?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: đổi 8 cm² sang m² (chia 10 000) -> nhân với 150 000 Pa để ra N -> chia cho 10 để ra kg nhé?', 'Recheck step by step: convert 8 cm² to m² (divide by 10,000) -> multiply by 150,000 Pa for N -> divide by 10 for kg?'),
            hint: q('Một mét vuông bằng 10 000 cm². Đổi 8 cm² ra m², nhân với 150 000 Pa rồi đổi từ N sang kg nhé?', 'One square metre equals 10,000 cm². Convert 8 cm² to m², multiply by 150,000 Pa, then convert N to kg?'),
            explain: q('Đổi 8 cm² = 0,0008 m². Áp lực đẩy lên nắp là 150 000 × 0,0008 = 120 N. Vì 1 kg nặng 10 N nên lực đó bằng sức nặng của vật 120 : 10 = 12 kg.',
              'Convert 8 cm² = 0.0008 m². Outward force is 150,000 × 0.0008 = 120 N. At 10 N per kg, that equals the weight of 120 : 10 = 12 kg.')
          },
          {
            id: 'p8sn-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc kéo cần bơm tới khi nước vọt ra khỏi nòng súng.',
              'Put the 5 stages from pulling the pump rod to water shooting out the nozzle in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Kéo cần bơm để không khí bên ngoài vào ống bơm', 'Pull the pump rod so outside air fills the pump tube') },
              { text: q('Đẩy cần bơm để khí bị dồn qua van một chiều vào bình', 'Push the rod to force air through the one-way valve into the tank') },
              { text: q('Khí nén trong bình ép mạnh lên mặt nước', 'Compressed air inside the tank presses hard on the water surface') },
              { text: q('Bóp cò để mở van chặn ở phía nòng súng', 'Pull the trigger to open the shutoff valve at the nozzle') },
              { text: q('Nước bị đẩy chạy theo ống hút vọt ra ngoài', 'Water is pushed up the dip tube and shoots out') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Kéo cần lấy khí -> đẩy khí qua van vào bình -> khí nén ép mạnh lên mặt nước -> bóp cò mở van nòng -> nước bị đẩy theo ống vọt ra ngoài.',
              'Pull rod to draw air -> push air via valve into tank -> compressed air presses water -> pull trigger to open valve -> water shoots out.')
          },
          mc('p8sn-p6', 'real-world',
            q('Bảng bốn cây súng nước giả sử: trò chơi cần tia xa ít nhất 8 m và phun liền ít nhất 6 giây. Chọn cây nào?',
              'Table of four supposed water blasters: the game needs range at least 8 m and continuous spray at least 6 s. Which blaster fits?'),
            [
              [q('Cây A, vì tia bắn xa tới 11 m là xa nhất trong cả bốn cây', 'Blaster A, reaching 11 m, the farthest range shown'),
                q('Cây A bắn xa 11 m, nhưng chỉ phun liền được 2 giây có đạt mức ít nhất 6 giây không?', 'Blaster A reaches 11 m, yet does a 2 s spray meet the 6 s minimum?')],
              [q('Cây B, vì phun liền tới 15 giây là lâu nhất trong bảng', 'Blaster B, spraying for 15 s, the longest time shown'),
                q('Cây B phun lâu 15 giây, nhưng tia chỉ xa 4 m có đạt mức ít nhất 8 m không?', 'Blaster B sprays for 15 s, yet does a 4 m range meet the 8 m minimum?')],
              [q('Cây C, bắn xa 9 m và phun liền 8 giây, đạt cả hai mức', 'Blaster C, 9 m range and 8 s spray, meeting both limits'),
                q('Cây C đạt đồng thời hai điều kiện: xa 9 m (≥ 8 m) và phun 8 giây (≥ 6 giây).', 'Blaster C passes both: 9 m range (≥ 8 m) and 8 s spray (≥ 6 s).'), true],
              [q('Cây D, bắn xa 6 m và phun liền 5 giây ở mức trung bình', 'Blaster D, 6 m range and 5 s spray in the middle range'),
                q('So 6 m với mốc 8 m và 5 giây với mốc 6 giây xem cây D có đạt điều kiện nào không?', 'Compare 6 m against 8 m and 5 s against 6 s—does Blaster D meet either limit?')]
            ],
            q('Chỉ cây C đạt cả hai điều kiện: tia xa 9 m (≥ 8 m) và phun liền 8 giây (≥ 6 giây). Cây A phun quá ngắn (2 giây), cây B quá gần (4 m), cây D trượt cả hai.',
              'Only Blaster C meets both limits: 9 m range (≥ 8 m) and 8 s spray (≥ 6 s). A stops too soon (2 s), B shoots too short (4 m), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cây súng nước giả sử: A 11 m và 2 giây; B 4 và 15; C 9 và 8; D 6 và 5.', 'Table of four supposed blasters: A 11 m and 2 s; B 4 and 15; C 9 and 8; D 6 and 5.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai cây súng nước, phép thử số lần bơm và câu nói của em nhỏ.',
          'Three supposed cases on two blasters, a pump-count test, and a sibling’s remark.'
        ),
        questions: [
          mc('p8sn-a1', 'real-world',
            q('Giả sử hai súng cùng loại, cùng nước, bơm 20 cái rồi để mười phút: cây phải vẫn phun xa, cây trái chỉ rỉ yếu, dưới nền khô ráo. Nghi gì và kiểm sao?', 'Suppose two identical blasters with equal water get 20 pumps and sit ten minutes: right shoots far, left only trickles, and the floor is dry. What to suspect and test?'),
            [
              [q('Nghi khí rò qua nắp; bơm thử, thoa nước xà phòng xem bọt rồi đổi vòng cao su thử lại', 'Suspect a cap air leak; pump a few times, dab soapy water for bubbles, and swap rubber seals to test'),
                q('Kiểm bọt xà phòng quanh nắp và đổi vòng cao su giữa hai cây giúp xác nhận đúng nguyên nhân rò khí.', 'Checking soapy bubbles around the cap and swapping seals directly confirms an air leak.'), true],
              [q('Nghi nước cây trái nặng hơn; đổ nước cũ, thay nước mới rồi bơm bắn ngay, không để chờ', 'Suspect left water is heavier; pour it out, add fresh water, then pump and shoot at once without any waiting'),
                q('Hai cây cùng nước như nhau. Bắn ngay thì có thấy được chuyện xảy ra trong mười phút chờ không?', 'Both hold the same water. Would shooting at once show what happened during the ten-minute wait?')],
              [q('Nghi mười phút làm nước bốc hơi sạch; cứ bơm lại 20 cái rồi bắn ngay không cần xem nắp', 'Suspect ten minutes evaporated the water; just pump 20 times and shoot right away without checking the cap'),
                q('Hai cây cùng để mười phút mà cây phải vẫn bắn xa. Nước bốc hơi thì sao chỉ một cây yếu?', 'Both sat ten minutes, yet the right still shoots far. If water evaporated, why is only one weak?')],
              [q('Nghi cần bơm cây trái ngắn hơn; đo ống bơm rồi kết luận ngay không cần thử nắp', 'Suspect the left pump rod is shorter; measure the pump rod once and decide without checking the cap'),
                q('Hai cây cùng loại nên cần bơm như nhau. Trong mười phút chờ, thứ gì có thể lọt ra mà nền vẫn khô?', 'Same model, so the pumps match. What could escape in ten minutes and still leave the floor dry?')]
            ],
            q('Nền khô nên nước không chảy ra; nên nghi khí nén đã rò qua nắp cây trái trong mười phút chờ. Bơm vài cái, thoa nước xà phòng quanh nắp xem có sủi bọt không, rồi đổi vòng cao su hai cây cho nhau để thử lại.', 'The floor is dry, so no water ran out; suspect compressed air leaked past the left cap during the wait. Pump a few times, dab soapy water around the cap for bubbles, then swap the rubber seals between the two blasters and retest.'),
            { svg: figA1, alt: q('Hai bình cùng mực nước: trái rỉ yếu, phải vọt xa; hỏi nghi gì và kiểm sao.', 'Two tanks with equal water: left trickles, right shoots far; asking what to suspect and test.') }),
          mc('p8sn-a2', 'real-world',
            q('Giả sử nhóm muốn biết số lần bơm ảnh hưởng tia nước xa bao nhiêu. Bày thử sao cho công bằng?',
              'Suppose a group wants to test how pump count affects water stream distance. How should they run a fair test?'),
            [
              [q('Bơm 5 cái bắn ngang lúc lặng gió, rồi bơm 20 cái chếch nòng lên cao lúc gió thuận', 'Pump 5 times aiming level in calm air, then pump 20 times aiming high with a tailwind'),
                q('Đổi cùng lúc góc bắn, gió và số lần bơm thì làm sao biết tầm xa tăng nhờ yếu tố nào?', 'Changing angle, wind and pump count together hides which factor increased the distance.')],
              [q('Dùng súng nhỏ bơm 5 cái và súng to hãng khác bơm 20 cái rồi so xem tia nào xa hơn', 'Use a small blaster for 5 pumps and a big different model for 20 pumps, then compare ranges'),
                q('Dùng hai cây súng khác loại thì phép thử ảnh hưởng của số lần bơm có còn công bằng không?', 'Using two different blaster models mixes blaster design into the pump-count test.')],
              [q('Bơm mỗi mức đúng một lần rồi đứng ước lượng bằng mắt xem tia rơi mấy mét', 'Test each pump count just once and estimate by eye how many metres the stream reached'),
                q('Thử có một lần và đoán bằng mắt dễ sai lệch; cần bắn mấy lần và đo bằng gì cho chuẩn?', 'A single eyeballed shot is unreliable—how many trials and what measurement make it accurate?')],
              [q('Cùng súng, nước, độ cao, góc bắn, lặng gió; chỉ đổi số lần bơm; bắn nhiều lần đo', 'Same blaster, water level, height, angle, calm air; vary only pump count; repeat and measure each'),
                q('Giữ cố định súng, lượng nước, độ cao, góc và gió, chỉ đổi số lần bơm và đo nhiều lần là công bằng.', 'Holding blaster, water, height, angle and wind fixed while measuring repeated trials is fair.'), true]
            ],
            q('Cách thử công bằng là dùng cùng cây súng, cùng lượng nước, cố định độ cao và góc bắn lúc lặng gió; chỉ đổi số lần bơm; mỗi mức bắn nhiều lần rồi dùng thước đo tầm xa.',
              'A fair test uses the same blaster, water level, fixed height and angle in calm air, varies only pump count, and measures distance across multiple trials per level.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B, hỏi bày thử công bằng ảnh hưởng số lần bơm ra sao.', 'Two neutral frames level A and level B, asking how to run a fair test on pump count.') }),
          {
            id: 'p8sn-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Súng nước chạy bằng nước chứ khí nhẹ hều thì làm được gì!". Con giải thích lại cho em thế nào?',
              'A younger sibling says: "A water blaster runs on water—weightless air can’t do anything!" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói súng chạy bằng nước, khí nhẹ làm được gì, hỏi con giải thích sao.', 'Neutral frame quoting sibling saying light air can do nothing, asking how you explain.') },
            points: [
              q('Khí tuy nhẹ nhưng khi bị bơm dồn vào chỗ kín sẽ tạo ra áp suất rất lớn.', 'Air is light, yet packing it into a sealed space builds very high pressure.'),
              q('Khí nén ép mạnh lên mặt nước và nước truyền sức ép đó đi khắp trong bình.', 'Compressed air presses hard on water, which transmits that pressure throughout the tank.'),
              q('Khi mở van ở cò, sức ép của khí nén chính là thứ đẩy nước vọt ra xa.', 'When the trigger valve opens, that compressed-air pressure is what throws water far.')
            ],
            model: q(
              'Khí tuy nhẹ nhưng khi mình bơm dồn nhiều khí vào bình kín thì nó tạo ra áp suất rất lớn, mạnh hơn không khí bên ngoài nhiều lần. Sức ép đó đè lên nước và truyền khắp bình; hễ mở van cò là chính khí nén đẩy nước vọt xa chứ nước không tự bắn đi được.',
              'Air feels light, yet pumping lots of it into a sealed tank builds huge pressure—far higher than outside air. That pressure pushes on the water throughout the tank; once the valve opens, compressed air is what throws the water far.'
            ),
            explain: q('Câu trả lời cần nêu rõ: khí nhẹ nhưng khi nén kín tạo áp suất lớn hơn khí quyển; sức ép đó truyền qua nước và đẩy nước vọt ra khi mở van.',
              'A clear answer explains that compressed air in a sealed tank exceeds outside pressure, transmits through the water, and pushes water out when the valve opens.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: lấy chai nhựa mềm có nắp bật, đổ nửa chai nước, ra sân bóp nhẹ rồi bóp mạnh cho tia nước rơi xuống nền; mỗi kiểu làm 3 lần, đo tia xa mấy gang tay; viết 2 câu nói tay con làm thay việc của bộ phận nào.',
          'At-home task: fill a soft plastic squeeze bottle halfway, go outside, squeeze gently then firmly onto the ground 3 times each, measure each jet in hand spans, and write 2 sentences on which blaster part your hand replaces.'
        )
      },

      review: {
        cards: [
          { id: 'p8sn-r1', front: q('Vì sao bơm thêm không khí vào bình kín lại đẩy được nước vọt xa qua nòng?', 'Why does pumping extra air into a sealed tank throw water far out the nozzle?'),
            back: q('Khí bị dồn trong chỗ kín tạo áp suất lớn hơn không khí ngoài trời; khi mở van, áp suất đó đẩy nước vọt qua nòng.', 'Packed air in a sealed tank builds higher pressure than outside air; opening the valve lets it push water out.') },
          { id: 'p8sn-r2', front: q('Vì sao nên đổ nước khoảng hai phần ba bình thay vì đổ đầy sát miệng bình?', 'Why should you fill the tank about two-thirds full instead of right to the brim?'),
            back: q('Chừa khoang trống đủ rộng để trữ nhiều khí nén, nhờ đó khi nước bắn ra áp suất giảm chậm và phun được lâu hơn.', 'Leaving air space stores more compressed air, so pressure drops slowly as water exits and the spray lasts longer.') },
          { id: 'p8sn-r3', front: q('Khí nén chỉ ép ở mặt trên, sao nước vẫn bị đẩy vào miệng ống hút nằm tận đáy bình?', 'Air presses only the top surface, so why is water pushed into the dip tube at the bottom?'),
            back: q('Vì chất lỏng truyền nguyên vẹn áp suất theo mọi hướng từ mặt thoáng tới tận đáy bình và vào miệng ống hút.', 'Because liquids transmit pressure equally in all directions from the surface right down to the bottom tube.') },
          { id: 'p8sn-r4', front: q('Đang bắn mà tia nước rớt gần dần dù bình vẫn còn nửa nước thì cần làm gì?', 'What should you do when the stream shortens even though the tank is still half full?'),
            back: q('Thả cò rồi bơm thêm không khí vào bình để khôi phục áp suất nén cao trước khi bắn tiếp.', 'Release the trigger and pump extra air into the tank to restore high pressure before shooting again.') },
          { id: 'p8sn-r5', front: q('Cần giữ quy tắc an toàn nào khi chơi súng nước bơm khí?', 'What safety rules matter when playing with a pump-up water blaster?'),
            back: q('Không bắn vào mặt, mắt, ổ điện hay xe đang chạy; xả hết khí trước khi mở nắp từ từ và không tự chế bình nén khí.', 'Never aim at faces, eyes, outlets, or traffic; release air before slowly opening the cap, and never make DIY pressurized tanks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
