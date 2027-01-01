/* Lesson c8-cane-lime (version 1): Lò nấu đường mía: sao thợ thả chút vôi vô chảo nước mía?
 * Khoa học tự nhiên 8 — Mở rộng (Acid, base, pH và Muối).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Viện Nghiên cứu Mía Đường, Nhớ nước chè hai (vienmiaduong.vn/vi/chitiettin.php?idTin=2972) [trích]:
 *   nước mía nấu sôi thì thợ cho vôi theo tỉ lệ để khử độ chua và làm nước đường trong hơn, rồi vớt bọt, lóng cặn.
 * - Báo Thanh Niên, 30 năm giữ chảo nấu đường (thanhnien.vn/nghe-xua-con-mot-chut-nay-ky-4-30-nam-giu-chao-nau-duong-185316818.htm) [trích]:
 *   ở làng Bảo An (Quảng Nam), bỏ vôi già một chút là hỏng mẻ đường, non thì đường chua.
 * - Báo Công an Nhân dân, Nhọc nhằn đường thủ công xứ Quảng (cand.com.vn/phong-su/nhoc-nhan-duong-thu-cong-xu-quang-i686481/) [trích]:
 *   cho vôi tôi vô vạc thì tạp chất kết tủa, bồng lên theo bọt; 1 muỗng cà phê vôi cho 300 lít mật.
 * - Sewwandi và cộng sự (scispace.com/pdf/optimizing-pre-liming-ph-for-efficient-juice-clarification-tmt8h685g5.pdf) [trích]:
 *   nâng pH từ chừng 5,2 lên 7,5 tới 7,8; vôi tạo calcium phosphate cuốn cặn.
 * - An toàn: MedlinePlus (medlineplus.gov/ency/article/002492.htm) [trích], NHS (nhs.uk/conditions/burns-and-scalds/) [trích], QĐ 1166/QĐ-TTg (115, 113).
 * - Số liệu trong các câu hỏi, bảng bốn mẻ và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|L|lít|mL|g|kg|%|°C|giờ|phút|ngày|muỗng|lần|nồi|mẻ|câu|lò)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|L|litres?|mL|g|kg|%|°C|hours?|hr|minutes?|min|days?|tsp|times?|pots?|batches?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['c8-cane-lime/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.pan(98, 92, 62, 50, false) +
      D.scumClump(76, 114, 6) + D.scumClump(118, 118, 6) +
      D.limeSpeck(94, 48, 12) +
      arr(170, 92, 224, 92, SLATE) +
      D.pan(300, 92, 62, 50, true) +
      D.foam(276, 86, 6) + D.foam(300, 84, 6) + D.foam(324, 86, 6) +
      t(98, 174, 'Đục, thêm vôi', 'Cloudy + lime', { size: 22, weight: 700, fill: INK }) +
      t(300, 174, 'Trong dần ?', 'Clears up ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 214),
      alt: q('Chảo nước mía đục bên trái được thả chút vôi, chuyển sang chảo nước trong nổi bọt bên phải.',
        'A cloudy cane-juice pan on the left receives a little lime and turns into a clearer pan with foam on the right.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'ph') {
      b = D.pan(94, 92, 56, 46, false) +
        D.limeSpeck(90, 48, 10) +
        arr(160, 92, 198, 92, SLATE) +
        D.phScale(210, 78, 168, 26, 7.5) +
        t(216, 134, '0', '0', { size: 22, weight: 700, fill: INK }) +
        t(294, 134, '7', '7', { size: 22, weight: 700, fill: INK }) +
        t(368, 134, '14', '14', { size: 22, weight: 700, fill: INK }) +
        t(94, 172, 'Hơi chua', 'Sour', { size: 22, weight: 700, fill: RED }) +
        t(294, 172, 'pH 7–8', 'pH 7–8', { size: 22, weight: 700, fill: BLUE });
      return card(b, 206);
    }
    b = D.pan(94, 92, 56, 46, false) +
      D.scumClump(76, 114, 6) + D.scumClump(110, 112, 6) +
      arr(160, 92, 208, 92, SLATE) +
      D.pan(286, 92, 56, 46, true) +
      D.foam(264, 86, 6) + D.foam(286, 84, 6) + D.foam(308, 86, 6) +
      D.scumClump(286, 126, 6) +
      t(94, 172, 'Vón cặn', 'Clumps', { size: 22, weight: 700, fill: INK }) +
      t(286, 172, 'Vớt bỏ', 'Skim off', { size: 22, weight: 700, fill: GREEN });
    return card(b, 206);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'pH: 5,2 → 7,5–7,8', 'pH: 5.2 → 7.5–7.8', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '1 muỗng / 300 L mật', '1 tsp / 300 L syrup', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Hai con số thật: pH nước mía nâng từ khoảng 5,2 lên 7,5 đến 7,8; có lò ở Quảng Nam dùng khoảng 1 muỗng cà phê vôi cho 300 lít mật.',
        'Two real numbers: juice pH rises from about 5.2 to 7.5–7.8; one Quang Nam kiln uses about 1 teaspoon of lime per 300 L of syrup.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.cane(72, 86, 1.0) + D.limeSpeck(128, 80, 12) +
        t(96, 160, 'Mía 6 ngày', '6-day cane', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.pan(304, 92, 54, 44, false) +
        t(304, 160, 'Vẫn chua', 'Still sour', { size: 22, weight: 700, fill: RED });
      return { svg: card(b, 204), alt: q('Bó mía để 6 ngày đem ép và cho vôi như cũ nhưng nước vẫn chua.', 'Cane cut 6 days earlier pressed with the usual lime yet juice stays sour.') };
    }
    if (kind === 'c2') {
      b = D.rect(24, 34, 148, 92, '#f1f5f9', null, 0, 10) +
        t(98, 72, '10 nồi', '10 pots', { size: 22, weight: 800, fill: INK }) +
        arr(184, 80, 224, 80, SLATE) +
        D.rect(236, 34, 140, 92, '#eff6ff', null, 0, 10) +
        t(306, 72, 'Thử sao?', 'Which?', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 158, 'Cách nào chắc ?', 'Most reliable ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Thử 10 nồi nước mía để kiểm xem nước trong nhờ vôi hay nhờ đun.', 'Testing 10 pots of juice to see whether lime or boiling clears it.') };
    }
    if (kind === 'p1') {
      b = D.limeSpeck(64, 72, 14) +
        arr(98, 78, 142, 78, SLATE) +
        D.phScale(156, 66, 134, 24, 7.0) +
        t(338, 86, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 140, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 184), alt: q('Dùng base trung hoà acid để bớt chua.', 'Using a base to neutralise acid and reduce sourness.') };
    }
    if (kind === 'p2') {
      b = D.limeSpeck(76, 82, 14) +
        arr(108, 88, 146, 88, SLATE) +
        D.sugarCrystal(182, 88, 14) +
        t(290, 72, '→ muối?', '→ salt?', { size: 22, weight: 700, fill: INK }) +
        t(290, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bạn Lộc nghĩ vôi biến đường thành muối.', 'Loc thinks lime turns sugar into salt.') };
    }
    if (kind === 'p3') {
      b = D.limeSpeck(72, 54, 12) + D.limeSpeck(98, 54, 12) + D.limeSpeck(124, 54, 12) +
        D.pan(98, 102, 56, 44, false) +
        t(296, 72, 'Gấp 3 lần', '3× lime', { size: 22, weight: 700, fill: RED }) +
        t(296, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Cho lượng vôi gấp ba lần mức cần vào chảo nước mía.', 'Adding three times as much lime as needed into the pan.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 52, '196 g', '196 g', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, 'H₃PO₄', 'H₃PO₄', { size: 22, weight: 700, fill: BLUE }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 52, '? g', '? g', { size: 22, weight: 800, fill: RED }) +
        t(306, 108, 'Ca(OH)₂', 'Ca(OH)₂', { size: 22, weight: 700, fill: BLUE });
      return { svg: card(b, 176), alt: q('Tính khối lượng Ca(OH)₂ cần để phản ứng hết với 196 g H₃PO₄.', 'Calculate the mass of Ca(OH)₂ needed to react with 196 g of H₃PO₄.') };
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
        ['A', '7,6', '7.6', '9'],
        ['B', '9,4', '9.4', '2'],
        ['C', '7,3', '7.3', '3'],
        ['D', '5,8', '5.8', '11']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Mẻ?', 'Batch?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'pH', 'pH', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Lắng (h)', 'Settle (h)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="batch-row">' +
          D.path('M12,' + (y + 58) + ' H388', '#cbd5e1', 1.5) +
          t(62, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          t(166, y + 20, r[1], r[2], { size: 22, weight: 700, fill: INK }) +
          '<text x="304" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[3] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 mẻ nước mía A, B, C, D với pH và số giờ để cặn lắng xong.', 'Table of 4 juice batches A, B, C, D with pH and settling hours.') };
    }
    if (kind === 'a1') {
      b = D.rect(42, 46, 92, 92, '#ffffff', LINE, 2, 8) +
        D.limeSpeck(78, 84, 10) + D.limeSpeck(98, 92, 10) +
        D.path('M64,46 L86,66 L108,46', RED, 3) +
        t(294, 66, 'pH chỉ 6', 'pH only 6', { size: 22, weight: 700, fill: INK }) +
        t(294, 144, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Bao vôi bị rách miệng, cho vào nước mía mới chặt nhưng pH chỉ lên tới 6.', 'An open torn bag of lime raises fresh cane juice pH only to 6.') };
    }
    if (kind === 'a2') {
      b = D.limeSpeck(76, 80, 18) +
        t(85, 142, 'Vôi X', 'Lime X', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.limeSpeck(302, 80, 18) +
        t(311, 142, 'Vôi Y', 'Lime Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh vôi của nơi bán X và nơi bán Y.', 'Comparing lime from seller X and seller Y.') };
    }
    /* a3 */
    b = D.limeSpeck(72, 68, 22) + D.limeSpeck(104, 82, 18) +
      t(294, 66, 'Định bốc?', 'Pick up?', { size: 22, weight: 700, fill: INK }) +
      t(294, 144, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Cục vôi trắng cạnh lò, em họ định bốc lên chơi.', 'White lime lump beside the kiln that a younger cousin wants to pick up.') };
  }

  function figSummary() {
    var b = D.pan(74, 86, 46, 38, false) + D.limeSpeck(68, 52, 8) +
      t(74, 152, 'Thêm vôi', 'Add lime', { size: 22, weight: 700, fill: INK }) +
      arr(128, 92, 154, 92, SURF) +
      D.scumClump(200, 92, 8) +
      t(200, 152, 'Vón cặn', 'Clumps', { size: 22, weight: 700, fill: BLUE }) +
      arr(246, 92, 272, 92, GREEN) +
      D.pan(326, 86, 46, 38, true) +
      t(326, 152, 'Trong', 'Clear', { size: 22, weight: 700, fill: GREEN });
    return {
      svg: card(b, 188),
      alt: q('Tóm tắt: cho chút vôi vào chảo nước mía đục, cặn vón lại, vớt bỏ thì nước trong.',
        'Summary: adding a little lime clumps sediment so skimming leaves clear juice.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'lime' ? D.limeSpeck(38, 22, 18)
      : kind === 'scum' ? D.scumClump(48, 34, 9)
      : D.sugarCrystal(48, 34, 13);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'c8lh-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử lò cho đúng lượng vôi như mọi bữa, nhưng bó mía đã chặt 6 ngày mới ép. Nước vẫn chua, mẻ đường bị nhão. Vì sao?',
      'Suppose the kiln adds the usual lime, yet the cane sat 6 days after cutting. Juice stays sour and sugar stays mushy. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Mía để lâu bị khô nên nước ép đặc lại, vôi không tan vô được.',
          'Older cane dries out so thick juice blocks lime from dissolving.'),
        correct: false,
        feedback: q('Nếu thợ khuấy kĩ như mọi bữa thì vôi có tan vô nước mía không?', 'If the workers stir as well as usual, does the lime still dissolve?')
      },
      {
        text: q('Mía để lâu ngọt hơn nên vị ngọt lấn mất tác dụng của vôi.',
          'Older cane tastes sweeter, overpowering the action of lime.'),
        correct: false,
        feedback: q('Vị ngọt có làm thay đổi phản ứng giữa base và acid trong nước mía không?',
          'Does sweetness stop a base from reacting with acid in the juice?')
      },
      {
        text: q('Mía để lâu sinh thêm acid nên lượng vôi cũ không đủ trung hoà hết.',
          'Stored cane makes more acid, so the usual lime cannot neutralise it all.'),
        correct: true,
        feedback: q('Nước mía chua hơn nên cùng lượng vôi cũ phản ứng chưa hết acid.',
          'More acid formed during storage, leaving the usual lime short.')
      },
      {
        text: q('Mía héo làm nước ép nguội hơn nên vôi chưa kịp nóng để tan.',
          'Wilted cane keeps juice cooler so lime has not warmed enough to dissolve.'),
        correct: false,
        feedback: q('Chảo vẫn được đun nóng như mọi bữa; vậy mẻ này khác mẻ trước ở chỗ nào?', 'The pan is heated as usual, so what is different about this batch?')
      }
    ],
    explain: q('Mía chặt để lâu sinh thêm acid làm nước chua hơn. Lượng vôi như cũ không đủ trung hoà nên nước vẫn chua và đường khó kết hạt.',
      'Cane stored too long builds extra acid. The usual lime is insufficient, keeping juice sour and sugar hard to crystallise.')
  };

  var Q_C2 = {
    id: 'c8lh-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhóm kĩ thuật muốn biết nước trong lên nhờ vôi hay chỉ nhờ đun. Cách làm nào chắc chắn nhất?',
      'Suppose technicians want to know if clearer juice comes from lime or just heating. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('10 nồi cùng mẻ mía, đun y hệt: 5 nồi cho vôi, 5 không vôi, đo độ đục.',
          '10 matched pots: 5 with lime, 5 without, measure cloudiness.'),
        correct: true,
        feedback: q('Giữ cùng mẻ mía và cùng cách đun, chỉ đổi có vôi hay không giúp so rất công bằng.',
          'Matching the batch and heating while toggling only lime isolates the effect cleanly.')
      },
      {
        text: q('Cho vôi vô cả 10 nồi giống nhau rồi đo độ đục của từng nồi.',
          'Add lime to all 10 matching pots and measure cloudiness in each.'),
        correct: false,
        feedback: q('Không có nồi nào không cho vôi để đối chiếu thì sao biết vôi có tác dụng?',
          'Without no-lime pots to compare, how do you separate lime from heating?')
      },
      {
        text: q('5 nồi cho vôi đem đun sôi, 5 nồi không vôi để nguội, rồi so độ đục với nhau.', 'Boil 5 pots with lime and leave 5 no-lime pots cold, then compare.'),
        correct: false,
        feedback: q('Vừa đổi có vôi vừa đổi có đun thì sao biết kết quả do thứ nào gây ra?',
          'Changing both lime and heating mixes two variables—is that a fair test?')
      },
      {
        text: q('Đi hỏi vài ông thợ nấu đường lớn tuổi xem họ thấy cách nào trong hơn.',
          'Ask a few older sugar workers which method they think looks clearer.'),
        correct: false,
        feedback: q('Lời kể cảm tính có thay được phép đo độ đục trên hai nhóm nồi giống nhau không?',
          'Can opinions replace measuring cloudiness on matched pots?')
      }
    ],
    explain: q('Phép thử chắc chắn chỉ thay đổi một yếu tố là vôi, giữ nguyên mẻ mía, cách đun và thời gian lắng rồi lặp nhiều nồi.',
      'A fair test changes only lime while keeping juice batch, heating, and settling time identical across repeats.')
  };

  var Q_P1 = {
    id: 'c8lh-p1', type: 'mcq', kind: 'connect',
    prompt: q('Dùng base phản ứng với acid để giảm độ chua. Chuyện nào cùng cách đó?',
      'Using a base to react with acid reduces sourness. Which example uses the same idea?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Người ta khuấy phèn vô lu nước sông đục để bùn lắng xuống đáy.',
          'People stir alum into muddy river water so silt settles to the bottom.'),
        correct: false,
        feedback: q('Khuấy phèn giúp lắng bùn đất chứ có phải dùng base trung hoà acid đâu?',
          'Alum settles muddy particles—is that a base neutralising acid?')
      },
      {
        text: q('Nhà máy cho nước vôi vô bể nước thải chua tới khi pH gần 7.',
          'A factory adds limewater to acidic wastewater until pH nears 7.'),
        correct: true,
        feedback: q('Nước vôi là base giúp trung hoà acid trong nước thải để pH về gần trung tính.',
          'Limewater is a base that neutralises acid so pH moves near neutral.')
      },
      {
        text: q('Bà ngoại pha thêm nước lạnh cho tô canh chua bớt vị gắt.',
          'Grandma adds cool water to make a bowl of sour soup taste milder.'),
        correct: false,
        feedback: q('Thêm nước vô tô canh thì acid có phản ứng với chất nào không?', 'When water is added to the soup, does the acid react with anything?')
      },
      {
        text: q('Thợ lọc nước mía qua tấm vải sạch để giữ vụn bã mía lại.',
          'Workers strain cane juice through clean cloth to catch stalk bits.'),
        correct: false,
        feedback: q('Lọc qua vải chỉ giữ mảnh rắn, có làm giảm tính acid trong nước không?',
          'Straining catches solid bits—does it change acidity chemically?')
      }
    ],
    explain: q('Cả lò đường lẫn bể xử lí nước thải đều dùng base tác dụng với acid để đưa pH lên gần mức trung tính.',
      'Both sugar kilns and wastewater plants use a base to neutralise acid toward neutral pH.')
  };

  var Q_P2 = {
    id: 'c8lh-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Lộc nói: “Vôi phản ứng với đường, biến đường thành muối nên nấu xong mất bớt đường.” Lộc nhầm chỗ nào?',
      'Loc says: "Lime reacts with sugar and turns it into salt, losing sugar when boiled." Where is Loc wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Vôi chỉ kéo đất bụi lắng xuống, không phản ứng với chất nào trong nước mía.', 'Lime only drags dirt down and does not react with anything in the cane juice.'),
        correct: false,
        feedback: q('Nếu vôi không phản ứng với chất nào thì sao nước mía lại bớt chua?', 'If lime reacts with nothing, why does the juice become less sour?')
      },
      {
        text: q('Vôi có phản ứng với đường, nhưng tạo thêm acid chứ không tạo muối.', 'Lime does react with sugar, but it makes more acid and not salt.'),
        correct: false,
        feedback: q('Nếu sinh thêm acid thì pH của chảo sẽ tăng hay giảm?', 'If more acid formed, would the pH in the pan go up or down?')
      },
      {
        text: q('Đường thành muối thật, nhưng nấu lâu thì muối đổi lại thành đường.', 'Sugar does turn into salt, but long boiling turns it back to sugar.'),
        correct: false,
        feedback: q('Con coi lại phương trình: muối sinh ra từ vôi và chất nào?', 'Look at the equation again: lime and which substance make the salt?')
      },
      {
        text: q('Vôi phản ứng với acid và phosphate; hết chua giúp giữ được đường mía.',
          'Lime reacts with acid and phosphate; lower acidity preserves cane sugar.'),
        correct: true,
        feedback: q('Vôi tác dụng chủ yếu với acid và phosphate nên bảo vệ đường mía tốt hơn.',
          'Lime targets acid and phosphate, helping preserve cane sugar.')
      }
    ],
    explain: q('Vôi chủ yếu phản ứng với acid và phosphate. Nhờ nước bớt chua khi đun, đường mía ít bị đổi thành loại đường khác khó kết hạt.',
      'Lime reacts mainly with acid and phosphate. Less acidity keeps more cane sugar from changing into non-crystallising sugar.')
  };

  var Q_P3 = {
    id: 'c8lh-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử thợ lỡ tay cho vôi gấp 3 lần mức cần vô chảo nước mía. Chuyện gì dễ xảy ra?',
      'Suppose a worker accidentally adds 3 times the needed lime into the pan. What likely happens?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Acid hết mà base còn dư, pH lên quá cao, nước sẫm màu và đường kém.',
          'Excess base remains, pH climbs too high, juice darkens, and sugar worsens.'),
        correct: true,
        feedback: q('Cho quá nhiều vôi làm pH vượt xa 7–8 khiến mẻ nước sẫm màu và đường kém.',
          'Too much lime pushes pH far past 7–8, darkening the juice and hurting quality.')
      },
      {
        text: q('Nước mía trong hơn gấp 3 lần nên đường kết hạt cũng nhanh hơn.', 'The juice gets 3 times clearer, so sugar crystals form faster too.'),
        correct: false,
        feedback: q('Khi acid đã hết thì phần vôi thêm vô còn phản ứng với gì nữa?', 'Once the acid is used up, what is left for the extra lime to react with?')
      },
      {
        text: q('pH tụt xuống thấp hơn lúc mới ép vì vôi dư sinh thêm nhiều acid mới.',
          'pH drops lower than fresh juice because excess lime produces new acid.'),
        correct: false,
        feedback: q('Vôi là base; thêm dư base thì pH sẽ tăng lên hay tụt xuống?',
          'Lime is a base—does excess base raise pH or lower it?')
      },
      {
        text: q('Lượng vôi dư tự lắng yên xuống đáy và không làm đổi màu nước.',
          'Extra lime just settles quietly at the bottom with no change in color.'),
        correct: false,
        feedback: q('Nếu một phần vôi dư vẫn tan trong nước thì pH sẽ ra sao?', 'If some of the extra lime stays dissolved, what happens to the pH?')
      }
    ],
    explain: q('Khi acid đã hết mà base còn dư nhiều, pH vượt cao làm nước mía sẫm màu hơn và hỏng mẻ đường.',
      'Once acid is used up, extra base drives pH too high, darkening the juice and lowering sugar quality.')
  };

  var Q_P4 = {
    id: 'c8lh-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử bồn nước mía có 196 g H₃PO₄. Theo phương trình 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O, cần bao nhiêu gam Ca(OH)₂? Cho H₃PO₄ = 98, Ca(OH)₂ = 74.',
      'Suppose a juice tank holds 196 g of H₃PO₄. From 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O, how many grams of Ca(OH)₂ are needed? Given H₃PO₄ = 98, Ca(OH)₂ = 74.'),
    figure: figQ('p4'),
    answer: 222, tolerance: 0,
    unit: q('g', 'g'),
    commonErrors: [
      {
        value: 148,
        feedback: q('Con đang coi số mol hai chất bằng nhau rồi! Nhìn lại hệ số trước Ca(OH)₂ và H₃PO₄ là mấy với mấy?',
          'You treated both mole amounts as equal! What are the coefficients before Ca(OH)₂ and H₃PO₄?')
      },
      {
        value: 3,
        feedback: q('3 mới là số mol Ca(OH)₂ cần dùng. Đề hỏi bao nhiêu gam thì phải nhân tiếp với khối lượng mol bao nhiêu?',
          '3 is only the number of moles of Ca(OH)₂. Which molar mass do you multiply by to get grams?')
      },
      {
        value: 196,
        feedback: q('Phản ứng theo tỉ lệ số mol chứ không phải khối lượng bằng nhau. Con đổi 196 g H₃PO₄ ra số mol trước nhé?',
          'Reactions follow mole ratios, not equal grams. Convert 196 g of H₃PO₄ to moles first—what do you get?')
      }
    ],
    wrongFeedback: q('Con đổi H₃PO₄ ra số mol, rồi nhìn hệ số trong phương trình để tìm số mol Ca(OH)₂ nhé?', 'Turn H₃PO₄ into moles, then use the equation’s coefficients to find moles of Ca(OH)₂. Ready?'),
    hint: q('Số mol H₃PO₄ chia theo khối lượng mol là bao nhiêu?',
      'What do you get when dividing the mass of H₃PO₄ by its molar mass?'),
    explain: q('n(H₃PO₄) = 196 : 98 = 2 mol; n(Ca(OH)₂) = 2 × 3 : 2 = 3 mol; m(Ca(OH)₂) = 3 × 74 = 222 g.',
      'n(H₃PO₄) = 196 ÷ 98 = 2 mol; n(Ca(OH)₂) = 2 × 3 ÷ 2 = 3 mol; m(Ca(OH)₂) = 3 × 74 = 222 g.')
  };

  var Q_P5 = {
    id: 'c8lh-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng nấu đường từ lúc ép mía tới khi cô đặc nước trong theo đúng trình tự.',
      'Order the 5 sugar-making steps from pressing cane to boiling down the clear juice.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Ép cây mía để lấy nước mía', 'Press cane stalks to collect juice') },
      { id: 'o2', text: q('Đun nóng rồi cho chút vôi vào chảo', 'Heat juice and add a little lime') },
      { id: 'o3', text: q('Cặn vón lại thành từng cụm lớn', 'Sediment clumps together into flakes') },
      { id: 'o4', text: q('Vớt bọt và gạn bỏ hết phần cặn', 'Skim off foam and drain away sediment') },
      { id: 'o5', text: q('Cô phần nước trong cho đặc lại', 'Boil down the clear juice until thick') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Ép mía → đun nóng, cho vôi → cặn vón cụm → vớt bọt, gạn cặn → cô nước trong cho đặc.',
      'Press cane → heat with lime → sediment clumps → skim and drain → boil down clear juice.')
  };

  var Q_P6 = {
    id: 'c8lh-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 mẻ nước mía sau khi cho vôi (pH 5,8 tới 9,4, lắng sau 2 tới 11 giờ). Lò cần pH từ 7 tới 8 và lắng nhiều nhất 4 giờ. Chọn mẻ nào?',
      'Suppose a table lists 4 batches after liming (pH 5.8 to 9.4, settling 2 to 11 hr). The kiln needs pH 7 to 8 and settling at most 4 hr. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Mẻ A vì pH 7,6 nằm đẹp giữa khoảng 7 tới 8.',
          'Batch A because pH 7.6 sits cleanly between 7 and 8.'),
        correct: false,
        feedback: q('Con xem cột thời gian: mẻ A lắng mấy giờ, lò chờ được mấy giờ?', 'Check the time column: how long does A settle, and how long can the mill wait?')
      },
      {
        text: q('Mẻ B vì chỉ 2 giờ đã lắng xong, nhanh nhất bảng.', 'Batch B because it settles in only 2 hr, the fastest.'),
        correct: false,
        feedback: q('Con xem cột pH: số của mẻ B có nằm trong khoảng lò cần không?', 'Check the pH column: is B inside the range the mill needs?')
      },
      {
        text: q('Mẻ C vì pH 7,3 và cặn lắng xong chỉ sau 3 giờ.',
          'Batch C because pH is 7.3 and sediment settles in 3 hr.'),
        correct: true,
        feedback: q('Mẻ C đạt cả hai điều kiện: pH trong khoảng 7 tới 8 và lắng chưa tới 4 giờ.', 'Batch C meets both needs: pH between 7 and 8 and settling in under 4 hours.')
      },
      {
        text: q('Mẻ D vì pH 5,8 thấp nhất nên nước ít bị sẫm màu.', 'Batch D because its pH of 5.8 is lowest, so less darkening.'),
        correct: false,
        feedback: q('Với pH đó thì nước còn chua không, và cặn lắng mất mấy giờ?', 'At that pH is the juice still sour, and how long does it settle?')
      }
    ],
    explain: q('Chỉ mẻ C đạt cả hai: pH 7,3 nằm giữa 7 và 8, lắng 3 giờ, không quá 4 giờ.', 'Only batch C meets both: pH 7.3 is between 7 and 8, and it settles in 3 hours, not more than 4.')
  };

  var Q_A1 = {
    id: 'c8lh-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử tuần này mẻ nào cho đủ vôi như cũ mà pH chỉ lên 6, dù mía mới chặt; bao vôi bị rách miệng từ tháng trước. Nghi gì và kiểm thế nào?',
      'Suppose this week normal lime lifts fresh cane juice only to pH 6, and the lime bag tore last month. What do you suspect and test?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi chảo chưa đủ nóng; đun lâu thêm rồi đo pH lại một lần.', 'Suspect the pan is not hot enough; heat longer and measure pH once.'),
        correct: false,
        feedback: q('Nếu chảo vẫn nóng như mọi bữa thì nhiệt có phải chỗ khác biệt không?', 'If the pan is as hot as ever, is heat really what changed?')
      },
      {
        text: q('Nghi vôi gặp CO₂ thành CaCO₃; chia đôi 1 mẻ mía, thử bao cũ và mới, lặp 3 lần.',
          'Suspect CO₂ formed CaCO₃; split 1 juice batch, test old vs new bag, 3 times.'),
        correct: true,
        feedback: q('So bao cũ và bao mới trên cùng mẻ mía lặp nhiều lượt kiểm đúng độ mạnh của vôi.',
          'Comparing old and new bags on split juice across repeats isolates lime strength.')
      },
      {
        text: q('Nghi mía mới quá ngọt; thêm nước lọc pha loãng chảo mía rồi mới đo.',
          'Suspect fresh cane is too sweet; dilute the pan with water and measure.'),
        correct: false,
        feedback: q('Đề nói mía mới chặt như mọi bữa; vậy pha loãng kiểm được điều gì?', 'The cane is fresh as usual, so what would diluting actually test?')
      },
      {
        text: q('Nghi thước đo pH sai; bỏ số đo, nhìn màu nước mía mà đoán.', 'Suspect the pH strip failed; ignore it and guess from the color.'),
        correct: false,
        feedback: q('Nhìn màu nước mía có biết được pH là mấy không?', 'Can you tell the pH just from the color of the juice?')
      }
    ],
    explain: q('Vôi để hở lâu ngày phản ứng với CO₂ trong không khí tạo CaCO₃ không tan nên còn ít Ca(OH)₂. So đối chứng với bao mới giúp xác nhận.',
      'Lime left open absorbs CO₂ to form CaCO₃, leaving less Ca(OH)₂. Testing against a sealed bag verifies the cause.')
  };

  var Q_A2 = {
    id: 'c8lh-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử lò muốn biết vôi của nơi bán X hay nơi bán Y làm nước mía trong hơn. Cách so nào công bằng nhất?',
      'Suppose the kiln wants to compare lime from seller X versus seller Y for clearer juice. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Lấy vôi X cho vào mẻ mía sáng, vôi Y cho vào mẻ mía chiều rồi nhìn.',
          'Use lime X on a morning batch and lime Y on an afternoon batch, then look.'),
        correct: false,
        feedback: q('Mẻ sáng và mẻ chiều có chắc là chua như nhau không?', 'Are the morning and afternoon batches sure to be equally sour?')
      },
      {
        text: q('Cho 2 muỗng vôi X vào nồi nhỏ và 1 muỗng vôi Y vào nồi lớn để lắng.',
          'Put 2 tsp lime X in a small pot and 1 tsp lime Y in a big pot.'),
        correct: false,
        feedback: q('Vừa khác lượng vôi vừa khác cỡ nồi thì sao biết bên nào làm trong hơn?',
          'Different lime doses and pot sizes confound the comparison.')
      },
      {
        text: q('Xem bao vôi bên nào trắng và mịn hơn thì chọn nơi bán đó luôn.', 'Pick the seller whose lime looks whiter and feels finer.'),
        correct: false,
        feedback: q('Vôi trắng hơn có chắc làm nước mía trong hơn không?', 'Does whiter lime surely make the juice clearer?')
      },
      {
        text: q('Cùng mẻ mía, mỗi loại 5 nồi bằng nhau, cùng vôi, nhiệt, giờ lắng rồi đo.',
          'One batch, 5 equal pots per lime, same dose, heat, and settling time, measured.'),
        correct: true,
        feedback: q('Giữ nguyên mọi điều kiện và lặp 5 nồi mỗi loại giúp kết luận đáng tin cậy.',
          'Matching all conditions across 5 pots each gives a trustworthy result.')
      }
    ],
    explain: q('Chỉ đổi loại vôi X và Y, giữ nguyên mẻ mía, khối lượng vôi, nhiệt độ và thời gian lắng rồi lặp nhiều nồi.',
      'Only swap seller X and Y while keeping batch, dose, heat, and settling time constant across repeats.')
  };

  var Q_A3 = {
    id: 'c8lh-a3', type: 'open', kind: 'explain',
    prompt: q('Em họ thấy cục vôi trắng cạnh lò đường, tính bốc lên chơi. Con nói gì và làm gì?',
      'A younger cousin spots a white lime lump beside the sugar kiln and wants to pick it up. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em dừng tay ngay và lùi ra xa chỗ vôi lẫn chảo nóng.',
        'Tell the cousin to stop right away and step back from lime and hot pans.'),
      q('Giải thích vôi dính vào mắt hoặc da sẽ gây bỏng rát nguy hiểm.',
        'Explain lime burns eyes and skin if touched.'),
      q('Kêu chú thợ cất vôi gọn lại, rủ em đứng ngoài vạch an toàn coi.',
        'Ask the worker to put lime away and watch from behind the safe line.')
    ],
    model: q('Khoan, đừng bốc cục vôi đó em ơi! Vôi dính da hay mắt là bỏng rát dữ lắm. Hai đứa mình lùi ra xa đứng coi, để mình kêu chú thợ cất bao vôi gọn lại nha.', 'Wait, don’t pick up that lime! On skin or in eyes it burns badly. Let’s both step back and watch from far away while I ask the worker to put the lime bag away.'),
    explain: q('Tránh xa chảo nóng và vôi, luôn nhờ người lớn xử lí để giữ an toàn.', 'Stay away from hot pans and lime, and always let an adult handle them.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-cane-lime',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: sao thợ nấu đường lại thả chút vôi vô chảo nước mía?',
      'Extension: why sugar makers drop a little lime into boiling cane juice.'),
    terms: [
      q('acid', 'acid'),
      q('base', 'base'),
      q('pH', 'pH'),
      q('muối', 'salt'),
      q('chất không tan', 'insoluble solid'),
      q('phương trình hoá học', 'chemical equation'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('phản ứng trung hoà', 'neutralisation'),
      q('chỉ thị', 'indicator')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Phía Sau Cỗ Máy', verified: '2027-01-01',
        title: q('Từ cây mía tới hạt đường: vôi làm gì trong nước mía?', 'From cane to sugar: what does lime do in the juice? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=8yBDxYyhWtk'
      },
      {
        kind: 'video', lang: 'en', source: 'ABC Science', verified: '2027-01-01',
        title: q('Nhà máy đường ở Úc làm trong nước mía (tiếng Anh)', 'What really happens to sugarcane before it becomes candy?'),
        url: 'https://www.youtube.com/watch?v=vadArmtWAS0'
      }
    ],
    steps: {
      hook: {
        scenario: q('Mùa mía ở Quảng Nam, nước mía mới ép đục ngầu. Thợ đợi chảo nóng rồi thả chút vôi, khuấy đều; lát sau bọt cặn vớt bỏ thì nước trong màu vàng.',
          'In cane season in Quang Nam, fresh juice looks cloudy. Workers add a little lime to the hot pan; after skimming foam and sediment, the juice turns clear gold.'),
        prompt: q('Theo con, chút vôi giúp làm gì trong chảo nước mía?',
          'What do you think that little bit of lime does in the boiling pan?'),
        figure: figHook(),
        options: [
          { text: q('Tẩy trắng màu vàng của đường giống như thuốc tẩy dùng giặt quần áo.', 'Bleaches the yellow juice white like laundry bleach on clothes.') },
          { text: q('Tăng vị ngọt gấp đôi để nấu được nhiều đường hơn từ cùng bó mía.', 'Doubles the sweetness so more sugar forms from the same cane.') },
          { text: q('Giảm bớt độ chua và kéo cặn vón lại để vớt bỏ.', 'Lowers sourness and clumps sediment so workers can skim it off.') }
        ],
        answer: 2,
        reveal: q('Nước mía mới ép hơi chua. Vôi là base nên phản ứng với acid làm bớt chua, đồng thời tạo chất không tan vón cặn kéo đất bụi ra ngoài.',
          'Fresh juice is slightly sour. Lime is a base that neutralises acid and forms an insoluble solid that clumps dust and dirt for skimming.')
      },
      explore: {
        intro: q('Vào phòng thử bên dưới với các ca giả sử để đoán pH cuối của chảo mẫu và phân loại các thành phần trong chảo.',
          'Use the lab below with made-up cases to predict final pH of a sample pan and sort what happens inside it.'),
        widget: 'c8-cane-lime/lab',
        tasks: [
          {
            id: 'c8lh-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “pH thấp hơn hay cao hơn?”.',
              'Get 4 cases right on the first try in "Lower or higher pH?".')
          },
          {
            id: 'c8lh-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Trong chảo, nó sẽ ra sao?”.',
              'Get 4 cases right on the first try in "What happens in the pan?".')
          },
          {
            id: 'c8lh-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao vôi giúp nước mía bớt chua và trong hơn?',
              'Tell an adult in one sentence: why does lime make cane juice less sour and clearer?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Base vôi gặp acid trong nước mía', 'Lime base meets acid in juice'),
            items: [
              {
                svg: figChain('ph'),
                alt: q('Vôi nâng pH nước mía từ hơi chua lên vùng gần trung tính.', 'Lime raises juice pH from slightly sour toward neutral.'),
                text: q('Nước mía hơi chua; đun chua lâu thì một phần đường đổi thành loại khó kết hạt.',
                  'Fresh juice is sour; boiling sour juice turns some sugar hard to crystallise.')
              },
              {
                svg: figChain('ph'),
                alt: q('Base Ca(OH)₂ phản ứng với acid tạo muối và nước.', 'Base Ca(OH)₂ reacts with acid to form salt and water.'),
                text: q('Vôi là Ca(OH)₂, phản ứng với acid tạo muối và nước nên pH tăng lên.',
                  'Lime is Ca(OH)₂; reacting with acid makes salt and water, raising pH.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Chất không tan kéo cặn ra khỏi nước', 'Insoluble solid pulls sediment out'),
            items: [
              {
                svg: figChain('scum'),
                alt: q('Vôi tạo calcium phosphate không tan vón cụm.', 'Lime forms insoluble calcium phosphate clumps.'),
                text: q('Theo phương trình 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O, sinh chất không tan.',
                  'From 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O, an insoluble solid forms.')
              },
              {
                svg: figChain('scum'),
                alt: q('Thợ vớt bọt và gạn cặn để nước trong lại.', 'Workers skim foam and drain sediment to leave clear juice.'),
                text: q('Chất không tan kéo theo đất bụi và vụn bã nổi lên bọt hoặc lắng xuống đáy.',
                  'That solid traps dust and cane bits, floating in foam or settling below.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Nhà máy nâng pH nước mía từ 5,2 lên 7,5–7,8. Có lò Quảng Nam dùng 1 muỗng cà phê vôi cho 300 lít mật.',
              'Mills raise juice pH from 5.2 to 7.5–7.8. One Quang Nam kiln uses 1 tsp lime per 300 L syrup.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: cho vôi để đường ngọt hơn. Sự thật: vôi làm nước bớt chua và kéo cặn ra, không thêm vị ngọt.',
              'Myth: lime makes sugar sweeter. Fact: lime cuts acidity and removes sediment, adding no sweetness.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: vôi là thuốc tẩy làm đường trắng. Sự thật: nước trong hơn nhờ cặn bị vớt, gạn bỏ.',
              'Myth: lime bleaches sugar white. Fact: juice clears because clumped sediment is skimmed off.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Tránh xa chảo sôi và vôi. Vôi dính mắt, da: xả nước sạch ít nhất 15 phút. Bỏng nóng: nước mát 20 phút. Kêu người lớn, gọi 115 hoặc 113.',
              'Stay away from boiling pans and lime. Lime on skin or eyes: rinse 15 min. Heat burn: cool water 20 min. Get an adult; call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về trung hoà, tính khối lượng Ca(OH)₂, sắp xếp chặng nấu và đọc bảng 4 mẻ.',
          'Practise 6 tasks on neutralisation, calculating Ca(OH)₂ mass, ordering steps, and reading a 4-batch table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử tại lò đường và thử nghiệm bột gạo lắng an toàn trên bàn ở nhà.',
          'Apply your ideas to three made-up kiln cases, then try a safe rice-flour settling test at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (KHÔNG dùng vôi, KHÔNG dùng lửa, KHÔNG nếm): chuẩn bị hai li nước giống nhau, mỗi li 150 mL, bỏ vô mỗi li 1 muỗng cà phê bột gạo rồi khuấy đều. Li A để yên, li B cứ 5 phút lại khuấy một lần. Sau 30 phút soi hai li trước một tờ giấy có chữ; kẻ bảng ghi đọc được chữ không và đáy li có cặn không. Viết 2 câu: li nào trong hơn, và vì sao lò đường phải để nước mía đứng yên cho lắng.',
          'Home test (NO lime, NO heat, DO NOT taste): fill two matching glasses with 150 mL water each, add 1 teaspoon rice flour to each, and stir well. Leave Glass A still; stir Glass B every 5 min. After 30 min, hold both before a printed page and record in a table whether text is readable and sediment sits at the bottom. Write 2 sentences on which is clearer and why sugar kilns let juice stand still.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('lime'),
            alt: q('Chấm vuông trắng vôi Ca(OH)₂.', 'White square lime speck.'),
            text: q('Vôi là base làm nước mía bớt chua nhờ trung hoà acid.',
              'Lime is a base that lowers juice acidity.')
          },
          {
            svg: kpSvg('scum'),
            alt: q('Cụm cặn nâu đậm.', 'Dark brown sediment clump.'),
            text: q('Vôi tạo chất không tan vón cặn kéo đất bụi ra.',
              'Lime forms an insoluble solid that clumps dirt out.')
          },
          {
            svg: kpSvg('sugar'),
            alt: q('Hạt đường cam nhạt.', 'Pale orange sugar crystal.'),
            text: q('Giữ pH phù hợp giúp dễ cô nước trong thành hạt đường.',
              'Proper pH helps clear juice crystallise into sugar.')
          }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: q('Ôn lại acid, base, phản ứng trung hoà và thang pH.',
              'Review acids, bases, neutralisation, and pH.')
          },
          {
            lesson: 'c8-salts',
            note: q('Xem lại muối và phản ứng tạo chất không tan.',
              'Review salts and insoluble solids.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8lh-r1',
            front: q('Vì sao nước mía mới ép lại hơi chua?',
              'Why is freshly pressed cane juice slightly sour?'),
            back: q('Vì trong nước mía có sẵn một ít acid, pH thường khoảng 5,2.',
              'Because it naturally contains a little acid, with pH around 5.2.')
          },
          {
            id: 'c8lh-r2',
            front: q('Vôi Ca(OH)₂ giúp làm gì với độ chua trong chảo?',
              'How does Ca(OH)₂ lime change acidity in the pan?'),
            back: q('Vôi là base, phản ứng với acid tạo muối và nước nên pH tăng lên khoảng 7 tới 8.',
              'Lime is a base that reacts with acid to make salt and water, raising pH to about 7–8.')
          },
          {
            id: 'c8lh-r3',
            front: q('Vì sao nước mía trong hơn sau khi cho chút vôi?',
              'Why does cane juice turn clearer after adding lime?'),
            back: q('Vôi tạo calcium phosphate không tan, kéo đất bụi vón thành cặn để thợ vớt bỏ.',
              'Lime forms insoluble calcium phosphate that clumps dirt so workers can skim it off.')
          },
          {
            id: 'c8lh-r4',
            front: q('Vôi có làm đường ngọt hơn hay tẩy trắng đường không?',
              'Does lime make sugar sweeter or bleach it white?'),
            back: q('Không; vôi chỉ làm bớt chua và kéo cặn ra để vớt, gạn bỏ.',
              'No; it only lowers acidity and clumps sediment for removal.')
          },
          {
            id: 'c8lh-r5',
            front: q('Quy tắc an toàn khi ở gần lò nấu đường và vôi là gì?',
              'What is the safety rule around sugar kilns and lime?'),
            back: q('Tránh xa chảo sôi và vôi. Vôi dính mắt, da: xả nước sạch ít nhất 15 phút. Bỏng nóng: nước mát 20 phút. Kêu người lớn, gọi 115 hoặc 113.',
              'Stay away from boiling pans and lime. Lime on skin or eyes: rinse 15 min. Heat burn: cool water 20 min. Get an adult; call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
