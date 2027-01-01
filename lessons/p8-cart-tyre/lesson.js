/* Lesson p8-cart-tyre (version 1): Bánh xe bò: sao thợ nung đỏ vành sắt rồi mới tròng vô?
 * Khoa học tự nhiên 8 — Mở rộng (Sự nở vì nhiệt).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Robin Wood, Wheelwright tyring a wheel (robin-wood.co.uk/wood-craft-blog/2012/08/30/wheelright-tyring-a-wheel/) [trích]:
 *   vành làm nhỏ hơn chu vi bánh chừng 1 inch (2,5 cm); nung nở, tròng vô, đổ nước để gỗ khỏi cháy nhiều và vành co lại ép bánh.
 * - Future Museum (Scotland), Hooping a wheel (futuremuseum.co.uk/.../hooping-a-wheel--lauder) [trích]:
 *   vành nhỏ hơn bánh chừng 1 inch; nguội co lại ép khít mối ghép và nan gỗ.
 * - Engineer Underground, Coefficient of Thermal Expansion Table (engineerunderground.com/reference/coefficient-of-thermal-expansion-table/) [trích]:
 *   thép thường dài 1 m nóng thêm 100 °C thì dài thêm chừng 1,2 mm.
 * - An toàn: NHS, Burns and scalds (nhs.uk/conditions/burns-and-scalds/) [trích]: bỏng xả nước mát 20 phút; QĐ 1166/QĐ-TTg (115, 113).
 * - Số liệu trong các bài toán và bảng so sánh là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|kg|g|%|°C|phút|ngày|tháng|câu|vòng|thanh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|kg|g|%|°C|minutes?|min|days?|months?|cases?|rings?|bars?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-cart-tyre/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', RED = '#dc2626', IRON_HOT = '#ea580c', IRON_COLD = '#475569';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.wheel(102, 92, 48, { spokes: 6 }) +
      t(102, 182, 'Bánh gỗ', 'Wood wheel', { size: 22, weight: 700, fill: INK }) +
      D.path('M200,18 V204', '#cbd5e1', 2) +
      D.ironBand(298, 92, 44, { hot: true, sw: 8 }) +
      D.flame(272, 148, 22) + D.flame(324, 148, 22) +
      t(298, 182, 'Vành nóng?', 'Hot band?', { size: 22, weight: 700, fill: IRON_HOT });
    return {
      svg: card(b, 214),
      alt: q('Bánh xe gỗ bên trái và vành sắt đang nung đỏ bên phải.',
        'A wooden cart wheel on the left and a red-hot iron band on the right.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'heat') {
      b = D.ironBand(96, 70, 34, { color: IRON_COLD, sw: 7 }) +
        arr(148, 70, 198, 70, RED) +
        D.ironBand(286, 70, 42, { hot: true, sw: 7 }) +
        D.flame(350, 92, 22) +
        t(96, 152, 'Nguội', 'Cold', { size: 22, weight: 700, fill: IRON_COLD }) +
        t(286, 152, 'Nở ra', 'Wider', { size: 22, weight: 700, fill: RED });
      return card(b, 186);
    }
    if (kind === 'fit') {
      b = D.wheel(114, 92, 44, { band: true, hot: true, gap: true, spokes: 6 }) +
        arr(180, 92, 224, 92, SLATE) +
        D.drop(272, 40, 8) + D.drop(300, 32, 9) + D.drop(328, 42, 8) +
        D.wheel(300, 108, 44, { band: true, hot: false, spokes: 6 });
      return card(b, 174);
    }
    b = D.wheel(200, 88, 52, { band: true, hot: false, spokes: 6 }) +
      arr(118, 88, 140, 88, SURF) +
      arr(282, 88, 260, 88, SURF) +
      t(200, 170, 'Ép chặt', 'Tight grip', { size: 22, weight: 700, fill: BLUE });
    return card(b, 204);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'Hụt chuẩn: ~2,5 cm', 'Shortfall: ~2.5 cm', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '1 m, +100 °C → +1,2 mm', '1 m, +100 °C → +1.2 mm', { size: 22, weight: 700, fill: IRON_HOT });
    return {
      svg: card(b, 208),
      alt: q('Hai con số thật: chu vi vành nhỏ hơn bánh chừng 2,5 cm; thanh sắt dài 1 m nóng thêm 100 °C dài thêm chừng 1,2 mm.',
        'Two real numbers: the band is about 2.5 cm shorter than the wheel; a 1 m iron bar warmed 100 °C grows about 1.2 mm.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.wheel(114, 86, 44, { band: true, gap: true, spokes: 6 }) +
        t(114, 178, 'Rộng 8 mm', '8 mm gap', { size: 22, weight: 700, fill: INK }) +
        t(286, 98, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 214), alt: q('Bánh gỗ có vành sắt hơi rộng, để khe hở 8 mm.', 'Wooden wheel with a loose iron band leaving an 8 mm gap.') };
    }
    if (kind === 'c2') {
      b = D.ironBand(98, 84, 34, { color: IRON_COLD }) +
        t(98, 156, '30 °C', '30 °C', { size: 22, weight: 700, fill: IRON_COLD }) +
        t(200, 92, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.ironBand(302, 84, 42, { hot: true }) +
        t(302, 156, '300 °C', '300 °C', { size: 22, weight: 700, fill: IRON_HOT });
      return { svg: card(b, 190), alt: q('Hai hình vòng sắt ở 30 °C và 300 °C: đo lỗ giữa cách nào chắc nhất?', 'Iron ring at 30 °C and 300 °C: which way checks the hole size best?') };
    }
    if (kind === 'p1') {
      b = D.rect(10, 22, 94, 74, '#f1f5f9', null, 0, 10) +
        t(57, 50, 'Nung', 'Heat up', { size: 22, weight: 700, fill: IRON_HOT }) +
        arr(108, 59, 122, 59, SLATE) +
        D.rect(126, 22, 126, 74, '#f1f5f9', null, 0, 10) +
        t(189, 50, 'Tròng vô', 'Slip on', { size: 22, weight: 700, fill: INK }) +
        arr(256, 59, 270, 59, SLATE) +
        D.rect(274, 22, 116, 74, '#f1f5f9', null, 0, 10) +
        t(332, 50, 'Co ép', 'Cool fit', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 132, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 178), alt: q('Ba bước: nung cho rộng, tròng vô, để nguội cho ép chặt.', 'Three steps: heat wider, slip on, cool to grip.') };
    }
    if (kind === 'p2') {
      b = D.wheel(114, 92, 46, { band: true, spokes: 6 }) +
        t(286, 68, 'Gỗ phồng?', 'Wood grew?', { size: 22, weight: 700, fill: INK }) +
        t(286, 146, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bánh gỗ và vành sắt ôm chặt: có phải do gỗ phồng to ra không?', 'Tight iron band on wood wheel: did the wood swell larger?') };
    }
    if (kind === 'p3') {
      b = D.ironBand(140, 100, 48, { halfHot: true, sw: 8 }) +
        D.drop(96, 42, 8) + D.drop(76, 68, 8) +
        t(286, 106, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 184), alt: q('Một nửa vành sắt được đổ nước nguội, nửa kia vẫn nóng đỏ.', 'Half the iron band is cooled with water while the other half stays hot.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 52, 'Chu vi 4 m', '4 m rim', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, 'Thêm 24 mm', '+24 mm', { size: 22, weight: 700, fill: IRON_HOT }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 52, 'Nóng thêm?', 'Heat by?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? °C', '? °C', { size: 24, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Vành sắt 4 m cần dài thêm 24 mm: phải nóng thêm bao nhiêu độ C?', 'A 4 m iron band needs to grow 24 mm: how many °C warmer must it get?') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự các chặng.', 'Five empty numbered boxes 1 to 5 for ordering the steps.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '7', '22'],
        ['B', '34', '1'],
        ['C', '26', '8'],
        ['D', '15', '2']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(54, 34, 'Vành?', 'Band?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'Hụt (mm)', 'Short (mm)', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Dư (mm)', 'Extra (mm)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="band-row">' +
          D.rect(12, y, 376, 58, i % 2 ? '#f8fafc' : '#ffffff', null, 0, 4) +
          t(52, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="304" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 vành sắt A, B, C, D với mức hụt lúc nguội và mức dư lúc nung.', 'Table of 4 iron bands A, B, C, D showing cold shortfall and hot extra length.') };
    }
    if (kind === 'a1') {
      b = D.wheel(114, 86, 44, { band: true, gap: true, spokes: 6 }) +
        t(114, 178, 'Cuối mùa khô', 'Dry season', { size: 22, weight: 700, fill: INK }) +
        t(286, 98, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 214), alt: q('Bánh xe cất trong kho cuối mùa khô bị lỏng vành.', 'Cart wheel stored indoors has a loose iron band at the end of the dry season.') };
    }
    if (kind === 'a2') {
      b = D.rect(24, 58, 136, 18, IRON_COLD, LINE, 1.8, 3) +
        t(92, 112, 'Sắt X', 'Iron X', { size: 22, weight: 700, fill: INK }) +
        t(200, 74, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.rect(240, 58, 136, 18, IRON_HOT, LINE, 1.8, 3) +
        t(308, 112, 'Sắt Y', 'Iron Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 156), alt: q('So sánh độ nở của hai loại sắt X và Y.', 'Comparing thermal expansion of iron X and iron Y.') };
    }
    /* a3 */
    b = D.wheel(120, 96, 46, { band: true, hot: false, spokes: 6 }) +
      t(288, 66, 'Hết đỏ', 'Not red', { size: 22, weight: 700, fill: INK }) +
      t(288, 144, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 184), alt: q('Vành sắt vừa đổ nước hết màu đỏ: em nhỏ định sờ.', 'Iron band just turned dark after water: a younger child reaches out.') };
  }

  function figSummary() {
    var b = D.ironBand(68, 86, 30, { color: IRON_COLD, sw: 6 }) +
      t(68, 150, 'Nhỏ hơn', 'Smaller', { size: 22, weight: 700, fill: INK }) +
      arr(108, 86, 140, 86, RED) +
      D.ironBand(194, 86, 38, { hot: true, sw: 6 }) +
      t(194, 150, 'Nung nở', 'Heat up', { size: 22, weight: 700, fill: IRON_HOT }) +
      arr(242, 86, 274, 86, SURF) +
      D.wheel(328, 86, 34, { band: true, spokes: 6 }) +
      t(328, 150, 'Co chặt', 'Grips', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 184),
      alt: q('Tóm tắt: vành nhỏ hơn bánh, nung cho nở, nguội co chặt quanh bánh.',
        'Summary: band starts smaller, expands when heated, shrinks tight when cooled.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'heat' ? D.ironBand(48, 34, 20, { hot: true, sw: 5 })
      : kind === 'water' ? D.drop(34, 34, 10) + D.drop(62, 34, 10)
      : D.wheel(48, 34, 22, { band: true, spokes: 6 });
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'p8wb-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử thợ học việc ngại nung, làm vành rộng hơn bánh gỗ 8 mm cho dễ tròng lúc nguội. Chạy đường xóc vài tháng thì vành tuột ra. Vì sao?',
      'Suppose an apprentice skips heating and makes a band 8 mm wider than the wheel. After several months on bumpy roads it slips off. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Sắt chưa qua lửa thì mềm hơn nhiều nên bị đường xóc làm giãn rộng thêm.',
          'Iron that was never heated is much softer, so bumpy roads stretch it wider.'),
        correct: false,
        feedback: q('Vành rộng sẵn 8 mm từ lúc nào: lúc mới tròng hay lúc đã chạy vài tháng?', 'When did the 8 mm gap appear: at fitting, or after months of driving?')
      },
      {
        text: q('Vành rộng hơn bánh nên nặng hơn hẳn, tự kéo tuột xuống khỏi mép gỗ.',
          'A wider band is much heavier, so its weight pulls it right off the wood.'),
        correct: false,
        feedback: q('Vành nặng mà ôm sát gỗ thì có tuột không? Giữa hai món đang có gì?', 'Would a heavy band slip if it hugged the wood? What lies between the two?')
      },
      {
        text: q('Vành không co lại ép vô gỗ, luôn còn khe hở nên thiếu lực ép giữ.',
          'It never shrinks onto the wood, leaving a gap with no pressing force.'),
        correct: true,
        feedback: q('Không có bước nung nở rồi co lại, giữa vành và bánh gỗ luôn hở nên thiếu lực ép.',
          'Without heating and shrinking, a gap stays open so there is no grip force.')
      },
      {
        text: q('Vành không được sơn nên bị gỉ, lớp gỉ trơn làm vành tuột khỏi mép bánh gỗ.', 'The unpainted band rusted, and slippery rust let it slide off the wooden rim.'),
        correct: false,
        feedback: q('Lớp gỉ nhám hay trơn? Gỉ có lấp được khe hở 8 mm không?', 'Is rust rough or slippery? Could it fill an 8 mm gap?')
      }
    ],
    explain: q('Vành chỉ bám chắc khi nguội đi co lại và tạo lực ép chặt quanh bánh gỗ.',
      'The band holds only when it cools, contracts, and presses tightly around the wheel.')
  };

  var Q_C2 = {
    id: 'p8wb-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm kĩ thuật muốn biết lỗ giữa của vòng sắt rộng ra hay hẹp lại khi nóng lên. Cách đo nào chắc chắn nhất?',
      'Suppose a technical team wants to know if the hole in an iron ring widens or narrows when heated. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('5 vòng giống nhau: đo lỗ lúc 30 °C, lúc 300 °C rồi lúc nguội 30 °C, so từng vòng.',
          '5 matching rings: measure hole at 30 °C, 300 °C, then cooled 30 °C, compare each.'),
        correct: true,
        feedback: q('Đo cùng từng vòng ở cả ba mốc nhiệt độ và lặp 5 vòng cho thấy rõ hướng đổi cỡ.',
          'Measuring the same 5 rings across three temperatures clearly shows the change.')
      },
      {
        text: q('Chỉ đo lỗ của 5 vòng lúc đang nung ở 300 °C rồi lấy số trung bình chung.',
          'Measure the holes of 5 rings only while heated at 300 °C and take their average.'),
        correct: false,
        feedback: q('Không có số đo lúc 30 °C thì lấy mốc nào để biết lỗ rộng ra hay hẹp lại?',
          'Without the 30 °C baseline, how can you tell if the hole widened or narrowed?')
      },
      {
        text: q('Đo một vòng sắt nhỏ lúc nguội 30 °C và một vòng sắt lớn lúc nóng 300 °C.',
          'Measure a small iron ring cold at 30 °C and a large iron ring hot at 300 °C.'),
        correct: false,
        feedback: q('Hai vòng khác cỡ sẵn thì lỗ khác nhau là do nóng hay do cỡ?', 'If the rings differ in size already, is the difference due to heat or size?')
      },
      {
        text: q('Đứng từ xa nhìn bằng mắt trong lúc hơ nóng, coi vòng sắt có phồng to lên không rồi ghi vô sổ.', 'Stand far back, watch by eye during heating to see whether the ring swells, then write it in a notebook.'),
        correct: false,
        feedback: q('Vòng sắt chỉ đổi cỡ vài mm thì đứng xa có nhìn ra không?', 'If the ring changes by only a few mm, could you see it from afar?')
      }
    ],
    explain: q('So sánh cùng một vật trước, trong và sau khi nung với nhiều mẫu lặp lại cho kết quả tin cậy.',
      'Comparing the same rings before, during, and after heating across 5 samples gives reliable proof.')
  };

  var Q_P1 = {
    id: 'p8wb-p1', type: 'mcq', kind: 'connect',
    prompt: q('Cách làm này là làm nóng món bọc ngoài cho rộng ra, tròng vô rồi để nguội cho ôm chặt. Chuyện nào cùng cách đó?',
      'This method heats the outer ring wider, slips it on, and lets it cool tight. Which example works the same way?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Thợ may nới rộng đường chỉ lưng quần cho người mặc thấy thoải mái hơn.',
          'A tailor letting out the stitching on a waistband so it fits looser.'),
        correct: false,
        feedback: q('Chuyện này có món nào được làm nóng rồi để nguội không?', 'Is anything here heated and then left to cool?')
      },
      {
        text: q('Thợ máy làm nóng vòng thép rồi lồng vô trục đang nguội cho ôm khít.',
          'A mechanic heats a steel collar and slips it onto a cool shaft to grip.'),
        correct: true,
        feedback: q('Cả hai đều nung nóng món ngoài cho nở rộng rồi để nguội co lại siết chặt.',
          'Both heat the outer ring to expand it and let it shrink tightly when cool.')
      },
      {
        text: q('Thợ mộc bôi keo dán gỗ vào mộng ghế rồi ghép chặt hai thanh lại nhau.',
          'A carpenter spreads glue into a chair joint and presses two bars together.'),
        correct: false,
        feedback: q('Hai thanh gỗ giữ nhau nhờ lớp keo hay nhờ co lại khi nguội?', 'Do the bars hold by glue, or by shrinking as they cool?')
      },
      {
        text: q('Bơm căng ruột xe đạp để vỏ cao su ép đều sát vào mặt trong niềng xe.',
          'Pumping a bicycle tube tight so the rubber tyre presses onto the rim.'),
        correct: false,
        feedback: q('Vỏ xe ép vô niềng nhờ hơi bơm căng hay nhờ nóng lên rồi nguội đi?', 'Does the tyre press on the rim from pumped air, or from heating and cooling?')
      }
    ],
    explain: q('Lắp khít bằng nhiệt tận dụng đúng hiện tượng nở khi nóng và co khi nguội của kim loại.',
      'Shrink fitting uses the exact same thermal expansion and contraction of metals.')
  };

  var Q_P2 = {
    id: 'p8wb-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Tâm nói: “Vành ôm chặt bánh xe là nhờ gỗ bị nóng nên phồng to ra bám vô sắt.” Tâm sai ở chỗ nào?',
      'Tam says: "The band grips tightly because the wood got hot and swelled against the iron." Where is Tam wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Gỗ không hề nóng lên; vành giữ được là nhờ lớp than xém dính vô mặt sắt.', 'The wood never got hot; the band holds because charred wood sticks to the iron.'),
        correct: false,
        feedback: q('Gỗ xém đen thì có nóng lên không? Lớp than mỏng có giữ nổi vành sắt không?', 'If wood chars, did it get hot? Could thin char hold an iron band?')
      },
      {
        text: q('Gỗ có phồng thật, nhưng vành giữ được là nhờ xe nặng đè xuống mỗi ngày.', 'The wood did swell, but the band holds because the heavy cart presses it daily.'),
        correct: false,
        feedback: q('Lúc vừa nguội, chưa gắn vô xe, vành đã ôm chặt chưa?', 'Just after cooling, before going on the cart, was the band already tight?')
      },
      {
        text: q('Vành sắt và bánh gỗ cùng một cỡ khi còn nguội nên cứ tròng vô là khít.', 'The band and wheel are equal when cold, so they simply fit snugly.'),
        correct: false,
        feedback: q('Lúc nguội, thợ uốn vành bằng bánh gỗ hay nhỏ hơn một chút?', 'When cold, is the band bent equal to the wheel or slightly smaller?')
      },
      {
        text: q('Gỗ chỉ xém nhẹ mặt ngoài; chính vành sắt nguội co lại mới ép chặt bánh.',
          'Wood only chars lightly; the cooling iron band shrinks to grip it tight.'),
        correct: true,
        feedback: q('Gỗ gần như không đổi cỡ; vành sắt nguội đi, co lại mới sinh ra lực ép.', 'The wood barely changes size; the cooling, shrinking band makes the squeeze.')
      }
    ],
    explain: q('Nhờ tưới nước kịp thời, bánh gỗ gần như không đổi cỡ còn vành sắt co lại ôm chặt quanh bánh.',
      'Water keeps the wood nearly unchanged in size while the iron band contracts around it.')
  };

  var Q_P3 = {
    id: 'p8wb-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử thợ đổ nước chỉ một nửa vành sắt, nửa kia cứ để nóng. Chuyện gì dễ xảy ra?',
      'Suppose a smith pours water on only half the iron band and leaves the other half hot. What is likely to happen?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Nửa nguội co trước, nửa nóng chưa co nên vành bị kéo lệch, ôm không đều.',
          'The cool half shrinks first while the hot half lags, pulling the rim uneven.'),
        correct: true,
        feedback: q('Hai nửa co lại lệch nhau thời điểm khiến vành dễ cong vênh và siết không đều.',
          'Uneven cooling makes the two halves shrink out of step, leaving an uneven fit.')
      },
      {
        text: q('Hai nửa tự chia đều nhiệt tức thì nên vành vẫn co tròn y như tưới hết.',
          'Both halves instantly share heat, shrinking just as evenly as full cooling.'),
        correct: false,
        feedback: q('Nửa được tưới và nửa không tưới, nửa nào nguội mau hơn?', 'Which half cools faster: the one with water or the one without?')
      },
      {
        text: q('Nửa nóng sẽ tự nở dài thêm nữa và đẩy nửa nguội rời khỏi bánh gỗ ngay.',
          'The hot half expands even more and pushes the cool half right off the wheel.'),
        correct: false,
        feedback: q('Hết lửa rồi thì nửa nóng còn nóng thêm để nở nữa không?', 'With no more fire, can the hot half heat up and expand further?')
      },
      {
        text: q('Nửa nguội bị giòn hơn nhiều nên lập tức vỡ đôi thành hai mảnh tách rời.',
          'The cool half turns very brittle and snaps cleanly into two separate halves.'),
        correct: false,
        feedback: q('Thợ vẫn đổ nước lên vành đỏ mỗi ngày; vành có vỡ đôi không?', 'Smiths pour water on red-hot bands all the time; do those bands snap in two?')
      }
    ],
    explain: q('Phải làm nguội đều quanh vành để mọi chỗ co lại cùng lúc và ôm đều quanh bánh gỗ.',
      'Cooling evenly around the rim ensures the whole band contracts together for an even fit.')
  };

  var Q_P4 = {
    id: 'p8wb-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử vành sắt có chu vi 4 m, cần dài thêm 24 mm mới tròng vô được. Cứ 1 m sắt nóng thêm 100 °C thì dài thêm 1,2 mm. Vành phải nóng thêm bao nhiêu °C?',
      'Suppose a 4 m iron band must grow 24 mm to fit. Each 1 m of iron warmed by 100 °C grows 1.2 mm. How many °C warmer must it get?'),
    figure: figQ('p4'),
    answer: 500, tolerance: 0,
    unit: q('°C', '°C'),
    commonErrors: [
      {
        value: 2000,
        feedback: q('1,2 mm là phần dài thêm của mấy mét sắt? Cả vành dài mấy mét?', '1.2 mm is the growth of how many metres of iron? How long is the whole band?')
      },
      {
        value: 5,
        feedback: q('Đó mới là số lần nóng thêm 100 °C. Vậy đổi ra độ C bằng cách nào?', 'That is only how many steps of 100 °C. How do you turn it into °C?')
      },
      {
        value: 480,
        feedback: q('Con đang lấy phần dài thêm của cả vành khi nóng thêm 100 °C. Phần cần dài thêm gấp mấy lần số đó?', 'You used the growth of the whole band for 100 °C. How many times larger is the growth needed?')
      }
    ],
    wrongFeedback: q('Vành dài 4 m nóng thêm 100 °C thì dài thêm mấy mm trước, rồi so với 24 mm thì ra bao nhiêu °C?',
      'First find how many mm a 4 m band grows per 100 °C, then compare with 24 mm—how many °C is that?'),
    hint: q('1 m nóng 100 °C dài thêm 1,2 mm; vậy 4 m nóng 100 °C dài thêm mấy mm?',
      'If 1 m warmed 100 °C grows 1.2 mm, how many mm does 4 m grow for 100 °C?'),
    explain: q('4 m nóng thêm 100 °C dài thêm 4 × 1,2 = 4,8 mm; 24 : 4,8 = 5 lần; 5 × 100 = 500 °C.',
      'For 100 °C, 4 m grows 4 × 1.2 = 4.8 mm; 24 ÷ 4.8 = 5 steps; 5 × 100 = 500 °C.')
  };

  var Q_P5 = {
    id: 'p8wb-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng thợ làm khi tròng vành sắt lên bánh xe bò theo đúng trình tự.',
      'Order the 5 steps a smith takes to fit an iron band onto a wooden cart wheel.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Đo chu vi bên ngoài của bánh gỗ', 'Measure the outer rim of the wooden wheel') },
      { id: 'o2', text: q('Uốn vành sắt nhỏ hơn bánh gỗ một chút', 'Bend the iron band slightly smaller than the wheel') },
      { id: 'o3', text: q('Nung lửa cho vành sắt nở rộng ra', 'Heat the iron band until it expands wider') },
      { id: 'o4', text: q('Tròng vành sắt đang nóng vô bánh gỗ', 'Slip the hot iron band onto the wheel') },
      { id: 'o5', text: q('Đổ nước cho vành nguội và co chặt lại', 'Pour water to cool and shrink the band tight') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Đo bánh, uốn vành nhỏ hơn một chút, nung nở, tròng vô rồi đổ nước cho co lại ép chặt.',
      'Measure the wheel, bend the band smaller, heat it wider, slip it on, then cool it with water to grip.')
  };

  var Q_P6 = {
    id: 'p8wb-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 cái vành (hụt 7 tới 34 mm, dư 1 tới 22 mm). Thợ cần vành hụt ít nhất 20 mm lúc nguội và dư ít nhất 6 mm lúc nung. Chọn cái nào?',
      'Suppose a table lists 4 bands (short 7 to 34 mm, extra 1 to 22 mm). The smith needs at least 20 mm short cold and 6 mm extra hot. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Vành A vì dư 22 mm lúc nung, rộng nhất nên dễ tròng vô nhất.', 'Band A because 22 mm extra when hot makes it easiest to slip on.'),
        correct: false,
        feedback: q('Lúc nguội vành A hụt mấy mm? Đã đủ mức ít nhất 20 mm chưa?', 'How many mm short is band A when cold? Does it reach at least 20 mm?')
      },
      {
        text: q('Vành B vì hụt 34 mm lúc nguội, nhiều nhất nên ôm chặt nhất.', 'Band B because 34 mm short when cold gives the tightest grip.'),
        correct: false,
        feedback: q('Lúc nung vành B dư mấy mm? Đã đủ mức ít nhất 6 mm chưa?', 'How many mm extra is band B when hot? Does it reach at least 6 mm?')
      },
      {
        text: q('Vành C vì hụt 26 mm lúc nguội và dư 8 mm lúc nung.',
          'Band C because it is 26 mm short cold and 8 mm extra hot.'),
        correct: true,
        feedback: q('Hụt 26 mm là hơn mức 20 mm, dư 8 mm là hơn mức 6 mm.', '26 mm short is above the 20 mm limit, and 8 mm extra is above 6 mm.')
      },
      {
        text: q('Vành D vì 15 mm và 2 mm đều ở giữa bảng.', 'Band D because 15 mm and 2 mm are mid-table.'),
        correct: false,
        feedback: q('So 15 mm với 20 mm, rồi 2 mm với 6 mm: vành D đạt được mức nào?', 'Compare 15 mm with 20 mm, then 2 mm with 6 mm: which limit does band D meet?')
      }
    ],
    explain: q('Chỉ vành C đạt cả hai: hụt 26 mm (cần ít nhất 20 mm) và dư 8 mm (cần ít nhất 6 mm).', 'Only band C meets both: 26 mm short (at least 20 mm) and 8 mm extra (at least 6 mm).')
  };

  var Q_A1 = {
    id: 'p8wb-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử một bánh xe cất trong kho râm mát, cuối mùa khô vành lỏng lọc cọc mà đo chu vi vành sắt vẫn y như cũ. Nghi điều gì và kiểm thế nào?',
      'Suppose a wheel stored in a cool shed loosens by late dry season while the iron band measures the same. What do you suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi sắt tự giãn ra trong bóng râm; thợ đem vành phơi nắng rồi đo lại chu vi.',
          'Suspect iron stretched in shade; put the band in sun and re-measure its rim.'),
        correct: false,
        feedback: q('Chu vi vành sắt đo được có thay đổi không?', 'Did the measured rim of the iron band change at all?')
      },
      {
        text: q('Nghi gỗ khô co lại; thợ đo bánh gỗ, ngâm nước 1 ngày rồi đo lại xem chặt không.',
          'Suspect dry wood shrank; measure wheel, soak 1 day, re-measure and check fit.'),
        correct: true,
        feedback: q('Khi vành sắt không đổi, kiểm tra bánh gỗ bằng cách đo trước và sau ngâm nước rất đúng hướng.',
          'With the iron rim unchanged, measuring the wood before and after soaking tests the cause directly.')
      },
      {
        text: q('Nghi mất lớp sơn ngoài; thợ sơn lại mặt ngoài cho dày rồi lăn thử một vòng trên sân gạch.', 'Suspect lost paint; repaint the outer face thickly, then roll the wheel once around a brick yard.'),
        correct: false,
        feedback: q('Lớp sơn mỏng có làm vành lỏng tới mức kêu lọc cọc không?', 'Could a thin coat of paint make the band loose enough to rattle?')
      },
      {
        text: q('Nghi sàn kho ẩm làm sắt trơn; thợ lau sạch bụi rồi gõ nhẹ vào vành sắt.',
          'Suspect the damp floor made iron slippery; wipe off dust and tap the band lightly.'),
        correct: false,
        feedback: q('Sàn ẩm hay bụi có tạo ra khe hở giữa vành và gỗ không?', 'Could a damp floor or dust open a gap between the band and the wood?')
      }
    ],
    explain: q('Mùa khô làm gỗ mất ẩm và co lại; khi ngâm nước gỗ nở ra, vành sẽ ôm chặt hơn.',
      'Dry air shrinks wood; soaking restores moisture so the wheel swells back tightly against the iron.')
  };

  var Q_A2 = {
    id: 'p8wb-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử xưởng muốn biết loại sắt X hay loại Y nở nhiều hơn khi nóng. Cách so nào công bằng nhất?',
      'Suppose a workshop wants to test whether iron X or iron Y expands more when heated. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Lấy 1 thanh X dài 2 m nung 150 °C và 1 thanh Y dài 1 m nung 80 °C rồi so phần dài.',
          'Take 1 X bar of 2 m heated 150 °C and 1 Y bar of 1 m heated 80 °C and compare.'),
        correct: false,
        feedback: q('Hai thanh có dài bằng nhau và được nung như nhau không?', 'Are the two bars equally long and equally heated?')
      },
      {
        text: q('Cắt 3 thanh X dày và 3 thanh Y mảnh cùng dài 1 m, hơ nóng nhanh rồi đo bằng mắt.',
          'Cut 3 thick X bars and 3 thin Y bars at 1 m, warm them briefly, and judge by eye.'),
        correct: false,
        feedback: q('Thanh dày thanh mảnh, lại đo bằng mắt, thì có công bằng không?', 'Thick bars against thin ones, judged by eye: is that fair?')
      },
      {
        text: q('Dùng 2 thanh X dài 1 m để ngoài nắng và 2 thanh Y dài 1 m để trong râm rồi đo.',
          'Put 2 X bars of 1 m in direct sun and 2 Y bars of 1 m in shade, then measure them.'),
        correct: false,
        feedback: q('Ngoài nắng và trong râm thì hai loại có nóng lên như nhau không?', 'In sun and in shade, do the two kinds warm up equally?')
      },
      {
        text: q('Dùng 5 thanh mỗi loại dài 1 m, cùng cỡ, nung 30 °C lên 130 °C rồi đo phần dài thêm.',
          'Use 5 bars each of 1 m, same size, heat 30 °C to 130 °C, measure growth.'),
        correct: true,
        feedback: q('Cùng chiều dài, cùng cỡ, cùng mức nung, lại lặp 5 thanh mỗi loại nên so được.', 'Same length, size and heating, with 5 bars of each kind, so they can be compared.')
      }
    ],
    explain: q('Phép so công bằng chỉ đổi loại sắt, giữ nguyên cỡ thanh, mức tăng nhiệt và lặp nhiều mẫu.',
      'A fair test changes only the iron type while fixing size, heating range, and sample count.')
  };

  var Q_A3 = {
    id: 'p8wb-a3', type: 'open', kind: 'explain',
    prompt: q('Vành sắt vừa đổ nước xong, hết đỏ; em nhỏ tưởng nguội rồi chạy lại định sờ. Con nói gì và làm gì?',
      'Right after pouring water, the iron band is no longer red and a younger child runs up to touch it. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em đứng lại, lùi ra xa khỏi bánh xe và vùng thợ đang làm.',
        'Call out for the child to stop and step back from the wheel area.'),
      q('Giải thích sắt hết màu đỏ vẫn có thể còn rất nóng, sờ vào sẽ bị bỏng.',
        'Explain iron no longer glowing red can still be very hot and cause burns.'),
      q('Dẫn em đứng xem ở chỗ an toàn mà chú thợ đã chỉ.',
        'Guide the child to watch from the safe spot the smith pointed out.')
    ],
    model: q('Đứng lại em ơi, lùi ra xa! Sắt hết đỏ không có nghĩa là đã nguội đâu, nó vẫn có thể còn rất nóng, sờ vô là bỏng đó. Mình đứng coi ở chỗ chú thợ chỉ bên kia nha.', 'Stop and step back! Iron that is no longer red is not always cool. It can still be very hot and burn you. Let us watch from the spot the smith pointed to.'),
    explain: q('Hết đỏ thì sắt vẫn có thể còn vài trăm độ C, chạm vô là bỏng ngay.', 'Iron that has lost its red glow can still be hundreds of °C and burns at a touch.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-cart-tyre',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: vì sao thợ nung đỏ vành sắt rồi mới tròng vô bánh xe bò?',
      'Extension: why smiths heat the iron band red-hot before fitting a cart wheel.'),
    terms: [
      q('nở vì nhiệt', 'thermal expansion'),
      q('co lại', 'contract'),
      q('nhiệt độ', 'temperature'),
      q('chất rắn', 'solid'),
      q('chu vi', 'circumference'),
      q('lực ép', 'pressing force'),
      q('truyền nhiệt', 'heat transfer')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Lời giải hay', verified: '2027-01-01',
        title: q('Vì sao thợ rèn nung cái khâu rồi mới tra cán dao?', 'Why a smith heats the iron collar before fitting a knife handle (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=biwEDCShcW4'
      },
      {
        kind: 'video', lang: 'en', source: 'The Science of Shrink Fitting', verified: '2027-01-01',
        title: q('Tròng vành sắt nóng lên bánh gỗ (tiếng Anh, chỉ xem)', 'Why wheelwrights put hot iron on wooden wheels (watch only)'),
        url: 'https://www.youtube.com/watch?v=kYtCc4lRgG4'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ở An Giang, chú thợ uốn một cái vành sắt nhỏ hơn bánh gỗ một chút rồi nung đỏ trên lửa, tròng vào vừa khít và đổ nước xèo xèo.',
          'In An Giang, a smith bends an iron band slightly smaller than a wooden wheel, heats it red-hot, slips it on, and pours water over it.'),
        prompt: q('Theo con, vì sao chú thợ phải nung đỏ vành sắt rồi mới tròng vô bánh gỗ?',
          'Why do you think the smith heats the iron band red-hot before fitting it onto the wheel?'),
        figure: figHook(),
        options: [
          { text: q('Để sắt mềm nhũn ra dễ uốn cong bằng tay ngay trên mặt bánh gỗ.', 'To soften the iron so it bends easily by hand around the wood.') },
          { text: q('Để vành sắt nở rộng tạm thời, tròng xong nguội co lại ôm chặt bánh.', 'To expand the band briefly so it cools and grips the wheel tightly.') },
          { text: q('Để lớp sắt ngoài mặt nóng chảy ra rồi dán dính chặt vào mép bánh gỗ.', 'To melt the inner surface so it glues firmly onto the wooden rim.') }
        ],
        answer: 1,
        reveal: q('Khi nung nóng, sắt nở dài ra nên cả chu vi lẫn lỗ giữa của vành đều rộng thêm, dễ tròng vào bánh gỗ. Đổ nước làm vành nguội nhanh, co lại ép chặt các mảnh gỗ mà không cần đinh.',
          'When heated, iron expands so both the rim and inner hole widen enough to slip over the wheel. Water cools the band quickly so it shrinks tight without any nails.')
      },
      explore: {
        intro: q('Vào phòng thử bên dưới với các ca giả sử để đoán cỡ vành sắt khi đổi nhiệt độ và phân biệt vai trò của vành sắt, bánh gỗ, nước.',
          'Use the lab below with made-up cases to predict band size changes and match roles of the iron band, wooden wheel, and water.'),
        widget: 'p8-cart-tyre/lab',
        tasks: [
          {
            id: 'p8wb-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Vành rộng ra hay hẹp lại?”.',
              'Get 4 cases right on the first try in "Wider or narrower?".')
          },
          {
            id: 'p8wb-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Đang nói tới cái nào?”.',
              'Get 4 cases right on the first try in "Which item is it?".')
          },
          {
            id: 'p8wb-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao vành sắt không cần đinh vẫn ôm chặt bánh gỗ?',
              'Tell an adult in one sentence: why does the iron band hold the wheel tight with no nails?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Sắt nở ra khi nóng và co lại khi nguội', 'Iron expands when hot and shrinks when cool'),
            items: [
              {
                svg: figChain('heat'),
                alt: q('Vành sắt nguội nhỏ hơn, nung nóng thì chu vi và lỗ giữa đều rộng ra.', 'A cold band is smaller; when heated both its rim and hole widen.'),
                text: q('Vành sắt nóng lên thì dài ra theo mọi chiều, nên cả chu vi lẫn lỗ giữa đều rộng thêm.',
                  'As the iron band heats, it lengthens all around, widening both rim and hole.')
              },
              {
                svg: figChain('fit'),
                alt: q('Thợ tròng vành nóng lên bánh gỗ rồi đổ nước cho nguội mau.', 'The smith slips the hot band onto the wheel and pours water to cool it.'),
                text: q('Đủ rộng thì thợ tròng vô bánh gỗ rồi đổ nước cho nguội mau và giữ gỗ khỏi cháy xém.',
                  'Once wide enough, the smith fits it on and pours water to cool quickly.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Lực ép giữ chặt không cần đinh', 'Pressing force holds tight with no nails'),
            items: [
              {
                svg: figChain('grip'),
                alt: q('Vành nguội co lại nhưng bánh gỗ cản bên trong nên ép khít các mảnh gỗ.', 'The cooling band shrinks against the wood, squeezing all pieces tight.'),
                text: q('Vành nguội đi muốn co nhỏ lại nhưng bị bánh gỗ cản bên trong nên tạo lực ép rất chặt.',
                  'Cooling makes the band shrink against the wood inside, building a tight grip.')
              },
              {
                svg: figChain('grip'),
                alt: q('Bánh gỗ gần như không đổi cỡ trong khi vành sắt ôm chặt quanh ngoài.', 'The wooden wheel barely changes size while the iron grips outside.'),
                text: q('Bánh gỗ gần như không đổi cỡ, còn vành sắt siết chặt kéo các mảnh gỗ khít vô nhau.',
                  'The wooden wheel barely changes size while the band pulls its pieces tightly together.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Thợ thường làm chu vi vành nhỏ hơn bánh gỗ chừng 2,5 cm; thanh sắt dài 1 m nóng thêm 100 °C dài thêm chừng 1,2 mm.',
              'Smiths bend the band about 2.5 cm shorter than the wheel; 1 m of iron warmed 100 °C grows about 1.2 mm.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: sắt nóng phồng vô trong làm lỗ giữa hẹp lại. Sự thật: cả vành dài ra nên lỗ giữa rộng thêm.',
              'Myth: hot iron swells inward making the hole narrower. Fact: the whole band lengthens so the hole widens.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: vành dính chặt nhờ sắt chảy dính vô gỗ. Sự thật: sắt vẫn rắn, nó co lại rồi ép chặt bánh.',
              'Myth: the band sticks because iron melts onto wood. Fact: iron stays solid and shrinks tightly around it.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không lại gần lửa, không chạm sắt mới nung. Bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng: gọi 115 hoặc 113.',
              'Stay away from fire and freshly heated iron. For a burn: cool water 20 min, call an adult. Wide burn: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về sự nở vì nhiệt, tính nhiệt độ cần nung, xếp thứ tự và đọc bảng 4 cái vành.',
          'Practise 6 tasks on thermal expansion, heating temperature math, ordering steps, and reading a 4-band table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử ở kho, ở xưởng và bên cạnh bánh xe, rồi thử làm mô hình giấy ở nhà.',
          'Apply your ideas to three made-up shed, workshop, and wheel cases, then try a paper model at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Thử nghiệm ở nhà (không dùng lửa, không làm nóng): lấy một hộp tròn rỗng bằng nhựa, quấn sợi chỉ quanh hộp để đo chu vi. Cắt 3 dải giấy dán thành 3 vòng: ngắn hơn chu vi 5 mm, vừa bằng chu vi, dài hơn 5 mm. Thử tròng từng vòng vô hộp rồi lắc nhẹ, kẻ bảng (tròng được không? có tuột không?) và viết 2 câu: vòng nào giống vành sắt lúc nguội, vòng nào giống lúc nung.',
          'Home test (no fire, no heating): wrap string around a round empty plastic box to measure its circumference. Cut and tape 3 paper strips into rings: 5 mm shorter, equal, and 5 mm longer. Try slipping each ring onto the box and shake gently, record a table (fits on? slips off?) and write 2 sentences on which matches the cold band and which matches the hot band.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('heat'),
            alt: q('Vành sắt nóng nở rộng.', 'Hot iron band expands wider.'),
            text: q('Sắt nóng lên thì chu vi và lỗ giữa đều rộng thêm.',
              'Heated iron expands both its outer rim and inner hole.')
          },
          {
            svg: kpSvg('water'),
            alt: q('Giọt nước xanh.', 'Blue water drops.'),
            text: q('Nước làm vành nguội mau và giữ gỗ khỏi cháy xém.',
              'Water cools the band fast and protects wood from charring.')
          },
          {
            svg: kpSvg('wheel'),
            alt: q('Vành sắt ôm chặt bánh gỗ.', 'Iron band grips wooden wheel.'),
            text: q('Vành co lại ép khít các mảnh gỗ mà không cần đinh.',
              'The shrinking band squeezes the wooden wheel tight with no nails.')
          }
        ],
        links: [
          {
            lesson: 'p8-thermal-expansion',
            note: q('Ôn lại sự nở vì nhiệt của chất rắn, lỏng, khí.',
              'Review thermal expansion of solids, liquids, and gases.')
          },
          {
            lesson: 'p8-heat-transfer',
            note: q('Xem lại cách nhiệt truyền từ vật nóng sang nước mát.',
              'Review how heat travels from a hot object into cool water.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8wb-r1',
            front: q('Vì sao thợ làm vành sắt nhỏ hơn bánh gỗ một chút ngay từ đầu?',
              'Why do smiths bend the iron band slightly smaller than the wooden wheel?'),
            back: q('Để sau khi nung nở tròng vào rồi nguội đi, vành co lại tạo lực ép chặt quanh bánh gỗ.',
              'So that after heating it wider to fit on, cooling shrinks it tightly around the wheel.')
          },
          {
            id: 'p8wb-r2',
            front: q('Khi nung nóng vành sắt, lỗ giữa của vành rộng ra hay hẹp lại?',
              'When an iron band is heated, does the hole inside widen or narrow?'),
            back: q('Rộng ra theo vì cả vành là thanh sắt dài uốn tròn, nóng lên đều dài thêm.',
              'It widens because the whole band lengthens all around when heated.')
          },
          {
            id: 'p8wb-r3',
            front: q('Đổ nước vào vành sắt nóng ngay sau khi tròng có hai tác dụng nào?',
              'What two jobs does pouring water over the hot fitted band do?'),
            back: q('Làm vành sắt nguội mau để co lại ép bánh, đồng thời giữ gỗ khỏi cháy xém nhiều.',
              'Cools the iron fast so it shrinks tight, and keeps the wood from charring too much.')
          },
          {
            id: 'p8wb-r4',
            front: q('Thanh sắt dài 1 m nóng thêm 100 °C thì dài thêm khoảng bao nhiêu mm?',
              'About how many mm does a 1 m iron bar grow when warmed by 100 °C?'),
            back: q('Chừng 1,2 mm; muốn biết cả vành dài 4 m nở bao nhiêu thì nhân 4 lần.',
              'About 1.2 mm; multiply by 4 to find how much a 4 m band grows.')
          },
          {
            id: 'p8wb-r5',
            front: q('Quy tắc an toàn quanh lửa và sắt mới nung là gì?',
              'What is the safety rule around fire and freshly heated iron?'),
            back: q('Không lại gần lửa, không chạm sắt mới nung. Bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng: gọi 115 hoặc 113.',
              'Stay away from fire and freshly heated iron. For a burn: cool water 20 min, call an adult. Wide burn: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
