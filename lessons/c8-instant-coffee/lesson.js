/* Lesson c8-instant-coffee (version 1): Cà phê hoà tan: sao tan gần hết còn cà phê phin thì để lại bã?
 * Khoa học tự nhiên 8 — Mở rộng (Dung dịch, biến đổi vật lí và hoá học).
 *
 * Nguồn đã đọc (2026-12-31):
 * - NIFTEM, Processing of Coffee Powder (niftem-t.ac.in/pmfme/cpowdercurmet.pdf) [trích]:
 *   quy trình trích ly, lọc bỏ bã, cô đặc, sấy khô; độ ẩm bột cà phê hoà tan đóng gói < 5%.
 * - IARC Monographs, Drinking Coffee, Mate, and Very Hot Beverages (ncbi.nlm.nih.gov/books/NBK507020/) [trích]:
 *   pha cà phê rang xay thông thường hoà tan khoảng 21 g chất tan từ 100 g bột khô.
 * - An toàn bỏng nước sôi: NHS, Burns and scalds (nhs.uk/conditions/burns-and-scalds/) [trích] — xả nước mát 20 phút;
 *   QĐ 1166/QĐ-TTg về số điện thoại khẩn cấp 115, 113.
 * - Số liệu trong các bài toán và bảng so sánh trong bài là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mg|mL|%|°C|cm|giây|phút|ngày|câu|hũ|li|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mg|mL|%|°C|cm|s|sec|seconds?|min|minutes?|days?|cases?|jars?|cups?|tsp|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['c8-instant-coffee/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', RED = '#dc2626', AMBER = '#b45309',
    COFFEE_MID = '#9a5b25', GROUNDS = '#29170b';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.phin(101, 78, 48, 36, { grounds: true, drip: true }) +
      D.cup(101, 152, 54, 54, { liq: 'darkCoffee', grounds: true }) +
      t(101, 182, 'Cà phê phin', 'Phin coffee', { size: 22, weight: 700, fill: INK }) +
      D.path('M200,18 V206', '#cbd5e1', 2) +
      D.cup(299, 152, 54, 54, { liq: 'coffee', granules: true, steam: true }) +
      D.jar(299, 76, 42, 46) +
      t(299, 182, 'Hoà tan ?', 'Instant ?', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 222),
      alt: q('Hai li cà phê: một li pha phin còn bã đen, một li pha từ hũ cà phê hoà tan gần như không cặn.',
        'Two cups of coffee: one phin cup with dark grounds, one from an instant jar with almost no sediment.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'twoParts') {
      b = D.rect(18, 16, 168, 92, '#f8fafc', LINE, 2, 10) +
        D.rect(214, 16, 168, 92, '#f8fafc', LINE, 2, 10) +
        D.granule(84, 62, 10) + D.granule(118, 68, 9) +
        t(102, 134, 'Phần tan', 'Soluble', { size: 22, weight: 700, fill: COFFEE_MID }) +
        D.dot(280, 62, 8, GROUNDS) + D.dot(304, 70, 7, GROUNDS) + D.dot(322, 58, 6.5, GROUNDS) +
        t(298, 134, 'Phần bã', 'Grounds', { size: 22, weight: 700, fill: INK });
      return card(b, 178);
    }
    if (kind === 'phin') {
      b = D.phin(108, 86, 56, 42, { grounds: true, drip: true }) +
        D.cup(108, 158, 56, 50, { liq: 'darkCoffee' }) +
        arr(160, 112, 216, 112, SLATE) +
        D.cup(296, 158, 62, 66, { liq: 'darkCoffee' }) +
        t(296, 30, 'Dung dịch', 'Solution', { size: 22, weight: 700, fill: COFFEE_MID });
      return card(b, 176);
    }
    if (kind === 'dry') {
      b = D.cup(78, 142, 58, 72, { liq: 'darkCoffee', steam: true }) +
        arr(124, 96, 166, 96, SLATE) +
        D.steam(202, 84, 34) + D.steam(224, 84, 34) +
        t(212, 130, 'Bay nước', 'Water goes', { size: 22, weight: 700, fill: SURF }) +
        arr(258, 96, 294, 96, SLATE) +
        D.jar(338, 144, 58, 80);
      return card(b, 174);
    }
    b = D.jar(72, 140, 56, 76) +
      arr(116, 98, 160, 98, SLATE) +
      D.cup(218, 140, 64, 78, { liq: 'coffee', steam: true }) +
      arr(266, 98, 304, 98, SLATE) +
      D.dot(344, 96, 26, '#dcfce7', '#15803d') +
      D.checkMark(344, 96);
    return card(b, 164);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 68, 368, 62, '#eff6ff', null, 0, 10) +
      t(200, 92, '100 g → ~21 g tan', '100 g → ~21 g solute', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 140, 368, 62, '#fef3c7', null, 0, 10) +
      t(200, 164, 'Hạt khô: < 5% nước', 'Dry powder: < 5% water', { size: 22, weight: 700, fill: AMBER });
    return {
      svg: card(b, 216),
      alt: q('Hai con số thật: 100 g bột cà phê rang xay có khoảng 21 g chất tan; hạt cà phê hoà tan đóng hũ chứa dưới 5% nước.',
        'Two real numbers: 100 g roasted grounds yield about 21 g solute; packaged instant powder holds under 5% water.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.phin(84, 86, 48, 38, { grounds: true }) +
        t(84, 130, 'Bã phin', 'Grounds', { size: 22, weight: 700, fill: INK }) +
        arr(126, 78, 174, 78, SLATE) +
        D.cup(234, 128, 60, 68, { liq: 'paleCoffee', grounds: true, steam: true }) +
        t(330, 88, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 174), alt: q('Bã phin đã pha đem phơi khô, làm nhỏ rồi pha tiếp, nước rất nhạt và còn bã.', 'Used phin grounds dried, ground smaller, and re-brewed: pale water and grounds remain.') };
    }
    if (kind === 'c2') {
      b = D.cup(102, 124, 62, 72, { liq: 'coffee', granules: true }) +
        t(102, 152, 'Hạt rỗng', 'Airy bits', { size: 22, weight: 700, fill: INK }) +
        t(200, 94, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.cup(298, 124, 62, 72, { liq: 'coffee', tablet: true }) +
        t(298, 152, 'Hạt đặc', 'Dense bits', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 196), alt: q('Hai li thử so sánh hạt rỗng và hạt đặc.', 'Two test cups comparing airy granules and dense granules.') };
    }
    if (kind === 'p1') {
      b = D.rect(12, 20, 110, 74, '#f1f5f9', null, 0, 10) +
        t(67, 50, 'Hoà tan', 'Dissolve', { size: 22, weight: 700, fill: INK }) +
        arr(126, 57, 146, 57, SLATE) +
        D.rect(150, 20, 96, 74, '#f1f5f9', null, 0, 10) +
        t(198, 50, 'Lọc bã', 'Filter', { size: 22, weight: 700, fill: INK }) +
        arr(250, 57, 270, 57, SLATE) +
        D.rect(274, 20, 114, 74, '#f1f5f9', null, 0, 10) +
        t(331, 50, 'Bay hơi', 'Dry off', { size: 22, weight: 700, fill: INK }) +
        t(200, 130, 'Cách nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Sơ đồ ba bước: hoà tan, lọc bã, bay hơi nước.', 'Three-step flow: dissolve, filter grounds, evaporate water.') };
    }
    if (kind === 'p2') {
      b = D.cup(96, 126, 62, 72, { liq: 'darkCoffee', steam: true }) +
        arr(144, 88, 200, 88, SLATE) +
        D.jar(258, 126, 56, 72) +
        t(344, 94, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 154, 'Chất mới hay cũ?', 'New or same?', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 196), alt: q('Từ nước cà phê sang hạt khô trong hũ: có tạo chất mới không?', 'From liquid coffee to dry granules in a jar: is a new substance formed?') };
    }
    if (kind === 'p3') {
      b = t(148, 28, 'Nước nguội', 'Cool water', { size: 22, weight: 700, fill: SURF }) +
        D.cup(148, 158, 66, 70, { liq: 'water', granules: true }) +
        t(286, 112, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Li nước nguội có hạt cà phê hoà tan nằm ở đáy, chưa khuấy.', 'Cup of cool water with instant granules at the bottom, unstirred.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 146, '#f1f5f9', null, 0, 10) +
        t(103, 52, '500 kg dd', '500 kg sol.', { size: 22, weight: 800, fill: INK }) +
        t(103, 112, '24% tan', '24% solute', { size: 22, weight: 700, fill: COFFEE_MID }) +
        arr(194, 90, 224, 90, SLATE) +
        D.rect(230, 18, 152, 146, '#eff6ff', null, 0, 10) +
        t(306, 52, 'Nước bay?', 'Water out?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 112, '? kg nước', '? kg water', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 182), alt: q('500 kg dung dịch cà phê nồng độ 24%, cần bay hơi bao nhiêu kg nước?', '500 kg coffee solution at 24% concentration: how many kg of water evaporate?') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự các bước.', 'Five empty numbered boxes 1 to 5 for ordering the steps.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '8 giây', '8 s', '90 mg cặn', '90 mg sed.'],
        ['B', '45 giây', '45 s', '5 mg cặn', '5 mg sed.'],
        ['C', '12 giây', '12 s', '10 mg cặn', '10 mg sed.'],
        ['D', '30 giây', '30 s', '60 mg cặn', '60 mg sed.']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(46, 34, 'Mẻ', 'Lot', { size: 22, weight: 800, fill: INK }) +
        t(152, 34, 'Tan', 'Time', { size: 22, weight: 800, fill: INK }) +
        t(294, 34, 'Cặn ?', 'Sed. ?', { size: 22, weight: 800, fill: RED });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="batch-row">' +
          D.rect(12, y, 376, 58, i % 2 ? '#f8fafc' : '#ffffff', null, 0, 4) +
          t(46, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          t(152, y + 24, r[1], r[2], { size: 22, weight: 700, fill: INK }) +
          t(294, y + 24, r[3], r[4], { size: 22, weight: 700, fill: INK }) +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 mẻ bột A, B, C, D với thời gian tan và khối lượng cặn.', 'Table of 4 batches A, B, C, D showing dissolve time and sediment mass.') };
    }
    if (kind === 'a1') {
      b = D.cup(96, 122, 58, 68, { liq: 'coffee' }) +
        t(96, 150, 'Ca sáng', 'Morning', { size: 22, weight: 700, fill: INK }) +
        t(200, 90, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.cup(304, 122, 58, 68, { liq: 'darkCoffee', grounds: true }) +
        t(304, 150, 'Sau 13 giờ', 'After 13:00', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 194), alt: q('Li pha từ hũ ca sáng trong, còn li pha từ hũ sau 13 giờ có cặn đen.', 'Morning jar brews clear; jar from 1 PM onward leaves dark sediment.') };
    }
    if (kind === 'a2') {
      b = D.jar(104, 124, 62, 78) +
        t(104, 152, 'Hũ X', 'Jar X', { size: 22, weight: 700, fill: INK }) +
        t(200, 92, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.jar(296, 124, 62, 78) +
        t(296, 152, 'Hũ Y', 'Jar Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 196), alt: q('So sánh hai kiểu hũ X và Y giữ bột khô.', 'Comparing two jar designs X and Y for keeping powder dry.') };
    }
    /* a3 */
    b = D.cup(106, 126, 62, 72, { liq: 'darkCoffee', grounds: true }) +
      t(200, 92, '≠ ?', '≠ ?', { size: 30, weight: 800, fill: RED }) +
      D.jar(294, 126, 58, 74) +
      t(200, 154, 'Giải thích sao?', 'How to explain?', { size: 22, weight: 700, fill: INK });
    return { svg: card(b, 198), alt: q('So sánh bột cà phê rang với hũ cà phê hoà tan.', 'Comparing ground coffee with an instant coffee jar.') };
  }

  function figSummary() {
    var b = D.phin(66, 94, 44, 34, { grounds: true, drip: true }) +
      t(66, 142, 'Lọc bã', 'Filter', { size: 22, weight: 700, fill: INK }) +
      arr(104, 82, 138, 82, SLATE) +
      D.cup(192, 114, 52, 60, { liq: 'darkCoffee', steam: true }) +
      t(192, 142, 'Bay nước', 'Dry out', { size: 22, weight: 700, fill: SURF }) +
      arr(234, 82, 268, 82, SLATE) +
      D.jar(326, 114, 52, 66) +
      t(326, 142, 'Hạt tan', 'Instant', { size: 22, weight: 700, fill: COFFEE_MID });
    return {
      svg: card(b, 186),
      alt: q('Tóm tắt: lọc bỏ bã, làm bay hơi nước, thu hạt cà phê hoà tan.', 'Summary: filter grounds, evaporate water, collect instant granules.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'parts' ? D.granule(34, 34, 12) + D.dot(66, 36, 9, GROUNDS)
      : kind === 'dry' ? D.steam(40, 52, 30) + D.steam(58, 52, 30)
      : D.jar(48, 60, 42, 48);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'c8dd-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử ông nội lấy bã cà phê phin đã pha đem phơi khô, xay thật mịn rồi nhờ người lớn pha lại với nước nóng. Nước vẫn nhạt và bã còn nguyên. Vì sao?',
      'Suppose Grandpa dries brewed phin grounds, grinds them very fine, and has an adult re-brew them with hot water. The water stays pale and grounds remain. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Nước nóng chưa đủ sôi nên chưa làm tan được lớp bột đã xay thật mịn.',
          'The hot water was not boiling enough to dissolve the finely ground powder.'),
        correct: false,
        feedback: q('Lần đầu cũng pha bằng nước nóng như vậy, sao lần đó nước lại đậm?', 'The first brew used water just as hot. Why was that one dark?')
      },
      {
        text: q('Phơi nắng đã biến chất tan trong bã thành một lớp chất cứng mới.',
          'Sun-drying turned the soluble part in the grounds into a new hard layer.'),
        correct: false,
        feedback: q('Nước li đầu có màu nâu đậm. Màu đó từ đâu ra?', 'The first cup was dark brown. Where did that colour come from?')
      },
      {
        text: q('Phần tan đã đi hết theo nước ở lần pha đầu, phần còn lại không tan dù xay mịn.', 'The soluble part mostly left in the first brew; the rest will not dissolve even if fine.'),
        correct: true,
        feedback: q('Lần pha đầu đã kéo phần tan ra; bã còn lại không tan trong nước dù nghiền nhỏ đến đâu.',
          'The first brew extracted the solute; the remaining grounds cannot dissolve no matter how finely ground.')
      },
      {
        text: q('Phin bị nghẹt hết lỗ nên giữ toàn bộ chất tan nằm lại phía trên.',
          'The phin holes clogged completely and kept all the soluble part on top.'),
        correct: false,
        feedback: q('Nếu phin nghẹt thì nước có chảy xuống li được không?', 'If the phin were clogged, could water still drip into the cup?')
      }
    ],
    explain: q('Xay mịn chỉ chia nhỏ hạt chứ không biến phần không tan thành chất tan.',
      'Grinding only makes particles smaller; it cannot turn insoluble solids into solute.')
  };

  var Q_C2 = {
    id: 'c8dd-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn kiểm tra hạt cà phê hoà tan rỗng có tan nhanh hơn hạt đặc không. Cách thử nào công bằng nhất?',
      'Suppose you want to test whether airy instant granules dissolve faster than dense ones. Which test is fairest?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('Dùng 20 li cùng nước và nhiệt độ: 10 li 2 g hạt rỗng, 10 li 2 g hạt đặc cùng cỡ, không khuấy, bấm giờ.',
          'Use 20 cups equal water and temperature: 10 with 2 g airy, 10 with 2 g dense equal size, unstirred, time.'),
        correct: true,
        feedback: q('Chỉ đổi cấu trúc hạt, giữ nguyên nước, khối lượng, cỡ hạt, không khuấy và lặp 10 li mỗi loại.',
          'Only granule structure changes while water, mass, size, and no stirring stay fixed across 10 cups each.')
      },
      {
        text: q('Dùng 2 li khác nhau: li hạt rỗng pha nước nóng có khuấy đều, li hạt đặc pha nước ấm không khuấy rồi bấm giờ.',
          'Use 2 different cups: brew airy granules in hot water with stirring, dense granules in warm water unstirred, and time.'),
        correct: false,
        feedback: q('Hai li khác nhau mấy thứ? Con biết thứ nào làm hạt tan mau không?', 'How many things differ between the cups? Could you tell which one sped it up?')
      },
      {
        text: q('Thả 4 g hạt rỗng vào li nhỏ và 2 g hạt đặc vào li lớn cùng nhiệt độ, đứng nhìn xem li nào đổi màu trước.',
          'Put 4 g airy granules in a small cup and 2 g dense ones in a large cup at equal temperature, and watch colour.'),
        correct: false,
        feedback: q('Bên nhiều bột, bên ít bột thì màu đổi trước có nói lên điều gì không?', 'With more powder on one side, does an earlier colour change tell you much?')
      },
      {
        text: q('Thử mỗi loại 1 li thôi, nghiền nát hạt rỗng trước rồi thả vào cùng lúc với hạt đặc để nguyên cả viên.',
          'Test just 1 cup each, crushing the airy granules first while dropping dense ones whole at the same time.'),
        correct: false,
        feedback: q('Nghiền nát rồi thì hạt rỗng có còn là hạt rỗng không?', 'Once crushed, is the airy granule still an airy granule?')
      }
    ],
    explain: q('Thí nghiệm công bằng chỉ thay đổi đúng yếu tố cần thử và lặp nhiều mẫu.',
      'A fair test changes only the factor under study and repeats across multiple samples.')
  };

  var Q_P1 = {
    id: 'c8dd-p1', type: 'mcq', kind: 'connect',
    prompt: q('Cách làm cà phê hoà tan gồm hoà tan phần tan được, lọc bỏ bã rồi cho bay hơi nước. Cách làm nào trong đời sống giống y vậy?',
      'Making instant coffee dissolves the soluble part, filters out grounds, and evaporates water. Which everyday process works the same way?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Phơi lúa mới gặt ngoài sân nắng gắt rồi quạt sạch hết hạt lép.',
          'Sun-drying freshly harvested rice outdoors and winnowing all empty husks.'),
        correct: false,
        feedback: q('Trong việc này có chất nào tan vô nước không?', 'Does anything dissolve in water here?')
      },
      {
        text: q('Ép mía lấy nước ngọt, lọc bỏ bã rồi nấu bay hơi nước thành đường.',
          'Press sugarcane for juice, filter bagasse, and boil water off into sugar.'),
        correct: true,
        feedback: q('Cả hai đều tách dung dịch chứa chất tan khỏi bã không tan rồi làm bay hơi dung môi nước.',
          'Both separate a solute-rich solution from insoluble residue and then evaporate the water solvent.')
      },
      {
        text: q('Xay gạo khô thành bột thật mịn rồi rây qua rổ lưới cho đều hạt.',
          'Milling dry rice into fine flour and sifting it evenly through a fine mesh.'),
        correct: false,
        feedback: q('Rây bột có cần nước để kéo chất tan ra không?', 'Does sifting need water to draw out a solute?')
      },
      {
        text: q('Nhặt bỏ từng hạt sỏi nhỏ lẫn trong rổ đậu xanh trước khi đem ngâm.',
          'Picking small pebbles out of a basket of mung beans before soaking them.'),
        correct: false,
        feedback: q('Sau khi nhặt sỏi có phải làm bay hơi nước không?', 'After picking out pebbles, is there any water to evaporate?')
      }
    ],
    explain: q('Hoà tan, lọc bã và cô cạn nước là chuỗi tách chất tan quen thuộc trong bài Dung dịch.',
      'Dissolving, filtering residue, and evaporating water is the classic solute-recovery chain from Solutions.')
  };

  var Q_P2 = {
    id: 'c8dd-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Phát nói: “Nhà máy biến nước cà phê lỏng thành hạt khô rời nên đã tạo ra chất mới hoàn toàn.” Phát sai ở chỗ nào?',
      'Phat says: "The factory turned liquid coffee into dry loose granules, so it created a completely new substance." Where is Phat wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Hạt khô không có vị đắng và màu nâu như nước cà phê ban đầu nữa.', 'The dry granules no longer have the bitter taste and brown colour of the coffee.'),
        correct: false,
        feedback: q('Phần giảng nói hạt khô thu được từ đâu?', 'Where did the lesson say the dry granules come from?')
      },
      {
        text: q('Nước cà phê là hạt rắn nghiền nhỏ lơ lửng chứ không phải dung dịch lỏng.',
          'Liquid coffee is finely ground solid floating in water rather than a liquid solution.'),
        correct: false,
        feedback: q('Để yên li cà phê đã lọc, các chất tan có lắng xuống đáy không?', 'If filtered coffee stands still, do the dissolved parts sink?')
      },
      {
        text: q('Bay hơi nước là một biến đổi hoá học nhưng không tạo ra thêm chất nào mới.',
          'Evaporating water is a chemical change that happens without making any new substance.'),
        correct: false,
        feedback: q('Nếu không có chất mới thì gọi là biến đổi gì?', 'If no new substance forms, what kind of change is it?')
      },
      {
        text: q('Bay hơi nước là biến đổi vật lí; chất tan giữ nguyên, thêm nước lại tan như cũ.',
          'Evaporating water is a physical change; solutes stay the same and water restores it.'),
        correct: true,
        feedback: q('Tách nước chỉ đổi trạng thái của hỗn hợp, không sinh chất mới nên là biến đổi vật lí.',
          'Removing water changes only the physical state with no new substance formed, so it is a physical change.')
      }
    ],
    explain: q('Khi làm bay hơi dung môi, chất tan không đổi bản chất nên đây là biến đổi vật lí.',
      'Evaporating the solvent leaves the solute chemically unchanged, making it a physical change.')
  };

  var Q_P3 = {
    id: 'c8dd-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử cô Út đổ gói cà phê hoà tan vào li nước lạnh rồi để yên không khuấy. Điều gì sẽ xảy ra?',
      'Suppose Aunt Ut pours instant coffee into a cup of cold water and leaves it unstirred. What happens?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Hạt tan chậm hơn nhiều nhưng vẫn tan dần; nước quanh hạt đậm màu hơn.',
          'Granules dissolve much slower yet still dissolve; water nearby is darker.'),
        correct: true,
        feedback: q('Hạt vẫn là chất tan nhưng nước lạnh và không khuấy làm tốc độ tan và lan màu chậm đi rõ.',
          'The granules remain soluble, but cold unstirred water slows both dissolving and colour spreading.')
      },
      {
        text: q('Hạt không tan chút nào trong nước lạnh mà biến ngay thành lớp bã đen.',
          'Granules do not dissolve at all in cold water and turn into dark grounds.'),
        correct: false,
        feedback: q('Chất tan đổi thành bã chỉ vì nước lạnh được không?', 'Could a solute turn into grounds just because the water is cold?')
      },
      {
        text: q('Hạt tan nhanh y như nước nóng và cả li lập tức đều một màu nâu đậm.',
          'Granules dissolve just as fast as in hot water and turn the whole cup brown.'),
        correct: false,
        feedback: q('Con nhớ lại trò chơi: bỏ khuấy, hạ nhiệt độ thì hạt tan mau hơn hay chậm hơn?', 'Recall the game: without stirring and with less heat, is dissolving faster or slower?')
      },
      {
        text: q('Hạt tan một ít lúc đầu rồi ngừng hẳn, để bao lâu cũng vậy thôi.', 'Granules dissolve a little at first and then stop, however long you wait.'),
        correct: false,
        feedback: q('Nước trong li còn nhiều. Có gì chặn hạt tan tiếp không?', 'There is still plenty of water. Does anything stop more from dissolving?')
      }
    ],
    explain: q('Nhiệt độ thấp và không khuấy làm chậm quá trình hoà tan nhưng không ngăn chất tan hoà vào nước.',
      'Lower temperature and no stirring slow dissolving down, yet the soluble granules still dissolve gradually.')
  };

  var Q_P4 = {
    id: 'c8dd-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử nhà máy có 500 kg dung dịch cà phê đã lọc sạch bã, nồng độ phần trăm 24%. Cần làm bay hơi bao nhiêu kg nước để còn lại phần chất tan khô?',
      'Suppose a factory has 500 kg of filtered coffee solution at 24% concentration. How many kg of water must evaporate to leave dry solute?'),
    figure: figQ('p4'),
    answer: 380, tolerance: 0,
    unit: q('kg', 'kg'),
    commonErrors: [
      {
        value: 120,
        feedback: q('Con số này là phần chất tan hay phần nước?', 'Is this number the solute or the water?')
      },
      {
        value: 24,
        feedback: q('Con số này là phần trăm hay là kg?', 'Is this number a percentage or a mass in kg?')
      },
      {
        value: 476,
        feedback: q('Lấy kg trừ cho phần trăm được không? Hai số đó có cùng đơn vị không?', 'Can you take a percentage away from kilograms? Do they share a unit?')
      }
    ],
    wrongFeedback: q('Trong bồn có chất tan và nước. Mỗi phần nặng mấy kg?', 'The tank holds solute and water. How many kg is each part?'),
    hint: q('Khối lượng chất tan bằng tổng dung dịch nhân nồng độ chia 100; phần còn lại là nước, vậy nước nặng mấy kg?',
      'Solute mass equals total solution times concentration divided by 100; the rest is water—how many kg is that?'),
    explain: q('Chất tan = 500 × 24 / 100 = 120 kg; lượng nước cần bay hơi = 500 − 120 = 380 kg.',
      'Solute = 500 × 24 / 100 = 120 kg; water to evaporate = 500 − 120 = 380 kg.')
  };

  var Q_P5 = {
    id: 'c8dd-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 bước làm cà phê hoà tan tại nhà máy theo đúng trình tự từ đầu tới khi đóng gói.',
      'Order the 5 factory steps for making instant coffee from start to packaging.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Rang rồi xay hạt cà phê thành bột', 'Roast and grind coffee beans into powder') },
      { id: 'o2', text: q('Cho nước nóng đi qua bột để hoà tan chất tan', 'Pass hot water through grounds to dissolve solute') },
      { id: 'o3', text: q('Lọc bỏ toàn bộ phần bã không tan', 'Filter out all insoluble grounds') },
      { id: 'o4', text: q('Làm cho nước bay hơi khỏi dung dịch', 'Evaporate water from the solution') },
      { id: 'o5', text: q('Đóng hạt khô vào hũ đậy nắp kín', 'Pack dry granules into sealed jars') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Phải rang xay và hoà tan trước, lọc bỏ bã rồi mới làm bay hơi nước để thu hạt khô đóng hũ kín.',
      'Roasting, grinding, and dissolving come first, then filtering grounds, evaporating water, and sealing dry granules.')
  };

  var Q_P6 = {
    id: 'c8dd-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử nhà máy kiểm tra 4 mẻ bột hoà tan (xem bảng) và chỉ chọn mẻ tan trong 20 giây trở lại, cặn không quá 15 mg. Mẻ nào đạt?',
      'Suppose a factory tests 4 instant batches (see table) and accepts only batches dissolving in 20 s or less with at most 15 mg sediment. Which passes?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Mẻ A vì tan nhanh nhất trong cả bốn mẻ.',
          'Batch A because it dissolves fastest of all four.'),
        correct: false,
        feedback: q('Mẻ A tan nhanh nhưng lượng cặn 90 mg vượt xa mức 15 mg cho phép.',
          'Batch A dissolves fast, yet 90 mg of sediment far exceeds the 15 mg limit.')
      },
      {
        text: q('Mẻ B vì lượng cặn nhỏ nhất trong bảng.',
          'Batch B because it has the lowest sediment in the table.'),
        correct: false,
        feedback: q('Mẻ B ít cặn nhưng mất tới 45 giây mới tan, lâu hơn mức 20 giây.',
          'Batch B has low sediment, yet taking 45 s exceeds the 20 s limit.')
      },
      {
        text: q('Mẻ C vì tan trong 12 giây và chỉ để lại 10 mg cặn.',
          'Batch C because it dissolves in 12 s and leaves only 10 mg sediment.'),
        correct: true,
        feedback: q('Mẻ C đạt đồng thời cả hai tiêu chuẩn về thời gian tan và lượng cặn.',
          'Batch C meets both the dissolving time limit and the sediment limit.')
      },
      {
        text: q('Mẻ D vì thời gian tan và lượng cặn đều nằm mức giữa.',
          'Batch D because both its time and sediment lie in the middle.'),
        correct: false,
        feedback: q('Mẻ D có 30 giây và 60 mg cặn, đều vượt quá hai ngưỡng yêu cầu.',
          'Batch D has 30 s and 60 mg sediment, exceeding both required limits.')
      }
    ],
    explain: q('Chỉ mẻ C vừa tan trong 12 giây, không quá 20 giây, vừa để lại 10 mg cặn, không quá 15 mg.', 'Only batch C both dissolves in 12 s, within 20 s, and leaves 10 mg of sediment, within 15 mg.')
  };

  var Q_A1 = {
    id: 'c8dd-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử hũ cà phê hoà tan đóng ca sáng pha rất trong, còn các hũ từ 13 giờ cùng nguyên liệu và nước lại có cặn đen. Nghi nguyên nhân nào và kiểm tra sao?',
      'Suppose morning jars brew clear, while jars from 13:00 onward with the same beans and water leave black sediment. What cause do you suspect and how to check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi nước nóng buổi chiều nguội bớt nên bột tan không hết; thợ pha 5 mẫu bằng nước nóng hơn rồi coi.', 'Suspect cooler water in the afternoon left powder undissolved; brew 5 samples with hotter water and look.'),
        correct: false,
        feedback: q('Đề nói nước pha giống nhau hay khác nhau?', 'Does the question say the brewing water was the same or different?')
      },
      {
        text: q('Nghi lưới lọc rách từ trưa cho bã lọt; thợ thay lưới, pha 5 mẫu trước và 5 mẫu sau đo cặn.',
          'Suspect filter mesh tore at noon letting grounds pass; replace it, brew 5 before and 5 after.'),
        correct: true,
        feedback: q('Kiểm tra và thay lưới rồi so 5 mẫu trước với 5 mẫu sau giúp xác nhận đúng nguyên nhân gây cặn.',
          'Replacing the mesh and comparing 5 samples before and after directly verifies the cause of sediment.')
      },
      {
        text: q('Nghi nắp hũ buổi chiều đậy chưa kín nên bột hút ẩm; thợ cân 5 hũ sáng và 5 hũ chiều rồi so.', 'Suspect loose afternoon lids let powder take in damp; weigh 5 morning and 5 afternoon jars.'),
        correct: false,
        feedback: q('Bột ẩm thì vón cục. Cục vón của chất tan có tan được trong nước không?', 'Damp powder clumps. Would clumps of solute still dissolve in water?')
      },
      {
        text: q('Nghi hạt buổi chiều rang đậm hơn nên nước đen hơn; thợ so màu 5 mẻ hạt sáng với 5 mẻ hạt chiều.', 'Suspect darker afternoon roasting made it black; compare the colour of 5 morning and 5 afternoon bean lots.'),
        correct: false,
        feedback: q('Màu nước đậm và hạt đen nằm dưới đáy có phải là một chuyện không?', 'Are a darker liquid and black bits at the bottom the same thing?')
      }
    ],
    explain: q('Cặn đen không tan giống bã; nó chỉ có từ 13 giờ nên đáng nghi nhất là lưới lọc rách cho bã lọt qua.', 'The black bits do not dissolve, just like grounds, and began at 1 PM, so a torn filter mesh is the top suspect.')
  };

  var Q_A2 = {
    id: 'c8dd-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử muốn kiểm tra hũ X hay hũ Y giữ bột cà phê hoà tan khô lâu hơn. Cách thử nào công bằng nhất?',
      'Suppose you want to test whether jar X or jar Y keeps instant coffee powder dry longer. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Đặt 1 hũ X trong phòng máy lạnh khô và 1 hũ Y ngoài bếp ẩm trong 7 ngày rồi sờ thử xem hũ nào vón cục.',
          'Put 1 jar X in a dry air-conditioned room and 1 jar Y in a humid kitchen for 7 days, then feel for clumps.'),
        correct: false,
        feedback: q('Hai hũ có ở cùng một chỗ không? Mỗi loại một hũ đã đủ tin chưa?', 'Are the two jars in the same place? Is one jar each enough to trust?')
      },
      {
        text: q('Cho 200 g bột mới vào 2 hũ X, 100 g bột cũ vào 2 hũ Y, mở hũ Y mỗi ngày rồi so màu bột sau 15 ngày.',
          'Put 200 g fresh powder in 2 X jars and 100 g old powder in 2 Y jars, open Y daily, and check colour after 15 days.'),
        correct: false,
        feedback: q('Con đếm thử: có mấy thứ khác nhau ngoài kiểu hũ?', 'Count them: how many things differ besides the jar type?')
      },
      {
        text: q('Đổ đầy bột vào 3 hũ X đậy nắp kín và 3 hũ Y mở nắp để cùng bàn trong 10 ngày rồi đếm số cục vón lại.',
          'Fill 3 closed X jars and 3 open Y jars on the same table for 10 days and count how many clumps form.'),
        correct: false,
        feedback: q('Bột vón nhiều hơn là do kiểu hũ hay do một bên mở nắp?', 'Would more clumps come from the jar type or from leaving one side open?')
      },
      {
        text: q('Cùng loại bột, 100 g mỗi hũ, 5 hũ X và 5 hũ Y cùng phòng ẩm, mở như nhau, cân trước và sau 30 ngày.',
          'Same powder, 100 g per jar, 5 X and 5 Y in one humid room, opened equally, weighed before and after 30 days.'),
        correct: true,
        feedback: q('Chỉ khác kiểu hũ; bột hút ẩm thì nặng thêm nên cân là biết, 5 hũ mỗi loại cho chắc.', 'Only the jar type differs; damp powder gains mass, so weighing shows it, with 5 jars each.')
      }
    ],
    explain: q('Khi hút ẩm, hũ nặng thêm; cân 5 hũ mỗi loại trong điều kiện giống hệt nhau cho kết quả tin cậy.',
      'Absorbing moisture adds mass; weighing 5 jars of each type under identical conditions gives reliable data.')
  };

  var Q_A3 = {
    id: 'c8dd-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ nói: “Chỉ cần xay hạt cà phê thật mịn là thành cà phê hoà tan ngay!” Con giải thích cho em và rủ em thử một thí nghiệm nhỏ bằng nước nguội.', 'Your little sibling says: “Just grind coffee beans very fine and you get instant coffee!” Explain it and invite them to try a small cool-water experiment.'),
    figure: figQ('a3'),
    points: [
      q('Xay mịn chỉ làm hạt nhỏ lại, phần bã không tan vẫn còn nguyên.',
        'Grinding only shrinks particles; the insoluble grounds still remain.'),
      q('Cà phê hoà tan là phần chất tan đã lọc bỏ bã rồi làm bay hơi nước.',
        'Instant coffee is the filtered soluble part dried by evaporating water.'),
      q('Thử nước nguội: 1 li đường, 1 li bột gạo, khuấy xem li nào lắng cặn.',
        'Cold-water test: 1 cup sugar, 1 cup rice flour; stir and watch sediment.')
    ],
    model: q('Xay mịn chỉ chia nhỏ hạt chứ không biến phần bã không tan thành chất tan. Cà phê hoà tan phải hoà lấy phần tan, lọc bỏ bã rồi sấy khô. Mình thử bằng nước nguội nhé: khuấy 1 li đường và 1 li bột gạo, đường tan trong còn bột gạo mịn vẫn lắng cặn dưới đáy.',
      'Grinding only makes bits smaller; insoluble grounds still cannot dissolve. Instant coffee filters out grounds and dries only the soluble part. Let us test in cold water: stir 1 cup sugar and 1 cup rice flour—sugar dissolves clear while fine rice flour still settles.'),
    explain: q('Xay mịn chỉ thu nhỏ hạt chứ không làm phần bã tan được; thử đường và bột gạo trong nước nguội cho thấy rõ điều đó.',
      'Grinding only shrinks grains without making grounds soluble; the cold-water sugar and rice-flour test shows this clearly.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-instant-coffee',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: vì sao cà phê hoà tan tan gần hết còn cà phê phin để lại bã?',
      'Extension: why instant coffee nearly dissolves while phin coffee leaves grounds.'),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('nồng độ phần trăm', 'percent concentration'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('chất mới sinh ra', 'new substance formed'),
      q('khối lượng', 'mass')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'VIROTA CAFE', verified: '2027-01-01',
        title: q('Nhà máy làm cà phê hoà tan qua những bước nào?', 'How a factory makes instant coffee (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Z5wWaX31Mxg'
      },
      {
        kind: 'video', lang: 'en', source: 'Science·WHYS', verified: '2027-01-01',
        title: q('Làm đông rồi rút nước khỏi cà phê (tiếng Anh)', 'The science behind freeze-drying instant coffee'),
        url: 'https://www.youtube.com/watch?v=zqEKSt25Bfs'
      }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay người lớn pha hai li cà phê: một li phin để lại lớp bã đen trên phin, còn một li pha từ hũ cà phê hoà tan chỉ khuấy nhẹ đã tan gần hết.',
          'This morning an adult brewed two cups: a phin cup left dark grounds behind, while a cup from an instant jar nearly dissolved with a quick stir.'),
        prompt: q('Theo con, vì sao cà phê hoà tan lại tan gần hết trong nước còn cà phê phin thì để lại bã?',
          'Why do you think instant coffee nearly dissolves in water while phin coffee leaves grounds?'),
        figure: figHook(),
        options: [
          { text: q('Nhà máy rang hạt thật kĩ nên bột giòn, gặp nước là tan hết.', 'The factory roasts the beans so hard that the crisp powder all dissolves.') },
          { text: q('Nhà máy đã pha sẵn, lọc bỏ bã rồi làm khô phần chất tan thành hạt.', 'It was brewed, filtered, and dried into soluble granules.') },
          { text: q('Nhà máy chọn loại hạt có rất ít bã nên gần như không còn gì lắng lại.', 'The factory picks beans with very little grounds, so almost nothing settles.') }
        ],
        answer: 1,
        reveal: q('Cà phê hoà tan không cần hoá chất làm tan: nhà máy đã pha với nước nóng, lọc bỏ hết phần bã không tan rồi làm bay hơi nước để giữ lại hạt chất tan khô.',
          'Instant coffee needs no dissolving chemical: the factory brewed it in hot water, filtered out insoluble grounds, and evaporated the water to leave dry solute granules.')
      },
      explore: {
        intro: q('Vào phòng thử bên dưới với các ca giả sử để đoán tốc độ tan của hạt cà phê hoà tan và nhận diện chất tan, dung môi, phần không tan.',
          'Use the lab below with made-up cases to predict dissolving speed of instant granules and identify solute, solvent, and insoluble parts.'),
        widget: 'c8-instant-coffee/lab',
        tasks: [
          {
            id: 'c8dd-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Tan mau hay tan chậm?”.',
              'Get 4 cases right on the first try in "Faster or slower to dissolve?".')
          },
          {
            id: 'c8dd-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Nó là phần nào?”.',
              'Get 4 cases right on the first try in "Which part is it?".')
          },
          {
            id: 'c8dd-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: cà phê hoà tan chính là phần nào của hạt cà phê rang?',
              'Tell an adult in one sentence: which part of roasted coffee beans becomes instant coffee?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hạt cà phê rang đến hũ cà phê hoà tan', 'From roasted beans to an instant coffee jar'),
            items: [
              {
                svg: figChain('twoParts'),
                alt: q('Bột cà phê rang gồm phần tan được và phần bã không tan.', 'Roasted coffee grounds hold a soluble part and insoluble grounds.'),
                text: q('Trong bột cà phê rang có hai phần: một phần tan vào nước nóng và phần lớn bã không tan.',
                  'Roasted coffee powder has two parts: a portion that dissolves in hot water and mostly insoluble grounds.')
              },
              {
                svg: figChain('phin'),
                alt: q('Pha phin giữ phần bã lại, cho dung dịch chứa chất tan chảy xuống li.', 'Phin brewing traps grounds and lets solute-rich solution drip down.'),
                text: q('Khi người lớn rót nước nóng qua phin, nước làm dung môi kéo chất tan xuống li còn bã ở lại.',
                  'When an adult pours hot water through a phin, water acts as solvent carrying solute down while grounds stay.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Nhà máy tách nước để đóng hũ', 'How the factory removes water for the jar'),
            items: [
              {
                svg: figChain('dry'),
                alt: q('Dung dịch cà phê được làm bay hơi nước để còn lại hạt khô đóng hũ.', 'Coffee solution has its water evaporated, leaving dry granules for the jar.'),
                text: q('Ở nhà máy, nước cà phê đã lọc sạch bã được làm bay hơi nước để thu lại hạt chất tan khô.',
                  'In the factory, filtered coffee liquid has its water evaporated to collect dry solute granules.')
              },
              {
                svg: figChain('cup'),
                alt: q('Thả hạt khô vào nước ấm tạo lại dung dịch nâu gần như không cặn.', 'Dropping dry granules into warm water restores a brown solution with almost no sediment.'),
                text: q('Khi cho hạt khô gặp lại nước ấm, chất tan hoà vào nước nhanh chóng nên li gần như không còn bã.',
                  'When dry granules meet warm water again, the solute dissolves quickly so the cup has almost no grounds.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Pha 100 g bột cà phê rang thường chỉ hoà tan khoảng 21 g chất tan; hạt cà phê hoà tan đóng hũ chứa dưới 5% nước.',
              'Brewing 100 g roasted grounds dissolves about 21 g of solute; packaged instant granules hold under 5% water.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: bột hoà tan tan được nhờ cho thêm hoá chất làm tan. Sự thật: đó chỉ là phần tan của cà phê đã lọc bã và sấy khô.',
              'Myth: instant powder dissolves thanks to added chemicals. Fact: it is just the soluble part of coffee, filtered and dried.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: bột tan rồi là mất luôn. Sự thật: chất tan vẫn nằm đều trong nước nên li nước có màu nâu và có vị đắng.',
              'Myth: once dissolved, the powder vanishes. Fact: the solute stays dispersed in water, giving brown colour and bitter taste.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không tự rót nước sôi. Lỡ bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng hay ở mặt: gọi 115 hoặc 113.',
              'Do not pour boiling water yourself. For a burn: run cool water 20 min, call an adult. Wide or facial burn: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về dung dịch, nồng độ phần trăm, quy trình làm cà phê hoà tan và đọc bảng kiểm tra chất lượng.',
          'Practise 6 tasks on solutions, percent concentration, factory steps, and reading a quality table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử ở nhà máy và ở nhà, rồi làm thí nghiệm nhỏ chỉ dùng nước nguội.',
          'Apply your ideas to three made-up factory and home cases, then run a small cold-water test.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Thử nghiệm tại nhà (không dùng nước nóng, không nếm): lấy 2 li nước nguội 100 mL; li A cho 1 muỗng cà phê đường, li B cho 1 muỗng cà phê bột gạo, khuấy 30 giây rồi để yên 10 phút. Nhìn đáy li, lọc từng li qua giấy ăn đặt trên phễu hay rây, ghi bảng (có cặn không? giấy ăn giữ lại gì?) và viết 2 câu so sánh li nào giống cà phê hoà tan, li nào giống bã phin.',
          'Home test (no hot water, no tasting): take 2 cups of 100 mL cold water; put 1 tsp sugar in cup A and 1 tsp rice flour in cup B, stir 30 s, and let rest 10 min. Check the bottoms, filter each through a paper towel on a funnel or strainer, record a table (sediment? what stays on the towel?) and write 2 sentences comparing which matches instant coffee and which matches phin grounds.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('parts'),
            alt: q('Hạt tan và hạt bã.', 'Soluble and insoluble bits.'),
            text: q('Bột cà phê rang gồm chất tan và phần bã không tan.',
              'Roasted coffee grounds contain soluble solute and insoluble residue.')
          },
          {
            svg: kpSvg('dry'),
            alt: q('Hơi nước bay đi.', 'Water vapour rising.'),
            text: q('Nhà máy lọc bỏ bã rồi làm bay hơi nước giữ hạt khô.',
              'Factories filter out grounds and evaporate water to keep dry granules.')
          },
          {
            svg: kpSvg('jar'),
            alt: q('Hũ cà phê hoà tan kín nắp.', 'Sealed instant coffee jar.'),
            text: q('Gặp nước ấm, hạt chất tan hoà lại nên gần như không cặn.',
              'In warm water, dry solute redissolves leaving almost no sediment.')
          }
        ],
        links: [
          {
            lesson: 'c8-solutions',
            note: q('Ôn lại dung môi, chất tan và công thức tính nồng độ phần trăm.',
              'Review solvent, solute, and the percent concentration formula.')
          },
          {
            lesson: 'c8-reactions',
            note: q('Phân biệt lúc bay hơi nước với khi có chất mới sinh ra.',
              'Tell evaporating water apart from changes that form a new substance.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8dd-r1',
            front: q('Vì sao cà phê hoà tan tan gần hết còn cà phê phin luôn còn bã?',
              'Why does instant coffee nearly dissolve while phin coffee leaves grounds?'),
            back: q('Nhà máy đã hoà tan, lọc bỏ phần bã không tan rồi làm bay hơi nước, chỉ đóng hũ phần chất tan khô.',
              'Factories dissolve it, filter out insoluble grounds, and evaporate water, packing only dry solute.')
          },
          {
            id: 'c8dd-r2',
            front: q('Trong 100 g bột cà phê rang xay, khoảng bao nhiêu gam tan vào nước khi pha thường?',
              'In 100 g roasted ground coffee, about how many grams dissolve in regular brewing?'),
            back: q('Khoảng 21 g chất tan hoà vào nước; phần lớn khối lượng còn lại là bã không tan.',
              'About 21 g of solute dissolves in water; most of the rest stays as insoluble grounds.')
          },
          {
            id: 'c8dd-r3',
            front: q('Làm bay hơi nước từ dung dịch cà phê là biến đổi vật lí hay hoá học?',
              'Is evaporating water from coffee solution a physical or chemical change?'),
            back: q('Biến đổi vật lí vì không có chất mới sinh ra; thêm nước vào hạt khô lại thành dung dịch như cũ.',
              'A physical change because no new substance forms; adding water restores the coffee solution.')
          },
          {
            id: 'c8dd-r4',
            front: q('Những cách nào giúp hạt cà phê hoà tan tan mau hơn trong nước ấm?',
              'What helps instant coffee granules dissolve faster in warm water?'),
            back: q('Khuấy đều hoặc nghiền nhỏ hạt để tăng mặt tiếp xúc giữa chất tan và dung môi nước.',
              'Stirring evenly or crushing granules increases contact between solute and water solvent.')
          },
          {
            id: 'c8dd-r5',
            front: q('Quy tắc an toàn khi gần nước sôi và khi lỡ bị bỏng là gì?',
              'What is the safety rule around boiling water and in case of a burn?'),
            back: q('Không tự rót nước sôi. Lỡ bị bỏng: xả nước mát 20 phút, kêu người lớn. Bỏng rộng hay ở mặt: gọi 115 hoặc 113.',
              'Do not pour boiling water yourself. For a burn: run cool water 20 min, call an adult. Wide or facial burn: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
