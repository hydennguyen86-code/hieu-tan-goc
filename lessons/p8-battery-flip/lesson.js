/* Lesson p8-battery-flip (version 1): Đồ chơi ba viên pin: lắp ngược một viên sao vẫn chạy mà yếu xìu?
 * Khoa học tự nhiên 8 — Mở rộng (Mạch điện, cường độ dòng điện và hiệu điện thế).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Panasonic Việt Nam, Câu hỏi thường gặp về pin (panasonic.com/vn/consumer/batteries/dry-battery-learn/article/battery-faq.html) [trích]:
 *   pin khô ghi 1,5 V; pin sạc ghi 1,2 V; đồ dùng ba pin trở lên vẫn có thể chạy khi một pin lắp ngược.
 * - Duracell, Battery FAQ (duracell.com/faq) [trích]:
 *   đồ dùng ba pin trở lên có thể trông như chạy được dù một viên lắp ngược; xài vậy dễ rò rỉ hoặc vỡ pin.
 * - Energizer, Battery Compartment Design (data.energizer.com/wp-content/uploads/2021/02/designhints_catalog.pdf) [trích]:
 *   các viên nối đuôi nhau thì số vôn cộng lại; viên lắp ngược bị các viên khác sạc, dễ xì và rò rỉ.
 * - An toàn: Eveready Việt Nam (eveready.com/apac/vietnam/faqs/eveready-super-heavy-duty/) [trích],
 *   MedlinePlus (medlineplus.gov/ency/article/002492.htm) [trích], QĐ 1166/QĐ-TTg (115, 113).
 * - Số liệu trong các câu hỏi, bảng bốn hộp và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|cm|m|giờ|phút|ngày|viên|lần|bộ|bóng|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|cm|m|hours?|hr|minutes?|min|days?|cells?|sets?|bulbs?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['p8-battery-flip/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    WIRE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.holder(24, 58, 152, 58) +
      D.cell(32, 72, 38, 30, true) + D.cell(81, 72, 38, 30, true) + D.cell(130, 72, 38, 30, true) +
      D.bulb(100, 156, 18, 'bright') +
      t(100, 28, '3 đúng chiều', '3 right way', { size: 22, weight: 700, fill: GREEN }) +
      D.path('M200,18 V204', '#cbd5e1', 2) +
      D.holder(224, 58, 152, 58) +
      D.cell(232, 72, 38, 30, true) + D.cell(281, 72, 38, 30, false, true) + D.cell(330, 72, 38, 30, true) +
      D.bulb(300, 156, 18, 'dim') +
      t(300, 28, '1 ngược ?', '1 flipped ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 214),
      alt: q('Bên trái ba viên pin đúng chiều thì đèn sáng; bên phải một viên quay ngược thì đèn mờ hơn.',
        'Left shows three cells facing right lighting a bright bulb; right has one flipped cell with a dim bulb.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'right') {
      b = D.holder(24, 48, 224, 62) +
        D.cell(34, 62, 56, 34, true) + D.cell(108, 62, 56, 34, true) + D.cell(182, 62, 56, 34, true) +
        arr(262, 79, 296, 79, GREEN) +
        D.voltmeter(336, 79, 26) +
        t(200, 152, '4,5 V', '4.5 V', { size: 22, weight: 800, fill: GREEN });
      return card(b, 198);
    }
    b = D.holder(24, 48, 224, 62) +
      D.cell(34, 62, 56, 34, true) + D.cell(108, 62, 56, 34, false, true) + D.cell(182, 62, 56, 34, true) +
      arr(262, 79, 296, 79, RED) +
      D.voltmeter(336, 79, 26) +
      t(200, 152, '1,5 V', '1.5 V', { size: 22, weight: 800, fill: RED });
    return card(b, 198);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'Pin khô thường: 1,5 V', 'Dry cell: 1.5 V', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '3+ pin: ngược 1 vẫn chạy', '3+ cells: 1 flipped runs', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Hai sự thật: pin khô thường ghi 1,5 V; đồ dùng từ ba viên trở lên vẫn có thể chạy dù ngược một viên.',
        'Two facts: dry cells are marked 1.5 V; devices with three or more cells may still run with one backwards.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.holder(24, 52, 208, 58) +
        t(128, 79, '4 × 1,5 V', '4 × 1.5 V', { size: 22, weight: 800, fill: INK }) +
        arr(244, 81, 274, 81, SLATE) +
        D.voltmeter(326, 81, 28) +
        t(200, 152, 'Sao chỉ 3 V ?', 'Why only 3 V ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Hộp bốn viên pin 1,5 V đo cả hộp chỉ được 3 V.', 'Four 1.5 V cells in a box read only 3 V across the pack.') };
    }
    if (kind === 'c2') {
      b = D.rect(24, 34, 148, 92, '#f1f5f9', null, 0, 10) +
        D.voltmeter(98, 80, 26) +
        arr(184, 80, 224, 80, SLATE) +
        D.rect(236, 34, 140, 92, '#eff6ff', null, 0, 10) +
        t(306, 72, 'Đo sao?', 'Which?', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 158, 'Cách nào chắc ?', 'Most reliable ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Chọn cách đo chắc chắn để xem chiều lắp pin có đổi số vôn không.', 'Choosing the most reliable way to test if cell direction changes total voltage.') };
    }
    if (kind === 'p1') {
      b = arr(48, 76, 132, 76, GREEN) +
        arr(212, 76, 154, 76, RED) +
        t(306, 86, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 140, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 184), alt: q('Hai lực đẩy ngược nhau nên phần đóng góp bị trừ bớt.', 'Opposite pushes cancel part of each other.') };
    }
    if (kind === 'p2') {
      b = D.holder(24, 58, 152, 58) +
        D.cell(32, 72, 38, 30, true) + D.cell(81, 72, 38, 30, false, true) + D.cell(130, 72, 38, 30, true) +
        t(294, 68, 'Để vậy chơi?', 'Leave it?', { size: 22, weight: 700, fill: INK }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bạn Bảo định để nguyên viên pin ngược chơi tới hết pin.', 'Bao wants to leave the backwards cell in until all cells drain.') };
    }
    if (kind === 'p3') {
      b = D.holder(24, 58, 208, 58) +
        D.cell(32, 72, 38, 30, true) + D.cell(82, 72, 38, 30, true) +
        D.cell(132, 72, 38, 30, false, true) + D.cell(182, 72, 38, 30, false, true) +
        D.voltmeter(316, 87, 26) +
        t(200, 156, 'Số vôn và đèn ?', 'Volts and bulb ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Hộp bốn viên pin giống nhau có hai viên ngược chiều.', 'Four identical cells with two reversed.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 52, '6 viên', '6 cells', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, '1 ngược', '1 flipped', { size: 22, weight: 700, fill: RED }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 52, 'Cả hộp?', 'Total?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? V', '? V', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Hộp sáu viên 1,5 V có một viên lắp ngược.', 'A six-cell 1.5 V pack with one reversed cell.') };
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
        ['A', '6,2', '6.2', '40'],
        ['B', '4,8', '4.8', '12'],
        ['C', '4,4', '4.4', '26'],
        ['D', '3,1', '3.1', '33']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Hộp?', 'Pack?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'U (V)', 'U (V)', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Giờ sáng', 'Hours', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="pack-row">' +
          D.path('M12,' + (y + 58) + ' H388', '#cbd5e1', 1.5) +
          t(62, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          t(166, y + 20, r[1], r[2], { size: 22, weight: 700, fill: INK }) +
          '<text x="304" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[3] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 hộp pin A, B, C, D với hiệu điện thế và số giờ đèn sáng.', 'Table of 4 packs A, B, C, D with voltage and hours lit.') };
    }
    if (kind === 'a1') {
      b = D.holder(24, 58, 152, 58) +
        D.cell(32, 72, 38, 30, true) + D.cell(81, 72, 38, 30, true) + D.cell(130, 72, 38, 30, true) +
        t(294, 68, 'Chỉ 3,6 V', 'Only 3.6 V', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Ba viên pin lắp đúng chiều mà đo cả hộp chỉ được 3,6 V.', 'Three cells placed right way measure only 3.6 V total.') };
    }
    if (kind === 'a2') {
      b = D.bulb(86, 80, 22, 'off') +
        t(86, 144, 'Đèn X', 'Bulb X', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.bulb(314, 80, 22, 'off') +
        t(314, 144, 'Đèn Y', 'Bulb Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh độ sáng của bóng đèn X và bóng đèn Y khi cùng dùng 3 V.', 'Comparing brightness of Bulb X and Bulb Y on 3 V.') };
    }
    /* a3 */
    b = D.holder(24, 62, 152, 58) +
      D.cell(32, 76, 38, 30, true) + D.cell(81, 76, 38, 30, true) + D.cell(130, 76, 38, 30, true) +
      t(294, 68, 'Hộp ấm lên', 'Warm box', { size: 22, weight: 700, fill: INK }) +
      t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Hộp pin của xe đồ chơi đang ấm lên, em nhỏ vẫn muốn chơi tiếp.', 'The toy car battery box feels warm and the child wants to keep playing.') };
  }

  function figSummary() {
    var b = D.holder(22, 58, 128, 52) +
      D.cell(28, 70, 34, 28, true) + D.cell(69, 70, 34, 28, false, true) + D.cell(110, 70, 34, 28, true) +
      t(86, 148, '1 ngược', '1 flipped', { size: 22, weight: 700, fill: RED }) +
      arr(160, 84, 194, 84, SLATE) +
      D.voltmeter(230, 84, 24) +
      t(230, 148, '1,5 V', '1.5 V', { size: 22, weight: 700, fill: BLUE }) +
      arr(264, 84, 294, 84, SLATE) +
      D.bulb(334, 84, 20, 'dim') +
      t(334, 148, 'Đèn mờ', 'Dim', { size: 22, weight: 700, fill: INK });
    return {
      svg: card(b, 186),
      alt: q('Tóm tắt: một viên quay ngược làm tổng hiệu điện thế giảm còn 1,5 V nên đèn mờ.',
        'Summary: one flipped cell cuts total voltage to 1.5 V, dimming the bulb.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'right' ? D.cell(16, 20, 64, 28, true)
      : kind === 'flip' ? D.cell(16, 20, 64, 28, false, true)
      : D.bulb(48, 32, 16, 'dim');
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'p8dt-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử đèn cắm trại dùng 4 viên pin mới 1,5 V. Thợ đo từng viên đều 1,5 V, nhưng đo cả hộp chỉ được 3 V. Vì sao?',
      'Suppose a camp lamp uses 4 fresh 1.5 V cells. Each measures 1.5 V, yet the full box reads only 3 V. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Hai viên trong hộp đã cạn hết điện nên không đóng góp vôn nào.',
          'Two cells in the box are dead and add zero volts.'),
        correct: false,
        feedback: q('Đề đã cho biết thợ đo từng viên đều đủ 1,5 V mà?',
          'The worker already measured every single cell at 1.5 V—what else could lower the total?')
      },
      {
        text: q('Một viên lắp ngược nên trừ bớt: 4,5 − 1,5 = 3 V.',
          'One cell is backwards so it subtracts: 4.5 − 1.5 = 3 V.'),
        correct: true,
        feedback: q('Ba viên đúng chiều cộng lại 4,5 V, trừ viên ngược 1,5 V còn đúng 3 V.',
          'Three cells right way give 4.5 V; minus 1.5 V leaves 3 V.')
      },
      {
        text: q('Bóng đèn đã xài bớt một nửa số vôn ngay trước khi thợ đo.',
          'The bulb already used up half the volts before measuring.'),
        correct: false,
        feedback: q('Thợ đo ngay hai đầu hộp pin thì bóng đèn đâu có chia bớt số vôn của hộp?',
          'Measuring directly across the battery box shows its own volts—why is the reading lower than expected?')
      },
      {
        text: q('Pin để trong hộp kín thì mỗi viên tự giảm còn một nửa số vôn.',
          'Cells inside a closed holder drop to half their voltage each.'),
        correct: false,
        feedback: q('Nếu vậy thì hộp ba viên lắp đúng có đo được đủ 4,5 V không?', 'If so, could a correct three-cell box still read 4.5 V?')
      }
    ],
    explain: q('Khi có 1 viên lắp ngược trong hộp 4 viên 1,5 V: 1,5 + 1,5 + 1,5 − 1,5 = 3 V.',
      'With 1 reversed cell in a 4-cell 1.5 V pack: 1.5 + 1.5 + 1.5 − 1.5 = 3 V.')
  };

  var Q_C2 = {
    id: 'p8dt-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử thầy muốn biết chiều lắp pin có đổi số vôn cả hộp không. Cách đo nào chắc chắn nhất?',
      'Suppose a teacher wants to check if cell direction changes total voltage. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('Cùng 3 viên không đèn, đo đúng chiều rồi đảo 1 viên, lặp 5 bộ.',
          'Same 3 cells with no bulb, measure right then 1 flipped, 5 sets.'),
        correct: true,
        feedback: q('Dùng cùng 3 viên chỉ đổi chiều 1 viên và lặp 5 bộ giúp so rất công bằng.',
          'Testing the same 3 cells with only direction changed across 5 sets isolates the effect.')
      },
      {
        text: q('Chỉ đo hộp pin một lần duy nhất lúc có một viên quay ngược.',
          'Measure the box just once with one cell turned backwards.'),
        correct: false,
        feedback: q('Không đo lúc đúng chiều để so sánh thì sao biết số vôn có đổi hay không?',
          'Without measuring the right-way pack to compare, how do you see any change?')
      },
      {
        text: q('Đo bộ pin mới lắp đúng rồi so với bộ pin cũ lắp ngược một viên.',
          'Measure a new pack right way and an old pack with one flipped.'),
        correct: false,
        feedback: q('Pin mới và pin cũ đã khác nhau một yếu tố nữa; vậy có còn công bằng không?',
          'New versus old cells add a second variable—is that a fair comparison?')
      },
      {
        text: q('Nhìn bằng mắt xem bóng đèn sáng hay mờ rồi đoán luôn số vôn.',
          'Look at how bright or dim the bulb is and guess the volts.'),
        correct: false,
        feedback: q('Nhìn mắt đoán có chính xác bằng dùng vôn kế đo trực tiếp không?',
          'Can eyeballing a bulb replace measuring volts directly with a voltmeter?')
      }
    ],
    explain: q('Phép thử công bằng giữ nguyên bộ pin, chỉ đảo chiều một viên rồi lặp lại nhiều bộ pin.',
      'A fair test keeps the same cells, reverses only one cell’s direction, and repeats across sets.')
  };

  var Q_P1 = {
    id: 'p8dt-p1', type: 'mcq', kind: 'connect',
    prompt: q('Góp sức ngược phía thì bị trừ bớt. Chuyện nào cùng cách đó?',
      'Pushing in the opposite direction cancels part of the effort. Which example matches?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Ba bạn xếp hàng chờ nên đi qua cửa lớp lâu hơn mọi bữa.',
          'Three friends stand in line so passing the doorway takes longer.'),
        correct: false,
        feedback: q('Xếp hàng là chờ lần lượt chứ có ai đẩy ngược lại đâu?',
          'Waiting in line is taking turns—is anyone pushing the opposite way?')
      },
      {
        text: q('Chiếc xe chở thêm bao gạo nặng nên chạy ì hơn bình thường.',
          'A cart carries an extra sack of rice and rolls more sluggishly.'),
        correct: false,
        feedback: q('Bao gạo có đẩy xe lùi lại không, hay chỉ làm xe nặng hơn?', 'Does the rice sack push the cart backward, or only make it heavier?')
      },
      {
        text: q('Hai bạn đẩy thùng tới, một bạn đẩy ngược lại nên thùng đi chậm.',
          'Two friends push a box forward while one pushes back, slowing it.'),
        correct: true,
        feedback: q('Người đẩy ngược làm giảm phần đẩy tới, giống viên pin ngược trừ bớt số vôn.',
          'The opposite push cancels part of the forward push, just like a reversed cell.')
      },
      {
        text: q('Vòi nước bị vặn bớt van nên dòng nước chảy nhỏ lại dần.',
          'A tap valve is partly closed so the water stream gets thinner.'),
        correct: false,
        feedback: q('Van vặn bớt thì có thứ gì đẩy nước chảy ngược lại không?', 'When the valve is partly closed, does anything push the water back?')
      }
    ],
    explain: q('Giống hai người đẩy tới gặp một người đẩy ngược, hai viên pin đúng chiều gặp một viên ngược nên phần đóng góp bị trừ.',
      'Just like two pushing forward against one pushing back, a reversed cell subtracts from the forward voltage.')
  };

  var Q_P2 = {
    id: 'p8dt-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bảo nói: “Một viên lắp ngược mà xe vẫn chạy thì khỏi sửa, cứ chơi tới hết pin.” Bảo nhầm ở đâu?',
      'Bao says: "If the car still runs with one cell backwards, leave it alone and play till empty." Where is Bao wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Để vậy chơi thì viên ngược được sạc đầy lại, nên pin xài được lâu hơn.', 'Left that way, the backwards cell gets charged up again, so it lasts longer.'),
        correct: false,
        feedback: q('Pin khô thường có phải loại sạc lại được không?', 'Is an ordinary dry cell the kind you can recharge?')
      },
      {
        text: q('Có viên ngược là dòng điện không qua được, nên xe sẽ đứng hẳn lại ngay.', 'One backwards cell blocks the current, so the car must stop at once.'),
        correct: false,
        feedback: q('Xe vẫn đang lết tới; vậy trong mạch có dòng điện không?', 'The car is still creeping along, so is there current in the circuit?')
      },
      {
        text: q('Dòng điện đã đổi chiều, nên xe phải chạy lùi chứ không chạy tới được.', 'The current has reversed, so the car should run backward, not forward.'),
        correct: false,
        feedback: q('Hai viên đẩy tới, một viên đẩy lui; phía nào mạnh hơn?', 'Two cells push forward and one pushes back, so which side is stronger?')
      },
      {
        text: q('Pin kia đẩy dòng ngược vào viên đó, dễ nóng, rỉ nước và hư đồ.',
          'Other cells push current backwards into it, risking heat, leaks, damage.'),
        correct: true,
        feedback: q('Chơi tiếp dễ làm viên pin ngược nóng lên, chảy nước và hư đồ chơi.',
          'Leaving it in risks overheating, leaking fluid, and damaging the toy.')
      }
    ],
    explain: q('Các viên đúng chiều đẩy dòng điện ngược qua viên lắp ngược, làm nó dễ nóng, rò rỉ nước và hỏng đồ chơi; phải tắt và nhờ người lớn lắp lại.',
      'The forward cells force current backwards through the flipped cell, causing heat and leaks; switch off and ask an adult to refit it.')
  };

  var Q_P3 = {
    id: 'p8dt-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử thợ lắp thử hộp 4 viên pin 1,5 V giống nhau mà có tới 2 viên bị ngược. Vôn kế chỉ mấy và đèn thế nào?',
      'Suppose a worker fits 4 identical 1.5 V cells with 2 reversed. What does the voltmeter read and what happens to the bulb?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Vôn kế chỉ chừng 4,5 V vì bốn viên vẫn góp gần đủ với nhau.',
          'Voltmeter reads about 4.5 V as all four cells nearly add up.'),
        correct: false,
        feedback: q('Con thử coi hai viên ngược đẩy dòng điện về phía nào?', 'Which way do the two backwards cells push the current?')
      },
      {
        text: q('Vôn kế chỉ chừng 0 V và đèn không sáng vì hai cặp trừ hết nhau.',
          'Voltmeter reads about 0 V and the bulb stays off as pairs cancel.'),
        correct: true,
        feedback: q('Hai viên đẩy tới (3 V) trừ hai viên đẩy lui (3 V) còn 0 V nên đèn tắt.',
          'Two pushing forward (3 V) cancel two pushing back (3 V), leaving 0 V.')
      },
      {
        text: q('Vôn kế chỉ chừng 3 V và đèn sáng vừa bằng hai viên pin.',
          'Voltmeter reads about 3 V and the bulb glows like two cells.'),
        correct: false,
        feedback: q('Con đã tính tới phần của hai viên ngược chưa?', 'Have you counted what the two backwards cells do?')
      },
      {
        text: q('Vôn kế chỉ chừng 1,5 V và đèn vẫn sáng mờ như có một viên.',
          'Voltmeter reads about 1.5 V and the bulb glows dimly like one cell.'),
        correct: false,
        feedback: q('Hộp này có mấy viên đẩy tới, mấy viên đẩy lui?', 'How many cells push forward here, and how many push back?')
      }
    ],
    explain: q('Hai viên đẩy tới tạo 3 V, hai viên đẩy ngược trừ đi 3 V nên hiệu điện thế cả hộp chừng 0 V, đèn tắt.',
      'Two cells forward give 3 V and two backwards subtract 3 V, leaving 0 V so the bulb stays off.')
  };

  var Q_P4 = {
    id: 'p8dt-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử hộp pin có 6 viên giống nhau, mỗi viên 1,5 V, trong đó có 1 viên lắp ngược. Hiệu điện thế cả hộp là bao nhiêu vôn?',
      'Suppose a battery box holds 6 identical 1.5 V cells with 1 reversed. What is the total voltage of the box in volts?'),
    figure: figQ('p4'),
    answer: 6, tolerance: 0,
    unit: q('V', 'V'),
    commonErrors: [
      {
        value: 9,
        feedback: q('9 là khi cả 6 viên đều lắp đúng chiều. Có 1 viên ngược đầu thì con đã trừ phần của nó chưa?',
          '9 V is when all 6 face the right way. Have you subtracted the 1 reversed cell?')
      },
      {
        value: 7.5,
        feedback: q('7,5 mới chỉ bỏ qua viên ngược mà chưa trừ bớt phần nó đẩy ngược lại. Tính lại thử nhé?',
          '7.5 V only skips the flipped cell without subtracting its opposite push—try again?')
      },
      {
        value: 4,
        feedback: q('4 mới là số viên còn dư sau khi trừ cặp ngược nhau. Con nhân với số vôn mỗi viên thì ra mấy?',
          '4 is just the count of remaining cells. Multiply by each cell’s volts—what do you get?')
      }
    ],
    wrongFeedback: q('Con lấy tổng các viên đúng chiều trừ đi phần của viên ngược thì ra bao nhiêu vôn?',
      'Subtract the reversed cell’s voltage from the forward cells’ total—what do you get?'),
    hint: q('Có 5 viên đúng chiều và 1 viên ngược chiều, mỗi viên 1,5 V; vậy phần còn dư là mấy viên?',
      'With 5 cells forward and 1 backwards at 1.5 V each, how many cells remain uncancelled?'),
    explain: q('Năm viên đúng chiều: 5 × 1,5 = 7,5 V; trừ viên ngược: 7,5 − 1,5 = 6 V.',
      'Five forward cells: 5 × 1.5 = 7.5 V; minus the reversed cell: 7.5 − 1.5 = 6 V.')
  };

  var Q_P5 = {
    id: 'p8dt-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng người lớn kiểm và sửa chiếc xe đồ chơi lết chậm theo đúng trình tự.',
      'Order the 5 steps an adult takes to inspect and fix the slow toy car.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Tắt công tắc của chiếc xe đồ chơi', 'Turn off the toy car switch') },
      { id: 'o2', text: q('Mở nắp hộp pin trên thân xe', 'Open the battery compartment cover') },
      { id: 'o3', text: q('Coi dấu + và − khắc sẵn trong hộp', 'Check the + and − marks inside') },
      { id: 'o4', text: q('Xoay lại viên nằm ngược đúng theo dấu', 'Flip the backwards cell to match marks') },
      { id: 'o5', text: q('Đóng nắp rồi bật công tắc chạy thử', 'Close the cover and switch on to test') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Tắt công tắc → mở nắp hộp → coi dấu + và − → xoay lại viên ngược → đóng nắp bật thử.',
      'Switch off → open cover → check + and − → flip backwards cell → close and test.')
  };

  var Q_P6 = {
    id: 'p8dt-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 hộp pin (3,1 tới 6,2 V, sáng 12 tới 40 giờ). Đèn cần hộp từ 4 tới 5 V và sáng ít nhất 20 giờ. Chọn hộp nào?',
      'Suppose a table lists 4 packs (3.1 to 6.2 V, 12 to 40 hr). The lamp needs 4 to 5 V and at least 20 hr. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Hộp A vì sáng lâu nhất trong bảng (tới 40 giờ liền).',
          'Pack A because it lasts longest in the table (40 hr).'),
        correct: false,
        feedback: q('Con xem cột số vôn: hộp A có nằm trong khoảng đèn cần không?', 'Check the volts column: is pack A inside the range the lamp needs?')
      },
      {
        text: q('Hộp B vì hiệu điện thế 4,8 V nằm sát ngưỡng 5 V nhất.',
          'Pack B because 4.8 V is closest to the 5 V limit.'),
        correct: false,
        feedback: q('Con xem cột giờ sáng: hộp B có đủ số giờ đèn cần không?', 'Check the hours column: does pack B last long enough?')
      },
      {
        text: q('Hộp C vì hiệu điện thế 4,4 V và sáng được tới 26 giờ.',
          'Pack C because it gives 4.4 V and lasts 26 hr.'),
        correct: true,
        feedback: q('Hộp C đạt cả hai điều kiện: số vôn nằm giữa 4 và 5, sáng lâu hơn 20 giờ.', 'Pack C meets both needs: its volts lie between 4 and 5 and it lasts over 20 hours.')
      },
      {
        text: q('Hộp D vì sáng tới 33 giờ mà chỉ cần có 3,1 V thôi.', 'Pack D because it lasts 33 hr while needing only 3.1 V.'),
        correct: false,
        feedback: q('Con so số vôn của hộp D với mức thấp nhất mà đèn cần?', 'How do pack D’s volts compare with the lowest the lamp needs?')
      }
    ],
    explain: q('Chỉ hộp C đạt cả hai: 4,4 V nằm giữa 4 và 5 V, sáng 26 giờ, không dưới 20 giờ.', 'Only pack C meets both: 4.4 V is between 4 and 5 V, and 26 hours is not under 20.')
  };

  var Q_A1 = {
    id: 'p8dt-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử quạt 3 viên mới thay pin, lắp đúng chiều mà quay yếu; thợ đo cả hộp chỉ 3,6 V chứ không phải 4,5 V. Nghi gì và kiểm thế nào?',
      'Suppose a 3-cell fan has fresh right-way cells yet spins weakly; the pack measures 3.6 V, not 4.5 V. What do you suspect and test?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi pin sạc 1,2 V; đọc số vôn trên vỏ rồi đo từng viên so pin thường.',
          'Suspect 1.2 V rechargeables; read labels and measure each vs dry cells.'),
        correct: true,
        feedback: q('Ba viên 1,2 V cộng lại đúng 3,6 V; đọc nhãn và đo từng viên giúp xác nhận ngay.',
          'Three 1.2 V cells add up to 3.6 V; reading labels and measuring verifies it.')
      },
      {
        text: q('Nghi cánh quạt dính bụi nên nặng; lau cánh quạt rồi đo lại cả hộp pin một lần.', 'Suspect dusty blades are too heavy; wipe them, then measure the pack again once.'),
        correct: false,
        feedback: q('Bụi cánh quạt có làm giảm số vôn đo trên hai đầu hộp pin không?',
          'Can dust on blades lower the voltage read across the battery box?')
      },
      {
        text: q('Nghi pin mới nào lúc đầu cũng yếu; cho quạt chạy nửa ngày rồi coi có mạnh lên.', 'Suspect new cells always start weak; run the fan half a day and see if it speeds up.'),
        correct: false,
        feedback: q('Pin xài thêm nửa ngày thì số vôn dễ tăng hay dễ giảm?', 'After half a day of use, are the volts more likely to rise or fall?')
      },
      {
        text: q('Nghi dây trong quạt dài quá; thay dây ngắn rồi coi quạt quay.', 'Suspect the fan wires are too long; fit shorter ones and watch.'),
        correct: false,
        feedback: q('Thợ đo ngay hai đầu hộp pin; vậy dây trong quạt có ảnh hưởng tới số đo không?', 'The worker measured right across the pack, so would the fan wires change the reading?')
      }
    ],
    explain: q('Nhiều pin sạc chỉ ghi 1,2 V thay vì 1,5 V nên ba viên cộng lại là 3,6 V. Thợ kiểm nhãn và đo từng viên để biết đúng.',
      'Many rechargeable cells are rated 1.2 V instead of 1.5 V, totaling 3.6 V for three cells.')
  };

  var Q_A2 = {
    id: 'p8dt-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử lớp muốn biết bóng đèn X hay bóng đèn Y sáng hơn khi cùng dùng 3 V. Cách so nào công bằng nhất?',
      'Suppose a class wants to know whether Bulb X or Bulb Y is brighter on 3 V. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Lắp bóng X với hộp 3 V, bóng Y với hộp 4,5 V trong phòng sáng rồi nhìn.',
          'Put Bulb X on 3 V and Bulb Y on 4.5 V in a bright room, then look.'),
        correct: false,
        feedback: q('Hai bóng đã được cấp cùng số vôn chưa, và phòng sáng thì có dễ so không?', 'Did both bulbs get the same volts, and is a bright room good for comparing?')
      },
      {
        text: q('Đo bóng X cách 20 cm và bóng Y cách 50 cm bằng cùng một máy đo.',
          'Measure Bulb X at 20 cm and Bulb Y at 50 cm with the same light meter.'),
        correct: false,
        feedback: q('Nếu đổi chỗ hai bóng cho nhau thì số đo có đổi không?', 'If the two bulbs swapped places, would the readings change?')
      },
      {
        text: q('Chỉ thử 1 bóng X ở bàn gần cửa sổ và 1 bóng Y trong góc tủ tối.',
          'Test 1 Bulb X near a window and 1 Bulb Y inside a dark cupboard.'),
        correct: false,
        feedback: q('Ánh sáng cửa sổ có lẫn vô số đo không, và thử 1 bóng đã đủ chắc chưa?', 'Could window light get into the reading, and is 1 bulb enough to be sure?')
      },
      {
        text: q('Mỗi loại 5 bóng, cùng hộp 3 V mới, phòng tối, máy đo cách đều 20 cm.',
          '5 bulbs each, same fresh 3 V box, dark room, meter placed 20 cm away.'),
        correct: true,
        feedback: q('Giữ nguyên nguồn 3 V, phòng tối, khoảng cách 20 cm và lặp 5 bóng rất công bằng.',
          'Matching 3 V, dark room, 20 cm distance across 5 bulbs each is fair.')
      }
    ],
    explain: q('Chỉ đổi loại bóng đèn X và Y, giữ nguyên hộp 3 V, phòng tối và khoảng cách đo 20 cm rồi lặp nhiều bóng.',
      'Only swap Bulb X and Y while keeping voltage, darkness, and 20 cm distance fixed across repeats.')
  };

  var Q_A3 = {
    id: 'p8dt-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ đang chơi xe mới thay pin; xe lết chậm và nắp pin ấm lên mà em vẫn muốn chơi tiếp. Con nói gì và làm gì?',
      'A younger child plays with a newly loaded toy car; it crawls slowly and the battery cover feels warm. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em ngừng chơi ngay, gạt tắt xe và đặt xuống chỗ trống.',
        'Ask the child to stop playing, switch the car off, and set it down.'),
      q('Không tự mở nắp pin, không chạm vào pin nóng.',
        'Do not open the battery cover or touch the warm cells yourself.'),
      q('Kêu người lớn kiểm tra và nói pin ấm lên là dấu hiệu bất thường.',
        'Call an adult to check and explain warm batteries signal trouble.')
    ],
    model: q('Khoan chơi nữa em ơi, tắt xe để xuống đây nha! Nắp hộp pin ấm lên là có chuyện rồi. Tụi mình đừng mở nắp, đừng chạm pin, để mình đi kêu người lớn ra coi cho an toàn.', 'Stop playing for now, switch the car off and put it down here! A warm battery lid means something is wrong. Let’s not open the lid or touch the cells. I will get an adult to check it safely.'),
    explain: q('Pin nóng lên là dấu hiệu bất thường; phải tắt đồ chơi và nhờ người lớn kiểm tra.',
      'Warm batteries warn of trouble; turn off the toy and ask an adult to inspect it.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-battery-flip',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: lắp ngược một viên pin sao đồ chơi vẫn chạy mà yếu xìu?',
      'Extension: why a three-cell toy still runs weakly with one cell flipped.'),
    terms: [
      q('nguồn điện', 'power source'),
      q('cực dương', 'positive pole'),
      q('cực âm', 'negative pole'),
      q('hiệu điện thế', 'voltage'),
      q('vôn kế', 'voltmeter'),
      q('dòng điện', 'electric current'),
      q('cường độ dòng điện', 'current strength'),
      q('mạch điện', 'circuit')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2027-01-01',
        title: q('Hai cực của viên pin và hiệu điện thế 1,5 V', 'The two ends of a cell and its 1.5 V (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=7VXQrIsxOX4'
      },
      {
        kind: 'video', lang: 'en', source: 'Study Mondo', verified: '2027-01-01',
        title: q('Ba viên pin, một viên quay ngược: xem ví dụ 1 (tiếng Anh, nâng cao)', 'Three cells with one reversed: watch example 1 (advanced)'),
        url: 'https://www.youtube.com/watch?v=6C26I36Xa_I'
      }
    ],
    steps: {
      hook: {
        scenario: q('Nhà mới thay 3 viên pin cho xe đồ chơi. Bật lên xe vẫn chạy nhưng lết chậm rì, đèn mờ. Mở nắp coi thì thấy một viên nằm ngược đầu.',
          'Fresh cells go into a 3-cell toy car. It still runs, but crawls slowly with a dim light. Opening the cover shows one cell facing backwards.'),
        prompt: q('Theo con, vì sao xe vẫn chạy mà đèn lại mờ yếu?',
          'Why do you think the car still runs, only much more weakly?'),
        figure: figHook(),
        options: [
          { text: q('Viên ngược làm dòng điện bị chia đôi nên xe chạy vừa phải.', 'The reversed cell splits current in half so it runs normally.') },
          { text: q('Hai viên đúng chiều vẫn thắng một viên ngược, nhưng số vôn giảm mạnh.', 'Two right-way cells beat one flipped cell, leaving lower voltage.') },
          { text: q('Cả ba viên tự giảm hiệu điện thế xuống bằng không khi có viên ngược.', 'All three cells drop to zero volts when one sits backwards.') }
        ],
        answer: 1,
        reveal: q('Ba viên đúng chiều cộng lại 4,5 V. Quay ngược một viên thì bị trừ: 1,5 + 1,5 − 1,5 = 1,5 V. Hai viên đúng chiều vẫn đẩy dòng điện đi, nhưng yếu hơn nhiều nên xe chậm và đèn mờ.',
          'Three cells right way add to 4.5 V. One flipped cell subtracts: 1.5 + 1.5 − 1.5 = 1.5 V. The two forward cells still drive current, only far more weakly.')
      },
      explore: {
        intro: q('Vào phòng thử bên dưới với các ca giả sử để đoán độ sáng bóng đèn và phân loại công việc của từng bộ phận trong xe đồ chơi.',
          'Use the lab below with made-up cases to predict bulb brightness and sort the jobs of toy-car parts.'),
        widget: 'p8-battery-flip/lab',
        tasks: [
          {
            id: 'p8dt-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Đèn sáng hơn hay mờ hơn?”.',
              'Get 4 cases right on the first try in "Brighter or dimmer?".')
          },
          {
            id: 'p8dt-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Trong xe đồ chơi, nó làm gì?”.',
              'Get 4 cases right on the first try in "What is its job?".')
          },
          {
            id: 'p8dt-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao đồ chơi ba viên lắp ngược một viên vẫn chạy yếu?',
              'Tell an adult in one sentence: why does a three-cell toy run weakly with one cell flipped?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba viên nối đuôi nhau: cộng và trừ hiệu điện thế', 'Three cells in a row: adding and subtracting volts'),
            items: [
              {
                svg: figChain('right'),
                alt: q('Ba viên pin 1,5 V lắp đúng chiều cộng lại thành 4,5 V.', 'Three 1.5 V cells right way add up to 4.5 V.'),
                text: q('Ba viên 1,5 V đúng chiều cùng đẩy một phía: 1,5 + 1,5 + 1,5 = 4,5 V.',
                  'Three 1.5 V cells right way push together: 1.5 + 1.5 + 1.5 = 4.5 V.')
              },
              {
                svg: figChain('flip'),
                alt: q('Một viên quay ngược trừ bớt còn 1,5 V.', 'One cell flipped subtracts, leaving 1.5 V.'),
                text: q('Một viên quay ngược đẩy ngược lại nên trừ bớt: 1,5 + 1,5 − 1,5 = 1,5 V.',
                  'One flipped cell pushes back, subtracting: 1.5 + 1.5 − 1.5 = 1.5 V.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Vì sao vẫn chạy mà yếu?', 'Why it still runs weakly'),
            items: [
              {
                svg: figChain('right'),
                alt: q('Hai viên đúng chiều vẫn thắng một viên ngược.', 'Two forward cells still beat one flipped cell.'),
                text: q('Hai viên đúng chiều vẫn thắng nên có dòng điện yếu chạy đúng hướng.',
                  'Two forward cells still win, driving a weak current the right way.')
              },
              {
                svg: figChain('flip'),
                alt: q('Hộp pin khắc sẵn dấu + và − để lắp đúng.', 'Holders mark + and − so cells go in right.'),
                text: q('Hộp pin luôn khắc dấu + và − giúp người lớn lắp đúng chiều hai cực.',
                  'Battery holders mark + and − so adults match each cell’s poles.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Pin khô thường ghi 1,5 V. Hãng pin nhắc đồ dùng từ 3 viên trở lên vẫn có thể chạy dù ngược 1 viên.',
              'Dry cells are usually 1.5 V. Makers note devices with 3+ cells may still run with 1 reversed.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: ngược 1 viên thì chỉ mất phần viên đó, còn 3 V. Sự thật: nó còn trừ bớt nên chỉ còn 1,5 V.',
              'Myth: 1 flipped cell leaves 3 V. Fact: it subtracts from another cell, leaving 1.5 V.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: đồ vẫn chạy là pin lắp đúng. Sự thật: từ 3 viên trở lên ngược 1 viên vẫn có thể chạy.',
              'Myth: if it runs, cells are right. Fact: 3+ cell toys may still run with 1 reversed.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Pin nóng hay chảy nước: đừng chạm, kêu người lớn. Dính da, mắt: xả nước sạch ít nhất 15 phút, gọi 115 hoặc 113.',
              'Hot or leaking cell: do not touch, call an adult. Skin or eye contact: rinse 15 min; call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về hiệu điện thế hộp pin, sắp xếp chặng kiểm tra và đọc bảng 4 hộp.',
          'Practise 6 tasks on pack voltage, ordering inspection steps, and reading a 4-pack table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử và bảng kiểm pin đọc từ nhãn vỏ đồ dùng cùng người lớn.',
          'Apply your ideas to three made-up cases, then build a label-reading table at home with an adult.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (KHÔNG tháo pin, KHÔNG mở nắp pin, KHÔNG cắm điện): cùng người lớn tìm ba món chạy bằng pin; đọc tem hay giấy hướng dẫn coi món đó dùng mấy viên và mỗi viên mấy vôn; kẻ bảng ba cột: tên món, số viên, tổng số vôn nếu lắp đúng hết; tính thêm cột nếu 1 viên ngược thì còn mấy vôn. Viết 2 câu: món nào sẽ không chạy, món nào vẫn có thể chạy yếu.',
          'Home task (NO removing cells, NO opening covers, NO outlets): with an adult, find 3 battery-powered items and read labels or manuals for cell count and volts per cell. Make a table with item name, cell count, total volts right way, and volts if 1 cell is flipped. Write 2 sentences on which will not run and which may still run weakly.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('right'),
            alt: q('Viên pin lắp đúng chiều.', 'Cell facing the right way.'),
            text: q('Ba viên 1,5 V đúng chiều cộng lại thành 4,5 V.',
              'Three 1.5 V cells right way add to 4.5 V.')
          },
          {
            svg: kpSvg('flip'),
            alt: q('Viên pin lắp ngược chiều.', 'Cell facing backwards.'),
            text: q('Một viên quay ngược trừ bớt phần của một viên khác.',
              'One reversed cell cancels another cell’s voltage.')
          },
          {
            svg: kpSvg('bulb'),
            alt: q('Bóng đèn sáng mờ.', 'Dim bulb.'),
            text: q('Đồ 3 viên trở lên vẫn có thể chạy yếu khi ngược 1 viên.',
              '3+ cell devices may still run weakly with 1 flipped.')
          }
        ],
        links: [
          {
            lesson: 'p8-meters',
            note: q('Ôn lại hiệu điện thế, cường độ dòng điện và vôn kế.',
              'Review voltage, current strength, and voltmeters.')
          },
          {
            lesson: 'p8-circuits',
            note: q('Xem lại nguồn điện và cực dương, cực âm trong mạch kín.',
              'Review power sources and poles in closed circuits.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8dt-r1',
            front: q('Ba viên pin 1,5 V lắp đúng chiều nối đuôi nhau cho mấy vôn?',
              'What total voltage do three right-way 1.5 V cells give?'),
            back: q('Cộng cả ba viên: 1,5 + 1,5 + 1,5 = 4,5 V.',
              'Adding all three: 1.5 + 1.5 + 1.5 = 4.5 V.')
          },
          {
            id: 'p8dt-r2',
            front: q('Trong hộp 3 viên 1,5 V, quay ngược 1 viên thì còn mấy vôn?',
              'In a 3-cell 1.5 V box, what remains if 1 cell is flipped?'),
            back: q('Chỉ còn 1,5 V vì viên ngược trừ bớt một viên đúng chiều.',
              'Only 1.5 V because the reversed cell cancels one forward cell.')
          },
          {
            id: 'p8dt-r3',
            front: q('Vì sao đồ dùng chạy vẫn chưa chắc là pin đã lắp đúng hết?',
              'Why does a running device not guarantee every cell is right way?'),
            back: q('Với đồ từ 3 viên trở lên, ngược 1 viên vẫn có thể chạy dù yếu hơn.',
              'With 3 or more cells, it may still run weakly with 1 reversed.')
          },
          {
            id: 'p8dt-r4',
            front: q('Làm sao biết chiều lắp pin đúng trong hộp pin?',
              'How do you know which way cells go inside a holder?'),
            back: q('Nhờ người lớn coi dấu + và − khắc sẵn trong hộp để khớp đúng hai cực.',
              'An adult matches the + and − marks engraved inside the holder.')
          },
          {
            id: 'p8dt-r5',
            front: q('Quy tắc an toàn khi thấy pin nóng hay chảy nước là gì?',
              'What is the safety rule if a cell is hot or leaking?'),
            back: q('Pin nóng hay chảy nước: đừng chạm, kêu người lớn. Dính da, mắt: xả nước sạch ít nhất 15 phút, gọi 115 hoặc 113.',
              'Hot or leaking cell: do not touch, call an adult. Skin or eye contact: rinse 15 min; call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
