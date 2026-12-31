/* Lesson: p8-rice-dryer — Lò sấy lúa: sao phải thổi gió, không chỉ đốt nóng? /
 * Rice dryer: why blow air, not just heat?
 * Bài mở rộng phần Sự truyền nhiệt và Năng lượng nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-sl-why: p8sl-c1 p8sl-p1 p8sl-p2 p8sl-p3 p8sl-a1
 * - p8-sl-act: p8sl-c2 p8sl-p4 p8sl-p5 p8sl-p6 p8sl-a2 p8sl-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-174.md):
 * - IRRI (knowledgebank.irri.org — paddy-drying-systems) [đọc]: gặt lúc hạt chứa 24–26% nước; sấy về khoảng 14% để cất/xay;
 *   chậm sấy lúa ố vàng do mốc và nhiệt hô hấp; phơi nắng trải mỏng 5 cm, đảo ít nhất mỗi 30 phút.
 * - IRRI (fixed-bed-batch-dryer-fact-sheet) [đọc]: lò sàn phẳng lúa giống gió dưới 43 °C, lớp lúa không quá 40 cm (0,4 m),
 *   vận tốc gió 0,15–0,3 m/s; thử tờ giấy đặt trên mặt lúa phải lơ lửng mọi chỗ.
 * - IRRI (heated-air-drying) [đọc]: một mẻ khoảng 6–12 giờ, không khí được làm ấm thêm 10–15 °C.
 * - IRRI (fundamentals-of-grain-drying) [đọc]: nước ngoài vỏ bay mau, nước trong ruột bay chậm; lúc bay hơi nhiều nhiệt độ
 *   hạt gần như không đổi; để 60 °C một giờ tỉ lệ nảy mầm có thể giảm từ 95% xuống 30%.
 * - IRRI (YouTube, id 95xwlAD3z-Y) [đọc phụ đề, tiếng Anh]: các kiểu làm khô lúa.
 * - Kiến Thức Tự Tôi (YouTube, id G3WuZmwcxdI) [đọc phụ đề, tiếng Việt]: kinh nghiệm phơi lúa ít gãy (không lấy số đo).
 *
 * Quy ước số liệu & lưu ý: số 2 500 kJ, 12 500 kJ và "một nửa" ở câu p4 là giả sử cho dễ tính;
 * mọi số liệu trong tình huống câu hỏi và Phòng thử ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    PADDY = '#fde68a', GRAIN = '#b45309', BRICK = '#9a3412', FAN = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|giờ|°C|kJ|phút|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|hours?|h|°C|kJ|min|sentences?)(?![a-z])/g, '$1\u00a0$2');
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

  function fan(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + FAN + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - r + 4) + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r - 5) + '" y2="' + (cy + r - 8) + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - r + 5) + '" y2="' + (cy + r - 8) + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  function fireBox(x, y) {
    return rect(x, y, 48, 52, '#fee2e2', BRICK, 2, 4) +
      '<polygon points="' + (x + 24) + ',' + (y + 10) + ' ' + (x + 38) + ',' + (y + 44) + ' ' + (x + 10) + ',' + (y + 44) + '" fill="' + RED + '"/>' +
      '<polygon points="' + (x + 24) + ',' + (y + 22) + ' ' + (x + 32) + ',' + (y + 44) + ' ' + (x + 16) + ',' + (y + 44) + '" fill="' + AMBER + '"/>';
  }
  function dryer(x, y, w, paddyH, opts) {
    var o = opts || {}, s = rect(x, y, w, 82, '#e2e8f0', LINE, 2.2, 6);
    var fy = y + 56;
    s += rect(x + 4, fy - paddyH, w - 8, paddyH, PADDY, GRAIN, 1.4, 2);
    for (var gx = x + 16; gx < x + w - 10; gx += 20) {
      s += '<ellipse cx="' + gx + '" cy="' + (fy - Math.round(paddyH / 2)) + '" rx="4" ry="2.2" fill="' + GRAIN + '"/>';
    }
    for (var px = x + 10; px < x + w - 8; px += 12) {
      s += '<circle cx="' + px + '" cy="' + fy + '" r="2" fill="' + INK + '"/>';
    }
    if (!o.noArrow) {
      s += go(x + Math.round(w * 0.35), y + 78, x + Math.round(w * 0.35), fy - paddyH - 6, AMBER, 2.8);
      s += go(x + Math.round(w * 0.65), y + 78, x + Math.round(w * 0.65), fy - paddyH - 6, AMBER, 2.8);
    }
    if (o.vapor) {
      s += path('M' + (x + 32) + ',' + (fy - paddyH - 4) + ' q-6,-8 0,-16 q6,-8 0,-14', BLUE, 2.4);
      s += path('M' + (x + w - 32) + ',' + (fy - paddyH - 4) + ' q-6,-8 0,-16 q6,-8 0,-14', BLUE, 2.4);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    fireBox(46, 48) +
    fan(148, 70, 28) +
    go(182, 70, 212, 70, AMBER, 3) +
    dryer(220, 22, 134, 28) +
    lab(200, 144, 'sao cần cây quạt thật lớn?', 'why such a huge fan?', RED, 22) +
    same(200, 192, '?', RED, 26),
    218
  );

  var figConvect = card(
    fireBox(28, 48) +
    fan(116, 72, 22) +
    go(144, 72, 174, 72, AMBER, 3) +
    dryer(182, 24, 186, 28, { vapor: true }) +
    lab(98, 146, 'lửa + quạt', 'fire + fan', AMBER, 22) +
    lab(282, 146, 'đối lưu & hơi', 'airflow & vapor', BLUE, 22),
    182
  );

  var figRealNum = card(
    lab(200, 26, 'Lò sấy sàn phẳng (IRRI)', 'Flatbed dryer numbers (IRRI)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, 'Gặt: 24–26 kg · Cất: 14 kg', 'Wet: 24–26 kg · Dry: 14 kg', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Gió < 43 °C · Dày ≤ 40 cm', 'Air < 43 °C · Depth ≤ 40 cm', BLUE, 22),
    208
  );

  var figSummary = card(
    fireBox(24, 42) +
    fan(104, 64, 20) +
    go(130, 64, 162, 64, AMBER, 3) +
    dryer(170, 20, 196, 26, { vapor: true }) +
    path('M200,118 V224', '#cbd5e1', 2) +
    lab(100, 146, 'đối lưu ấm', 'warm airflow', AMBER, 22) +
    lab(300, 146, 'chở hơi nước', 'carries vapor', BLUE, 22) +
    lab(100, 196, 'vỏ bay mau', 'husk dries fast', GRAIN, 22) +
    lab(300, 196, '<43°C · ≤40cm', '<43°C · ≤40cm', GREEN, 22),
    234
  );

  var figC1 = card(
    dryer(114, 22, 172, 38) +
    lab(200, 138, 'đáy đã khô · mặt còn ẩm', 'bottom dry · top still damp', BLUE, 22) +
    lab(200, 190, 'vì sao đáy khô trước mặt?', 'why does bottom dry first?', RED, 22),
    224
  );

  var figC2 = card(
    dryer(46, 24, 128, 28) +
    dryer(226, 24, 128, 28) +
    lab(110, 138, 'mẻ có đảo', 'stirred batch', GREEN, 22) +
    lab(290, 138, 'mẻ không đảo', 'unstirred', SLATE, 22) +
    lab(200, 190, 'cách kiểm nào chắc nhất?', 'which test is best?', RED, 22),
    224
  );

  var figP1 = card(
    dryer(114, 22, 172, 32, { vapor: true }) +
    lab(200, 138, 'gió 43 °C · hạt chỉ 33 °C', 'air 43 °C · grain stays 33 °C', BLUE, 22) +
    lab(200, 190, 'vì sao hạt vẫn 33 °C?', 'why is grain cooler than air?', RED, 22),
    224
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Gió 80 °C hai giờ xong,', 'Blast 80 °C air for two hours,', INK, 22) +
    lab(200, 102, 'gạo xay ra vẫn y vậy thôi!', 'milled rice turns out the same!', BLUE, 22) +
    lab(200, 184, 'Bạn Khang sai ở đâu?', 'Where is Khang wrong?', RED, 22),
    224
  );

  var figP3 = card(
    dryer(114, 22, 172, 38, { noArrow: true }) +
    lab(200, 138, 'cúp điện · quạt đứng đêm', 'power out · fan off all night', SLATE, 22) +
    lab(200, 190, 'chuyện gì dễ xảy ra?', 'what is likely to happen?', RED, 22),
    224
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '100 kg nước · 2 500 kJ/kg', '100 kg water · 2,500 kJ/kg', INK, 22) +
    lab(200, 110, 'Trấu: 12 500 kJ · dùng 1/2', 'Husk: 12,500 kJ · 1/2 used', BLUE, 22) +
    lab(200, 194, 'cần đốt mấy kg trấu?', 'how many kg of husk?', RED, 22),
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
      ['A', '58', '30'],
      ['B', '41', '70'],
      ['C', '42', '35'],
      ['D', '55', '65']
    ];
    var s = lab(52, 28, 'Lò', 'Dryer', SLATE, 22) +
      lab(180, 28, 'Gió (°C)', 'Air (°C)', SLATE, 22) +
      lab(320, 28, 'Dày (cm)', 'Depth (cm)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 58, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-dryer="' + r[0] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(180, y0 + 24, r[1], INK, 22) +
        same(320, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 354, 'gió ≤ 43 °C · dày ≤ 40 cm?', 'air ≤ 43 °C · ≤ 40 cm?', RED, 22), 394);
  })();

  var figA1 = card(
    dryer(46, 26, 134, 28, { noArrow: true }) +
    rect(128, 36, 36, 12, '#ffffff', INK, 1.8, 2) +
    dryer(220, 26, 134, 28) +
    rect(268, 12, 36, 12, '#ffffff', INK, 1.8, 2) +
    lab(112, 138, 'trái: giấy im', 'left: still', AMBER, 22) +
    lab(288, 138, 'phải: đều', 'right: even', GREEN, 22) +
    lab(200, 190, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    224
  );

  var figA2 = card(
    rect(48, 38, 92, 64, '#dbeafe', BLUE, 2, 6) +
    fan(244, 70, 22) +
    rect(276, 38, 92, 64, '#dbeafe', BLUE, 2, 6) +
    lab(94, 138, 'không quạt', 'no fan', SLATE, 22) +
    lab(300, 138, 'có quạt', 'with fan', BLUE, 22) +
    lab(200, 190, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    224
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Trải lúa ra giữa lộ phơi', 'Spread paddy on the road', INK, 22) +
    lab(200, 104, 'cho mau, khỏi tốn trấu!', 'to dry fast, save husk!', INK, 22) +
    lab(200, 186, 'Con trả lời em nhỏ sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altDryer = q('Mặt cắt lò sấy lúa có ô lửa trấu đỏ cam, quạt xám ba cánh, sàn lỗ chấm đen, lớp lúa vàng và hơi nước xanh bay lên.', 'Cross-section of a rice dryer with brick husk fire, grey fan, perforated floor, yellow paddy layer, and rising blue vapor.');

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
    id: 'p8-rice-dryer',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Sự truyền nhiệt: lò sấy lúa chỉ đốt ô trấu nhỏ mà lắp cây quạt lớn hơn cái bàn để làm gì?',
      'Heat transfer extension: a rice dryer burns a small husk fire yet runs a fan bigger than a table—why?'
    ),
    terms: [
      q('đối lưu', 'convection'),
      q('dẫn nhiệt', 'conduction'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('bay hơi', 'evaporation'),
      q('nhiệt độ', 'temperature')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Tự Tôi', verified: '2026-12-31', title: q('Phơi lúa sao cho xay ít gãy', 'Sun-drying paddy so it mills with fewer broken grains (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=G3WuZmwcxdI' },
      { kind: 'video', lang: 'en', source: 'International Rice Research Institute', verified: '2026-12-31', title: q('Các cách làm khô lúa (tiếng Anh)', 'Paddy drying methods'), url: 'https://www.youtube.com/watch?v=95xwlAD3z-Y' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Vụ Hè Thu, lúa vừa gặt xong thì trời mưa dầm, không phơi được. Chú Sáu chở lúa tới lò sấy đầu xóm. Lửa trấu cháy trong một ô gạch nhỏ xíu, mà cây quạt thì bự hơn cái bàn, chạy ù ù cả đêm.',
          'In the summer-autumn harvest, steady rain stops sun-drying. Uncle Sau hauls his paddy to the village dryer. Husk fire burns in a tiny brick box, yet the fan is bigger than a table and roars all night.'
        ),
        prompt: q(
          'Muốn lúa khô thì đốt cho nóng là được, cần chi cây quạt bự vậy?',
          'If drying just needs heat, why does the dryer need such a huge fan?'
        ),
        figure: { svg: figHook, alt: q('Ô lửa trấu nhỏ, quạt lớn và thùng lúa vàng có mũi tên gió cam, hỏi sao cần cây quạt thật lớn.', 'Small husk fire, huge fan, and yellow paddy bin with warm arrows, asking why such a huge fan is needed.') },
        options: [
          { text: q('Cây quạt lớn thổi thật mạnh để làm vỡ vỏ trấu bên ngoài giúp hạt lúa mau thành gạo trắng', 'The huge fan blows hard to crack off the outer husk so paddy turns into white rice quickly') },
          { text: q('Quạt đẩy dòng khí ấm len qua lớp lúa để đưa nhiệt tới hạt và chở hơi nước bay đi', 'The fan pushes warm air through the paddy to carry heat to grains and sweep vapor away') },
          { text: q('Cây quạt lớn chỉ có mỗi tác dụng thổi tắt bớt tàn lửa trấu khỏi bay sang nhà hàng xóm', 'The huge fan only serves to blow out glowing husk sparks before they drift to neighbors') }
        ],
        answer: 1,
        reveal: q(
          'Không khí dẫn nhiệt kém nên đốt nóng đứng yên sẽ truyền nhiệt rất chậm. Cây quạt đẩy dòng không khí ấm len qua từng khe hạt lúa bằng đối lưu: vừa mang nhiệt tới hạt, vừa chở hơi nước thoát ra ngoài.',
          'Air conducts heat poorly, so still hot air warms paddy very slowly. The fan drives warm air through every gap by convection, delivering heat to the grains while carrying water vapor away.'
        )
      },

      explore: {
        intro: q(
          'Mẻ mẫu giả sử: lớp lúa dày 30 cm, gió 42 °C, 100 kg lúa có 24 kg nước, sấy khô mất 8 giờ. Đoán trước rồi xem.',
          'Supposed baseline: 30 cm paddy layer, 42 °C air, 24 kg water per 100 kg paddy, dries in 8 hours. Guess first.'
        ),
        widget: 'p8-rice-dryer/lab',
        tasks: [
          { id: 'p8sl-t1', auto: true, text: q('Mở Mẻ lúa khô mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the paddy batch dry faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8sl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8sl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong lò sấy, nhiệt đi từ ô lửa tới hạt lúa bằng đường nào, và nước rời hạt bằng đường nào?', 'Answer for yourself, then tick: in the dryer, how does heat get from the fire to the grain, and how does water leave the grain?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Gió ấm đối lưu: vừa đưa nhiệt, vừa chở hơi nước', 'Warm convection airflow: delivers heat and carries vapor'),
            items: [
              { svg: figConvect, alt: altDryer,
                text: q('Lúa mới gặt chứa nhiều nước, cả ngoài vỏ lẫn sâu trong ruột hạt.', 'Freshly harvested paddy holds lots of water both on the husk and inside the kernel.') },
              { svg: figConvect, alt: altDryer,
                text: q('Muốn nước **bay hơi** phải đưa **năng lượng nhiệt** tới hạt, mà không khí **dẫn nhiệt** kém.', 'Making water **evaporate** needs **thermal energy** at the grain, yet air **conducts** poorly.') },
              { svg: figConvect, alt: altDryer,
                text: q('Quạt đẩy dòng khí ấm len qua khe lúa: đó là truyền nhiệt bằng **đối lưu**.', 'The fan pushes warm air through the grain bed: heat transfer by **convection**.') },
              { svg: figConvect, alt: altDryer,
                text: q('Gió làm hai việc cùng lúc: đem nhiệt tới hạt và chở hơi nước bay đi.', 'Airflow does two jobs at once: brings heat to grains and carries vapor away.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lúa khô là hết sạch nước? Không: 100 kg lúa sấy xong để cất vẫn còn khoảng 14 kg nước.', 'Is dry paddy completely water-free? No: 100 kg of stored dry paddy still holds about 14 kg of water.') },
          {
            type: 'check',
            question: mc('p8sl-c1', 'explain',
              q('Giả sử một mẻ lúa dày 35 cm, gió ấm thổi từ dưới lên suốt 6 giờ; hạt ở đáy đã khô, còn hạt trên mặt vẫn ẩm nhiều. Vì sao?',
                'Suppose a 35 cm paddy bed gets warm air from below for 6 hours; bottom grains are dry while top grains stay very damp. Why?'),
              [
                [q('Hạt lúa ở dưới đáy nhỏ hơn hạt trên mặt nên nước trong hạt đáy bay ra hết trước', 'Grains at the bottom are smaller than top grains, so their water evaporates much sooner'),
                  q('Cùng một mẻ lúa thì cỡ hạt giống nhau — khi gió ấm đi qua lớp lúa dày từ dưới lên, gió thay đổi ra sao?', 'Grains in one batch are the same size—how does the warm air change as it climbs through the wet paddy?')],
                [q('Bức xạ nhiệt từ mái tôn phía trên làm lớp lúa mặt trên hút thêm hơi ẩm từ không khí', 'Thermal radiation from the tin roof above makes top grains soak up extra moisture from air'),
                  q('Bức xạ nhiệt làm ấm thêm chứ không làm hạt ẩm thêm — gió ấm đi từ đáy lên mặt đã mất gì và nhận gì?', 'Radiation warms rather than wets—what did the rising air lose and pick up before reaching the top?')],
                [q('Gió ấm lên tới lớp trên thì đã nguội bớt và ôm sẵn nhiều hơi nước từ lớp lúa dưới', 'Warm air cools as it rises and already carries plenty of vapor from lower layers'),
                  q('Lớp đáy đón gió ấm và khô trước; lên tới mặt trên, gió đã nguội và ẩm hơn nên làm khô chậm hơn.', 'Bottom grains meet warm, dry air first; reaching the top, the air is cooler and damper, drying slower.'), true],
                [q('Sàn lỗ ở đáy lò hút ngược toàn bộ nước từ trên mặt chảy thành dòng thấm xuống đáy', 'The perforated floor drains water straight down from the top layer as a liquid'),
                  q('Nếu nước chảy dồn xuống đáy thì lớp đáy phải ướt hơn chứ — sao thực tế đáy lại khô trước mặt?', 'If water drained to the bottom, the bottom would be wetter—why is the bottom actually drier?')]
              ],
              q('Gió ấm thổi từ đáy đi lên nhường nhiệt cho lớp lúa dưới và mang theo hơi nước của lớp dưới. Khi lên tới mặt trên, gió đã nguội bớt và ẩm hơn nên làm khô lớp trên chậm hơn.',
                'Warm air enters from below, giving heat to lower grains and picking up their vapor. By the time it reaches the top, the air is cooler and damper, so top grains dry more slowly.'),
              { svg: figC1, alt: q('Lò sấy có lớp lúa dày 35 cm và gió cam thổi từ dưới lên, đáy khô còn mặt ẩm, hỏi vì sao.', 'Dryer with 35 cm paddy layer and upward warm arrows, bottom dry and top damp, asking why.') })
          },
          {
            type: 'chain',
            title: q('Nước vỏ bay mau, nước ruột bay chậm — số thật IRRI', 'Surface water leaves fast, core water slowly—IRRI numbers'),
            items: [
              { svg: figRealNum, alt: q('Số liệu IRRI: lúa mới gặt 24–26 kg nước mỗi 100 kg, sấy về 14 kg; lò sàn phẳng gió dưới 43 °C, lớp lúa không quá 40 cm.', 'IRRI data: harvest 24–26 kg water per 100 kg, store at 14 kg; flatbed air below 43 °C, depth at most 40 cm.'),
                text: q('Nước ngoài vỏ bay mau; nước trong ruột hạt phải đi ra vỏ rồi mới bay nên chậm hơn.', 'Water on the outer husk evaporates fast; core water must travel to the surface first, so it leaves slowly.') },
              { svg: figRealNum, alt: altDryer,
                text: q('Số liệu IRRI: 100 kg lúa mới gặt có 24–26 kg nước; sấy cất đưa về khoảng 14 kg nước.', 'IRRI data: 100 kg freshly harvested paddy holds 24–26 kg water; safe storage brings it near 14 kg.') },
              { svg: figRealNum, alt: altDryer,
                text: q('Lò sàn phẳng cho lúa giống dùng **nhiệt độ** gió dưới 43 °C, lớp lúa dày không quá 40 cm.', 'Flatbed dryers for seed paddy keep air **temperature** below 43 °C and bed depth at most 40 cm.') },
              { svg: figRealNum, alt: altDryer,
                text: q('Một mẻ sấy thường kéo dài khoảng 6 tới 12 giờ, không khí được làm ấm vừa phải.', 'A batch typically runs 6 to 12 hours using gently warmed air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Khói trấu chui vô lúa mới làm khô? Không: cái làm khô là nhiệt và gió, khói chỉ làm lúa ám mùi.', 'Does husk smoke dry the paddy? No: heat and airflow dry the grains; smoke only leaves an odor.') },
          {
            type: 'check',
            question: mc('p8sl-c2', 'real-world',
              q('Giả sử chủ lò muốn biết đảo lúa giữa chừng có làm mẻ lúa khô đều hơn không. Cách kiểm nào chắc nhất?',
                'Suppose a dryer owner wants to check whether stirring mid-batch makes paddy dry more evenly. Which test is best?'),
              [
                [q('Hai mẻ cùng lúa, dày, gió, giờ; một mẻ đảo, một mẻ không; đo hạt đáy, giữa và mặt cả hai', 'Run two matched batches, stir one mid-way, and measure bottom, middle, and top layers'),
                  q('Giữ giống mọi điều kiện, chỉ đổi việc đảo lúa và đo đủ ba tầng ở cả hai mẻ mới so chính xác.', 'Matching everything except stirring and checking all three layers in both batches gives a clear answer.'), true],
                [q('Chỉ sấy một mẻ có đảo giữa chừng rồi bốc một nắm lúa trên mặt đem đo độ khô xem đạt chưa', 'Dry just one stirred batch and measure a single handful from the top to see if it feels dry'),
                  q('Không có mẻ không đảo để đối chiếu và chỉ đo mỗi mặt trên thì sao biết có khô đều hơn không?', 'Without an unstirred batch to compare and without checking bottom grains, can you test evenness?')],
                [q('Cho mẻ có đảo sấy suốt 10 giờ, còn mẻ không đảo chỉ sấy 6 giờ rồi đo so sánh hai mẻ với nhau', 'Run the stirred batch for 10 hours and the unstirred batch for 6 hours, then compare both'),
                  q('Hai mẻ sấy khác thời gian nhau thì sao biết khác biệt là do đảo lúa hay do sấy lâu hơn?', 'Different drying times mix up the effect of stirring with the effect of extra hours.')],
                [q('Đi hỏi thăm mấy chủ lò sấy quanh vùng xem trước giờ họ thích đảo lúa hay để yên hơn', 'Ask nearby dryer owners whether they prefer stirring paddy or leaving it alone'),
                  q('Ý kiến quen tay của người khác có thay được phép đo trực tiếp trên hai mẻ đối chứng không?', 'Can personal preference replace direct measurements on two matched batches?')]
              ],
              q('Cần sấy hai mẻ cùng giống lúa, độ dày, gió và thời gian; chỉ một mẻ đảo giữa chừng rồi đo hạt ở cả đáy, giữa và mặt của hai mẻ để so độ đều.',
                'Dry two batches with identical paddy, depth, airflow, and time, stir only one mid-way, and measure bottom, middle, and top grains in both to compare evenness.'),
              { svg: figC2, alt: q('Hai lò sấy bên cạnh nhau: mẻ có đảo và mẻ không đảo, hỏi cách kiểm nào chắc nhất.', 'Two dryers side by side: stirred batch vs unstirred batch, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo lên đống lúa hay bồn chứa vì hạt lún như cát dễ vùi người; đứng xa quạt, dây cu-roa, ô lửa; chỉ xem khi có người lớn.', 'Never climb paddy piles or bins—grains sink like sand and can bury a person; stay clear of fans, belts, and fire; watch only with an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đối lưu gió ấm, chở hơi nước, vỏ bay mau ruột chậm, lúa giống dưới 43 °C và không quá 40 cm.', 'Summary of four points: warm convection, carries vapor, husk dries faster than core, seed paddy under 43 °C and 40 cm.') },
        keyPoints: [
          { svg: figConvect, alt: altDryer,
            text: q('Quạt đẩy dòng khí ấm qua lớp lúa là truyền nhiệt bằng đối lưu.', 'Pushing warm air through the paddy bed transfers heat by convection.') },
          { svg: figConvect, alt: altDryer,
            text: q('Gió vừa đưa nhiệt tới hạt, vừa chở hơi nước thoát ra ngoài.', 'Airflow both delivers heat to grains and carries water vapor away.') },
          { svg: figRealNum, alt: altDryer,
            text: q('Nước ngoài vỏ bay mau, nước trong ruột hạt đi ra chậm hơn.', 'Outer husk water leaves fast; inner kernel water leaves more slowly.') },
          { svg: figRealNum, alt: altDryer,
            text: q('Lò sàn phẳng lúa giống: gió dưới 43 °C, dày ≤ 40 cm.', 'Flatbed seed dryers keep air under 43 °C and depth ≤ 40 cm.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nối Sự truyền nhiệt: ôn đối lưu, dẫn nhiệt kém của không khí và bức xạ nhiệt.', 'Links to How heat travels: convection, air’s poor conduction, and radiation.') },
          { lesson: 'p8-thermal-energy', note: q('Nối Năng lượng nhiệt: hiểu nhiệt năng dùng cho bay hơi và biến đổi nội năng.', 'Links to Thermal energy: thermal energy used in evaporation and internal energy.') }
        ]
      },

      practice: {
        questions: [
          mc('p8sl-p1', 'connect',
            q('Nối bài Năng lượng nhiệt: giả sử gió thổi vào 43 °C nhưng lúc lúa còn ướt nhiều, nhiệt kế cắm giữa lớp lúa chỉ giữ 33 °C suốt mấy giờ. Vì sao hạt chưa nóng bằng gió?',
              'Link to Thermal energy: suppose 43 °C air enters, yet while paddy is very wet a thermometer inside stays at 33 °C for hours. Why do grains stay cooler than the air?'),
            [
              [q('Gió ấm 43 °C không hề truyền năng lượng nhiệt nào vào hạt lúa mà đi thẳng ra ngoài', 'The 43 °C air passes straight out without transferring any thermal energy to the grains'),
                q('Nếu gió không truyền nhiệt cho lúa thì nước trong hạt có nhận được năng lượng để bay hơi không?', 'If the air transferred no heat to the paddy, how could water evaporate from the grains?')],
              [q('Phần lớn nhiệt gió đưa tới đang dùng để làm nước bay hơi nên chưa làm hạt nóng thêm', 'Most heat from the air goes into evaporating water instead of heating the grains'),
                q('Khi nước đang bay hơi mạnh, năng lượng nhiệt từ gió dùng cho sự bay hơi nên nhiệt độ hạt giữ thấp hơn gió.', 'During rapid evaporation, heat from the air drives phase change, keeping grain temperature below air temperature.'), true],
              [q('Vỏ trấu của hạt lúa hoàn toàn ngăn nhiệt đi vào nên nhiệt kế bên trong không thể tăng thêm', 'Rice husks completely block heat from entering, so the thermometer inside can never rise'),
                q('Nếu vỏ trấu chặn hết nhiệt thì hạt lúa có khô được và ấm lên về cuối mẻ sấy không?', 'If husks blocked all heat, could the paddy ever dry or warm up near the end of the batch?')],
              [q('Nhiệt kế cắm trong lúa bị nước làm ướt đầu đo nên lúc nào cũng báo thấp hơn đúng 10 °C', 'A wet thermometer in damp paddy always reads exactly 10 °C too low by mistake'),
                q('Nhiệt kế vẫn đo đúng nhiệt độ của hạt và nước quanh nó — năng lượng nhiệt từ gió đang đi vào quá trình nào?', 'The thermometer reads the real grain temperature—what process is absorbing the thermal energy from the air?')]
            ],
            q('Lúc lúa còn nhiều nước, năng lượng nhiệt gió ấm đưa tới chủ yếu dùng để làm nước bay hơi chứ chưa làm tăng nhiệt độ hạt, nên hạt giữ ở khoảng 33 °C thấp hơn gió 43 °C.',
              'While paddy is still very wet, thermal energy delivered by the 43 °C air goes mainly into evaporating water rather than raising grain temperature, keeping the bed near 33 °C.'),
            { svg: figP1, alt: q('Lò sấy có gió 43 °C nhưng lớp lúa đang bay hơi mạnh chỉ giữ 33 °C, hỏi vì sao hạt chưa nóng bằng gió.', 'Dryer with 43 °C air while evaporating paddy stays at 33 °C, asking why grains stay cooler than air.') }),
          mc('p8sl-p2', 'find-error',
            q('Bạn Khang nói: "Đốt cho gió lên 80 °C thì hai giờ là xong, gạo xay ra vẫn y vậy, lại đỡ tốn công." Khang sai ở đâu?',
              'Khang says: "Heat the air to 80 °C to finish in two hours—the milled rice turns out the same and saves work." Where is Khang wrong?'),
            [
              [q('Gió 80 °C vẫn còn quá nguội nên không đủ nhiệt làm nước trong lúa bay hơi trong hai giờ', '80 °C air is still too cool to evaporate water from paddy in two hours'),
                q('Lò trong phần giảng dùng gió bao nhiêu độ? Vậy 80 °C là quá nguội hay quá nóng?', 'What air temperature does the dryer in the lesson use? So is 80 °C too cool or too hot?')],
              [q('Gió nóng 80 °C làm quạt quay chậm lại nên không thổi được hơi nước bay ra khỏi thùng lúa', '80 °C air makes the fan spin slower so it cannot push water vapor out of the bin'),
                q('Quạt chạy bằng điện hay bằng độ nóng của gió? Con thử nghĩ tới từng hạt lúa thay vì cây quạt.', 'Does the fan run on electricity or on hot air? Think about each grain instead of the fan.')],
              [q('Đốt gió tới 80 °C thì toàn bộ nước trong ruột hạt sẽ đóng cứng lại khiến lúa không khô nổi', 'Heating air to 80 °C freezes water inside the kernel so the paddy cannot dry at all'),
                q('Nước gặp nóng thì đóng cứng hay bay hơi? Con thử nghĩ xem vỏ và ruột hạt có khô cùng lúc không.', 'Does heat make water harden or evaporate? Consider whether husk and core dry at the same time.')],
              [q('Gió quá nóng làm vỏ khô gắt khi ruột còn ẩm nên hạt nứt, xay ra gãy; lúa giống mất nảy mầm', 'Overheating dries husks while cores stay wet, cracking rice and hurting seed'),
                q('Sấy quá nóng tạo chênh ẩm mạnh khiến hạt nứt gãy khi xay và làm lúa giống mất sức nảy mầm.', 'Overheating creates severe moisture stress that cracks kernels during milling and ruins seed germination.'), true]
            ],
            q('Gió 80 °C quá nóng làm lớp ngoài khô co gấp trong khi ruột hạt còn ẩm, gây nứt hạt nên xay ra gãy nát nhiều; với lúa giống, nhiệt độ cao còn làm mất sức nảy mầm.',
              '80 °C air dries the outer shell far faster than the moist core, cracking kernels so they break when milled; for seed paddy, excessive heat also destroys germination.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khang đòi đốt gió 80 °C hai giờ cho mau, hỏi Khang sai ở đâu.', 'Box quoting Khang wanting 80 °C air for two hours, asking where Khang is wrong.') }),
          mc('p8sl-p3', 'what-if',
            q('Giả sử mới sấy được một giờ, lúa còn ướt nhiều thì cúp điện, quạt đứng tới sáng mà lúa vẫn để nguyên thành đống dày. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose power fails after one hour while paddy is still very wet, the fan stops till morning, and the thick pile is left untouched. What likely happens, and why?'),
            [
              [q('Hạt còn sống hô hấp toả nhiệt, không gió mang đi nên giữa đống nóng lên, lúa dễ ố vàng và mốc', 'Respiring wet grains release heat; with no airflow, the pile warms, yellows, and molds'),
                q('Không có đối lưu giải nhiệt và thoát ẩm, đống lúa ướt ấm lên nhanh, hạt dễ ố vàng và mốc.', 'Without airflow carrying heat and moisture away, a wet pile warms up, causing yellowing and mold.'), true],
              [q('Đống lúa dày sẽ tự khô sạch tới sáng vì không khí đứng yên bên trong hút hết nước ra ngoài', 'The thick pile dries completely by morning because still trapped air absorbs all the water'),
                q('Không khí đứng yên trong đống lúa ướt đã bão hoà hơi nước — không có quạt thì hơi nước thoát đi đâu?', 'Still air inside a wet pile quickly fills with vapor—without airflow, where can the moisture go?')],
              [q('Nhiệt độ giữa đống lúa ướt sẽ tụt xuống lạnh ngắt tới sáng nên hạt lúa tự giữ nguyên màu trắng đẹp', 'The center of the wet pile cools down chilly by morning, keeping every grain bright and clean'),
                q('Hạt lúa mới gặt là vật sống hay vật chết? Vật sống thì có toả nhiệt ra không?', 'Is a freshly cut grain alive or dead? Do living things give off heat?')],
              [q('Hạt lúa ướt sẽ hút thêm không khí rồi nở to gấp đôi làm bật tung hết sàn lỗ của lò sấy', 'Wet grains absorb air and double in size, popping the perforated dryer floor loose'),
                q('Hạt lúa đã ướt sẵn từ trước — nguy cơ thật sự khi ủ lúa ẩm lâu không có gió là gì?', 'The paddy was already wet—what real spoilage happens when damp grain sits warm without airflow?')]
            ],
            q('Hạt lúa mới gặt còn sống nên tiếp tục hô hấp và toả nhiệt. Khi cúp điện không có gió chở nhiệt và hơi nước đi, giữa đống lúa ướt nóng ẩm lên nhanh khiến hạt dễ bị ố vàng và mốc.',
              'Freshly harvested grains are alive and keep respiring, releasing heat. Without airflow to carry away heat and moisture, the damp pile warms up and grains quickly yellow and mold.'),
            { svg: figP3, alt: q('Lò sấy cúp điện không có mũi tên gió, lớp lúa dày ướt để nguyên tới sáng, hỏi chuyện gì dễ xảy ra.', 'Dryer with power off and no airflow arrows over thick wet paddy till morning, asking what happens.') }),
          {
            id: 'p8sl-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử làm bay 1 kg nước cần 2 500 kJ; đốt 1 kg trấu toả 12 500 kJ nhưng chỉ một nửa làm bay nước. Làm bay 100 kg nước cần mấy kilôgam trấu?',
              'Suppose evaporating 1 kg of water needs 2,500 kJ; burning 1 kg of husk releases 12,500 kJ, with half usable for evaporation. How many kilograms of husk evaporate 100 kg of water?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 100 kg nước, 2 500 kJ mỗi kg, trấu 12 500 kJ dùng một nửa, hỏi cần đốt mấy kg trấu.', 'Box showing 100 kg water, 2,500 kJ/kg, husk 12,500 kJ half usable, asking kg of husk needed.') },
            answer: 40, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 20, feedback: q('20 kg là khi toàn bộ nhiệt trấu đều dùng được — đề cho chỉ một nửa nhiệt đó làm bay nước, nên cần đốt gấp mấy lần?', '20 kg assumes all husk heat goes into drying—since only half is usable, how many times more husk is needed?') },
              { value: 10, feedback: q('Con đã nhân đôi nhiệt có ích của trấu thay vì chia đôi — chỉ một nửa nhiệt dùng được thì lượng trấu phải tăng lên chứ?', 'You doubled the usable heat per kg instead of halving it—with only half usable, should husk mass increase?') },
              { value: 5, feedback: q('5 là số kilôgam nước mà 1 kg trấu làm bay nếu không hao — đề hỏi cho cả 100 kg nước và chỉ dùng một nửa nhiệt?', '5 is the water 1 kg of husk could evaporate with no loss—here you must evaporate 100 kg using half the heat?') }
            ],
            wrongFeedback: q('Con thử hỏi: 1 kg trấu thật sự làm bay được mấy kilôgam nước, sau khi đã trừ phần nhiệt hao?', 'Ask yourself: after the wasted heat is taken away, how many kilograms of water can 1 kg of husk really evaporate?'),
            hint: q('Trong hai con số kJ của đề, số nào là nhiệt cần, số nào là nhiệt có, và số nào còn bị hao?', 'Of the two kJ numbers, which is heat needed, which is heat supplied, and which one is partly wasted?'),
            explain: q('Tổng nhiệt cần: 100 × 2 500 = 250 000 kJ. Nhiệt dùng được từ 1 kg trấu: 12 500 : 2 = 6 250 kJ. Lượng trấu cần đốt: 250 000 : 6 250 = 40 kg.',
              'Total heat needed: 100 × 2,500 = 250,000 kJ. Usable heat per kg of husk: 12,500 ÷ 2 = 6,250 kJ. Husk needed: 250,000 ÷ 6,250 = 40 kg.')
          },
          {
            id: 'p8sl-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng theo đường đi của dòng gió ấm trong lò sấy lúa.',
              'Put the 5 stages along the path of warm air in a rice dryer in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Trấu cháy làm không khí nóng lên', 'Burning husk heats up the air') },
              { text: q('Quạt đẩy gió ấm vào hầm dưới sàn lỗ', 'The fan pushes warm air under the perforated floor') },
              { text: q('Gió len lên giữa các hạt và nhường nhiệt cho hạt', 'Air rises between grains and passes heat to them') },
              { text: q('Nước trong hạt bay ra thành hơi', 'Water inside the grains evaporates into vapor') },
              { text: q('Gió mang hơi nước thoát lên khỏi mặt lúa', 'Air carries the vapor up out of the paddy surface') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Trấu cháy làm nóng khí -> quạt đẩy gió ấm xuống dưới sàn lỗ -> gió len qua hạt nhường nhiệt -> nước trong hạt bay hơi -> gió mang hơi nước thoát lên khỏi mặt lúa.',
              'Husk fire heats air -> fan pushes warm air under floor -> air passes heat to grains -> water evaporates -> air carries vapor out the top.')
          },
          mc('p8sl-p6', 'real-world',
            q('Bảng bốn lò sấy giả sử (gió 41 tới 58 °C, lớp lúa 30 tới 70 cm): cần cho lúa giống với gió không quá 43 °C và lớp lúa không quá 40 cm. Chọn lò nào?',
              'Table of four supposed dryers (air 41 to 58 °C, paddy 30 to 70 cm): seed paddy needs air at most 43 °C and depth at most 40 cm. Which dryer?'),
            [
              [q('Lò A, vì lớp lúa dày 30 cm là mỏng nhất bảng nên gió đi qua rất dễ dàng', 'Dryer A, because its 30 cm layer is the thinnest in the table so air passes easily'),
                q('Lò A có lớp lúa 30 cm đạt mức không quá 40 cm, nhưng gió 58 °C có đạt mức không quá 43 °C không?', 'Dryer A passes the 40 cm depth rule, yet does 58 °C air stay at or below 43 °C?')],
              [q('Lò B, vì nhiệt độ gió 41 °C là mức êm dịu nhất trong cả bảng', 'Dryer B, because 41 °C air is the gentlest temperature in the whole table'),
                q('Lò B có gió 41 °C đạt, nhưng lớp lúa dày 70 cm có đạt mức không quá 40 cm không?', 'Dryer B passes the 43 °C air rule, yet does a 70 cm depth fit within 40 cm?')],
              [q('Lò C, vì gió 42 °C không quá 43 °C và lớp lúa dày 35 cm không quá 40 cm', 'Dryer C, since 42 °C air stays ≤ 43 °C and 35 cm depth stays ≤ 40 cm'),
                q('Lò C đạt cả hai yêu cầu cho lúa giống: gió 42 °C (≤ 43 °C) và lớp lúa 35 cm (≤ 40 cm).', 'Dryer C meets both seed-paddy limits: 42 °C air (≤ 43 °C) and 35 cm depth (≤ 40 cm).'), true],
              [q('Lò D, vì gió 55 °C và lớp lúa dày 65 cm sấy được nhiều lúa một mẻ', 'Dryer D, because 55 °C air and 65 cm depth hold a large batch at once'),
                q('So cả 55 °C và 65 cm của Lò D với giới hạn 43 °C và 40 cm xem có đạt mục nào không?', 'Check 55 °C and 65 cm for Dryer D against 43 °C and 40 cm—does either pass?')]
            ],
            q('Chỉ Lò C đạt cả hai ngưỡng cho lúa giống: gió 42 °C (≤ 43 °C) và lớp lúa 35 cm (≤ 40 cm). Lò A quá nóng (58 °C), Lò B quá dày (70 cm), Lò D vượt cả hai.',
              'Only Dryer C meets both limits: 42 °C air (≤ 43 °C) and 35 cm depth (≤ 40 cm). Dryer A is too hot (58 °C), B is too deep (70 cm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn lò sấy giả sử: A 58 °C 30 cm; B 41 °C 70 cm; C 42 °C 35 cm; D 55 °C 65 cm.', 'Table of four supposed dryers: A 58 °C 30 cm; B 41 °C 70 cm; C 42 °C 35 cm; D 55 °C 65 cm.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài xóm: một góc lò sấy luôn ướt, thử gió quạt với khăn ướt và câu hỏi của em nhỏ đòi phơi lúa giữa lộ.',
          'Three supposed village cases: a dryer corner that stays wet, testing a fan on wet cloths, and a younger kid wanting to dry paddy on the road.'
        ),
        questions: [
          mc('p8sl-a1', 'real-world',
            q('Giả sử hai lò cùng kiểu, cùng lúa, cùng gió; lò trái mẻ nào cũng ướt đúng một góc, giấy đặt góc đó nằm im, sàn đầy rơm vụn; lò phải khô đều. Nghi gì, kiểm sao?',
              'Suppose two identical dryers run equal batches; the left one always leaves one wet corner where test paper lies flat over chaff-choked holes, while the right dries evenly. Suspect and test?'),
            [
              [q('Nghi quạt lò trái bị yếu đi một nửa; thay cây quạt lớn hơn mà vẫn để nguyên lớp rơm dưới sàn', 'Suspect the left fan lost half its power; fit a bigger fan while leaving the chaff on the floor'),
                q('Quạt yếu thì chỉ một góc bị ướt hay cả lò đều chậm khô? Góc ướt có gì khác các góc còn lại?', 'Would a weak fan leave one corner wet or slow the whole dryer? What is different about the wet corner?')],
              [q('Nghi rơm vụn bít lỗ sàn làm gió không qua; quét sạch góc đó, mẻ sau giữ y mọi thứ, thử giấy và đo lại', 'Suspect chaff blocks floor holes; sweep it clean, match the next batch, and retest paper and grain'),
                q('Giấy nằm im cho thấy mất gió đúng góc đầy rơm; quét sạch rồi giữ nguyên mẻ sau để kiểm lại giấy và độ khô.', 'Flat paper signals zero airflow at the chaff spot; sweeping and retesting an identical batch checks it directly.'), true],
              [q('Nghi hạt lúa đổ vào góc đó ướt gấp đôi chỗ khác; đốt lửa trấu nóng gấp đôi cho cả lò ở mẻ sau', 'Suspect grains poured in that corner were twice as wet; double the husk fire for the whole dryer next batch'),
                q('Mẻ nào cũng đổ lúa mới mà vẫn ướt đúng một góc, vậy chỗ lạ nằm ở hạt lúa hay ở cái lò?', 'Every batch is new paddy, yet the same corner stays wet. So is the fault in the grain or in the dryer?')],
              [q('Nghi tờ giấy thử gió bị ẩm nên nặng quá không bay lên; đổi sang tờ giấy mỏng hơn là hạt sẽ tự khô', 'Suspect the test paper was damp and too heavy to lift; using thinner paper will make the paddy dry'),
                q('Đổi tờ giấy thử có làm dòng khí ấm thổi xuyên qua góc lúa đang bị ướt được không?', 'Would swapping the test paper create airflow through the wet corner of the paddy bed?')]
            ],
            q('Giấy nằm im ngay góc có rơm vụn cho thấy lỗ sàn chỗ đó bị bít nên gió không đi qua. Kiểm bằng cách quét sạch rơm vụn, giữ y mọi điều kiện ở mẻ sau rồi đặt lại tờ giấy và đo lại hạt ở góc ấy.',
              'Still paper over the chaff-filled corner points to blocked floor holes stopping airflow. Test by sweeping it clean, running the next batch identically, and rechecking the paper and corner grains.'),
            { svg: figA1, alt: q('Lò trái tờ giấy nằm im một góc, lò phải giấy bay lơ lửng đều, hỏi nghi gì và kiểm sao.', 'Left dryer with flat paper at one corner vs right dryer with fluttering paper, asking what to suspect and test.') }),
          mc('p8sl-a2', 'real-world',
            q('Giả sử nhóm con muốn kiểm xem gió quạt có làm khăn ướt khô mau hơn không. So sao cho công bằng?',
              'Suppose your group wants to test whether fan breeze dries a wet cloth faster. How do you compare fairly?'),
            [
              [q('Khăn có quạt trải phẳng ngoài sân nắng, khăn không quạt gấp nhỏ để trong góc phòng kín', 'Spread the fanned cloth flat in the sunny yard and fold the unfanned cloth in a closed corner'),
                q('Đổi luôn cả nắng, phòng và cách trải thì sao biết khăn khô mau là nhờ gió quạt?', 'Changing sun, room, and folding mixes their effects with the fan breeze.')],
              [q('Dùng một khăn bông dày cho bên có quạt và một khăn vải mỏng cho bên không quạt rồi so giờ khô', 'Use a thick terry towel for the fan side and a thin cloth for the no-fan side, then compare'),
                q('Hai khăn khác chất liệu và độ dày thì lượng nước giữ trong khăn ban đầu có giống nhau không?', 'Two cloths of different material and thickness hold different amounts of water—is that fair?')],
              [q('Chỉ treo đúng một khăn trước quạt, thấy khăn khô sau một giờ là kết luận quạt làm khô mau hơn', 'Hang just one cloth in front of a fan and, when dry in an hour, conclude fans dry faster'),
                q('Không có khăn thứ hai đặt chỗ không quạt để đối chiếu thì làm sao biết mau hơn hay chậm hơn?', 'Without a second unfanned cloth to compare against, how can you tell it dried faster?')],
              [q('Hai khăn cùng loại, cùng lượng nước, trải như nhau, cùng phòng, chỉ một có quạt; cân mỗi 15 phút, làm ba lần', 'Match two cloths, water, layout, and room; fan one only; weigh every 15 min in three trials'),
                q('Giữ giống loại khăn, lượng nước, cách trải và phòng, chỉ khác có quạt hay không, cân định kì và lặp ba lần.', 'Matching cloth, water, layout, and room while changing only the fan and weighing every 15 min across three trials is fair.'), true]
            ],
            q('Dùng hai khăn cùng loại, nhúng cùng lượng nước, trải giống nhau trong cùng phòng, chỉ một khăn có quạt; cân cả hai mỗi 15 phút và lặp lại ba lần để kết quả chắc chắn.',
              'Use two identical cloths with equal water, spread the same way in the same room, fan only one, weigh both every 15 minutes, and repeat three times.'),
            { svg: figA2, alt: q('Hai khăn ướt giống nhau: một không quạt, một có quạt xám thổi, hỏi so sao cho công bằng.', 'Two identical wet cloths: one without fan and one with grey fan, asking how to compare fairly.') }),
          {
            id: 'p8sl-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Trời nắng sẵn, trải lúa ra giữa lộ phơi cho mau, khỏi tốn trấu!" Con trả lời em nhỏ thế nào?',
              'A younger child says: "It is sunny—spread the paddy right on the road to dry fast and save husk!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi trải lúa ra giữa lộ phơi, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to spread paddy on the road, asking how you reply.') },
            points: [
              q('Trải lúa giữa lộ làm xe trượt té, gây tai nạn rất nguy hiểm.', 'Spreading paddy on the road makes vehicles skid and causes dangerous crashes.'),
              q('Mặt lộ nóng gắt và xe cán làm hạt lúa gãy nát, dính bụi bẩn.', 'Scorching asphalt and tires crush grains, break kernels, and add grit.'),
              q('Nên phơi trên sân nhà, trải mỏng, đảo thường; trời mưa thì đem sấy.', 'Dry on a home yard in a thin stirred layer, or use a dryer in rain.')
            ],
            model: q(
              'Không phơi ra lộ đâu em! Hạt lúa trơn lắm, xe chạy qua trượt té rất nguy hiểm. Lộ nhựa lại nóng gắt, xe cán qua làm lúa gãy nát và dơ nữa. Nhà mình phơi trên sân, trải mỏng rồi chịu khó đảo đều; bữa nào mưa thì chở ra lò sấy là an toàn nhất.',
              'Never dry paddy on the road! Grains are slippery and make bikes and cars skid into bad crashes. Hot asphalt and tires also crush grains and add dirt. Spread paddy thin on the home yard and rake it often, or take it to the dryer when it rains.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: phơi trên lộ gây trượt té nguy hiểm cho xe; mặt lộ nóng gắt và xe cán làm hạt gãy bẩn; nên phơi mỏng, đảo đều trên sân nhà hoặc sấy khi trời mưa.',
              'A strong reply covers three points: road paddy causes vehicle skids, hot roads and tires crush and dirty grains, and paddy belongs on a home yard stirred thinly or in a dryer during rain.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng lửa, không dùng quạt điện): nhúng ướt hai khăn vải nhỏ giống nhau rồi vắt như nhau; một khăn trải phẳng trên dây, một khăn gấp tư đặt cạnh; sờ cả hai sau 30, 60, 120 phút, ghi khăn nào còn ướt và ướt ở chỗ nào; viết 2 câu nối điều đó với lớp lúa mỏng và lớp lúa dày của chú Sáu.',
          'At-home task (no fire, no electric fan): wet two identical small cloths and wring them alike; hang one flat on a line and fold the other in quarters beside it; feel both after 30, 60, and 120 minutes, noting which stays wet and where; write 2 sentences linking this to Uncle Sau’s thin vs thick paddy layers.'
        )
      },

      review: {
        cards: [
          { id: 'p8sl-r1', front: q('Vì sao lò sấy lúa cần cây quạt lớn chứ không chỉ đốt nóng?', 'Why does a rice dryer need a large fan instead of heat alone?'),
            back: q('Không khí dẫn nhiệt kém nên quạt phải đẩy dòng khí ấm len qua lớp lúa bằng đối lưu: vừa đưa nhiệt tới hạt, vừa chở hơi nước bay đi.', 'Air conducts poorly, so the fan pushes warm air through the paddy by convection to deliver heat and sweep water vapor away.') },
          { id: 'p8sl-r2', front: q('Nước ở vỏ hạt và nước trong ruột hạt lúa bay hơi khác nhau thế nào?', 'How does evaporation differ between a grain’s outer husk and inner core?'),
            back: q('Nước ngoài vỏ bay mau, còn nước trong ruột phải đi dần ra tới vỏ rồi mới bay hơi được nên chậm hơn.', 'Surface husk water evaporates quickly, while core water must move outward to the surface first, leaving more slowly.') },
          { id: 'p8sl-r3', front: q('Theo IRRI, 100 kg lúa mới gặt và 100 kg lúa sấy để cất chứa khoảng bao nhiêu kilôgam nước?', 'According to IRRI, about how many kilograms of water are in 100 kg of freshly harvested vs stored paddy?'),
            back: q('Lúa mới gặt thường chứa 24–26 kg nước trong 100 kg; sấy để cất thì đưa về khoảng 14 kg nước.', 'Freshly harvested paddy typically holds 24–26 kg of water per 100 kg; safe storage brings it to about 14 kg.') },
          { id: 'p8sl-r4', front: q('Lò sấy sàn phẳng cho lúa giống theo IRRI giữ ngưỡng gió và độ dày lớp lúa thế nào?', 'What air temperature and paddy depth limits does IRRI set for flatbed seed-paddy dryers?'),
            back: q('Nhiệt độ gió dưới 43 °C, lớp lúa dày không quá 40 cm, một mẻ thường kéo dài khoảng 6–12 giờ.', 'Air temperature below 43 °C and paddy depth at most 40 cm, typically running 6–12 hours per batch.') },
          { id: 'p8sl-r5', front: q('Cần nhớ quy tắc an toàn nào khi tới gần lò sấy và đống lúa?', 'What safety rules apply near a rice dryer and grain piles?'),
            back: q('Không trèo lên đống lúa hay bồn chứa vì hạt lún như cát có thể vùi người; đứng xa quạt, dây cu-roa và ô lửa; chỉ xem cùng người lớn.', 'Never climb grain piles or bins because grains sink like sand and can bury you; stay away from fans, belts, and fire; watch only with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
