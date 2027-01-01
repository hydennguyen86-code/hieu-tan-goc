/* Lesson c8-coral-filter (version 1): Hồ cá cảnh: sao người nuôi bỏ san hô vụn vô hộp lọc?
 * Khoa học tự nhiên 8 — Mở rộng (Acid, base, pH, muối).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Đại học Florida IFAS, Ammonia in Aquatic Systems (ask.ifas.ufl.edu/publication/FA031.pdf) [trích]:
 *   vi khuẩn lọc đổi chất thải của cá và sinh ra acid, làm pH tụt nếu nước không có chất giữ lại.
 * - Aquarium Science, Raising pH (aquariumscience.org/4-4-5-raising-ph/) [trích]:
 *   san hô vụn là calcium carbonate; để trong hộp lọc thì pH lên tới chừng 7,6 tới 7,9 rồi thôi;
 *   để góc hồ nước đứng thì gần như không có tác dụng; dùng chừng 3 tới 6 tháng thì bị lớp bám che.
 * - Arizona Exotics, bác sĩ thú y (azeah.com/fish-freshwater-tropical-koi/treating-alkalinity-problems-aquariums-and-ponds) [trích]:
 *   san hô vụn hoặc vỏ hàu nghiền giúp nước bớt chua dần trong vài tuần.
 * - AN TOÀN: St John Ambulance (sja.org.uk/first-aid-advice/electrocution/) không chạm người bị điện giật,
 *   ngắt điện, gọi cấp cứu; QĐ 1166/QĐ-TTg (115 hoặc 113).
 * - Video (2027-01-01): AZRanchu, IvyVine Aquatics.
 * - Số liệu trong các câu hỏi, bảng bốn túi vật liệu lọc và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|lít|L|cm|con|hồ|túi|tuần|tháng|ngày|giờ|lượt|ô|câu|lần|loại)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|L|cm|fish|tanks?|bags?|weeks?|months?|mo|days?|hours?|hr|turns?|rounds?|boxes?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['c8-coral-filter/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', ACID = '#be185d';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.tank(122, 24, 212, 118) +
      D.filterBox(68, 34, 52, 74) +
      D.coralBag(94, 72, 0.85) +
      D.fish(188, 88, 0.9, false) + D.fish(266, 98, 0.9, true) +
      t(200, 174, 'Nước trong · sao bỏ san hô ?', 'Clear tank · why coral ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 206),
      alt: q('Hồ cá nước trong veo có túi lưới đựng san hô vụn trong hộp lọc bên hông.',
        'A clear fish tank with a mesh bag of crushed coral inside the side filter box.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'acid') {
      b = D.fish(78, 74, 1, false) +
        arr(118, 74, 160, 74, SLATE) +
        D.filterBox(172, 40, 56, 68) +
        arr(242, 74, 282, 74, ACID) +
        D.acidDrop(316, 74, 1.3) +
        t(200, 160, 'Vi khuẩn lọc sinh acid', 'Filter bacteria make acid', { size: 22, weight: 700, fill: ACID });
      return card(b, 192);
    }
    if (kind === 'react') {
      b = D.coralBag(78, 74, 1.05) +
        t(130, 82, '+', '+', { size: 24, weight: 800, fill: INK }) +
        D.acidDrop(166, 74, 1.2) +
        arr(196, 74, 236, 74, BLUE) +
        D.bubble(278, 62, 6) + D.bubble(304, 52, 8) + D.bubble(324, 72, 6) +
        t(300, 108, 'CO₂ + muối', 'CO₂ + salt', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 160, 'CaCO₃ phản ứng với acid', 'CaCO₃ reacts with acid', { size: 22, weight: 700, fill: BLUE });
      return card(b, 192);
    }
    if (kind === 'stop') {
      b = D.phScale(64, 72, 272, 7.8) +
        t(94, 118, '5', '5', { size: 22, weight: 700, fill: ACID }) +
        t(200, 118, '7', '7', { size: 22, weight: 700, fill: INK }) +
        t(294, 118, '~8', '~8', { size: 22, weight: 800, fill: BLUE }) +
        t(200, 164, 'Gần 8 thì ngừng tan', 'Stops dissolving near 8', { size: 22, weight: 700, fill: GREEN });
      return card(b, 196);
    }
    b = D.coralBag(96, 74, 1.05) +
      t(162, 82, 'hoặc', 'or', { size: 22, weight: 700, fill: SLATE }) +
      D.shells(238, 76) +
      D.fish(326, 74, 0.9, true) +
      t(200, 160, 'Đồ bán sẵn · hỏi loài cá', 'Store-bought · ask seller', { size: 22, weight: 700, fill: BLUE });
    return card(b, 192);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'pH dừng chừng 7,6–7,9', 'pH stops ~7.6–7.9', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(10, 132, 380, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '1 túi dùng 3–6 tháng', '1 bag lasts 3–6 mo', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Số liệu thật: pH thường dừng chừng 7,6 tới 7,9; một túi san hô vụn dùng được chừng 3 tới 6 tháng.',
        'Real figures: pH usually stops around 7.6 to 7.9; one bag lasts about 3 to 6 months.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.tank(54, 24, 126, 98) + D.filterBox(22, 34, 30, 54) + D.coralBag(37, 62, 0.55) +
        t(104, 154, 'X: 7,7', 'X: 7.7', { size: 22, weight: 700, fill: BLUE }) +
        D.path('M200,18 V184', '#cbd5e1', 2) +
        D.tank(224, 24, 146, 98) + D.coralBag(340, 100, 0.55) +
        D.rect(320, 74, 38, 22, '#94a3b8', LINE, 1.4, 5) +
        t(296, 154, 'Y: 6,5 ?', 'Y: 6.5 ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 190), alt: q('Hồ X để túi san hô trong hộp lọc đạt pH 7,7; hồ Y nhét túi dưới tảng đá góc hồ vẫn pH 6,5.', 'Tank X has coral in the filter at pH 7.7; tank Y hides coral under a corner rock at pH 6.5.') };
    }
    if (kind === 'c2') {
      b = D.coralBag(84, 74, 1) +
        t(152, 82, 'hay', 'vs', { size: 22, weight: 800, fill: SLATE }) +
        D.gravel(218, 76) +
        D.rect(266, 36, 114, 78, '#eff6ff', null, 0, 10) +
        t(323, 82, '10 hồ', '10 tanks', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 160, 'Cách thử nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 192), alt: q('So sánh thử túi san hô trên 10 hồ cá để biết có thật do san hô làm pH tăng không.', 'Comparing ways to test crushed coral across 10 fish tanks.') };
    }
    if (kind === 'p1') {
      b = D.acidDrop(82, 74, 1.2) +
        t(130, 82, '+', '+', { size: 24, weight: 800, fill: INK }) +
        D.coralBag(182, 74, 0.95) +
        arr(226, 74, 266, 74, BLUE) +
        t(316, 86, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 160, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 192), alt: q('Acid gặp calcium carbonate; hỏi chuyện nào cũng cùng cách phản ứng đó.', 'Acid meets calcium carbonate; asking which everyday case works the same way.') };
    }
    if (kind === 'p2') {
      b = D.coralBag(76, 78, 1.1) +
        arr(124, 78, 166, 78, SLATE) +
        D.coralBag(204, 78, 0.72) +
        t(316, 66, 'Nhẹ đi', 'Lighter', { size: 22, weight: 700, fill: BLUE }) +
        t(316, 138, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 182), alt: q('Túi san hô sau 4 tháng nhỏ và nhẹ hơn; hỏi Khoa nói cá gặm mất sai ở đâu.', 'Coral bag is lighter after 4 months; asking where Khoa is wrong to blame hungry fish.') };
    }
    if (kind === 'p3') {
      b = D.tank(26, 28, 188, 118) +
        D.fish(74, 68, 0.75, false) + D.fish(122, 68, 0.75, false) + D.fish(168, 68, 0.75, false) +
        D.fish(74, 108, 0.75, true) + D.fish(122, 108, 0.75, true) + D.fish(168, 108, 0.75, true) +
        t(308, 68, 'Cá gấp 3', '3× fish', { size: 22, weight: 700, fill: ORANGE }) +
        t(308, 138, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 182), alt: q('Hồ nuôi đông cá gấp ba trong khi túi san hô giữ nguyên; hỏi pH và túi san hô ra sao.', 'Fish tank with three times as many fish and the same coral bag; asking what happens next.') };
    }
    if (kind === 'p4') {
      b = D.rect(10, 18, 182, 140, '#f1f5f9', null, 0, 10) +
        t(101, 56, '252 g HNO₃', '252 g HNO₃', { size: 22, weight: 800, fill: INK }) +
        t(101, 108, 'M = 63', 'M = 63', { size: 22, weight: 700, fill: BLUE }) +
        arr(196, 88, 218, 88, SLATE) +
        D.rect(222, 18, 168, 140, '#eff6ff', null, 0, 10) +
        t(306, 56, 'CaCO₃: 100', 'CaCO₃: 100', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? g CaCO₃', '? g CaCO₃', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('252 g HNO₃ (M = 63 g/mol) phản ứng hết với bao nhiêu gam CaCO₃ (M = 100 g/mol).', '252 g HNO₃ (M = 63 g/mol) reacting completely with how many grams of CaCO₃ (M = 100 g/mol).') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp năm chặng từ cá ăn tới khi pH đứng yên.', 'Five empty numbered boxes 1 to 5 to order five stages from fish feeding to steady pH.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '7,8', '7.8', 19],
        ['B', '6,4', '6.4', 2],
        ['C', '7,7', '7.7', 5],
        ['D', '8,6', '8.6', 11]
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Túi?', 'Bag?', { size: 22, weight: 800, fill: INK }) +
        t(162, 34, 'pH 7 ngày', 'Day-7 pH', { size: 22, weight: 800, fill: INK }) +
        t(308, 34, 'Trong (h)', 'Clear (hr)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<rect class="bag-row" data-bag="' + r[0] + '" data-ph="' + r[2] + '" data-hr="' + r[3] + '" x="12" y="' + y + '" width="376" height="54" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          t(62, y + 34, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          t(162, y + 22, r[1], r[2], { size: 22, weight: 700, fill: INK }) +
          '<text x="312" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[3] + '</text>';
      });
      return { svg: card(b, 330), alt: q('Bảng bốn túi vật liệu A, B, C, D với pH sau 7 ngày và số giờ để nước hết đục.', 'Table of four filter bags A, B, C, D with day-7 pH and hours until water clears.') };
    }
    if (kind === 'a1') {
      b = D.coralBag(88, 78, 1.15) +
        D.rect(68, 62, 40, 32, '#475569', null, 0, 8) +
        t(274, 66, 'Sậm, trơn · 4 th', 'Dark, slick · 4 mo', { size: 22, weight: 700, fill: BLUE }) +
        t(286, 138, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 182), alt: q('Túi san hô sau 4 tháng còn hơn nửa khối lượng nhưng bề mặt sậm màu và trơn.', 'Coral bag after 4 months still over half its weight yet dark and slippery.') };
    }
    if (kind === 'a2') {
      b = D.coralBag(88, 78, 1.1) +
        t(200, 90, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.shells(312, 82) +
        t(88, 162, 'San hô', 'Coral', { size: 22, weight: 700, fill: INK }) +
        t(312, 162, 'Vỏ sò', 'Shells', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 194), alt: q('So sánh san hô vụn và vỏ sò nghiền xem loại nào giữ pH tốt hơn.', 'Comparing crushed coral and crushed shells to see which holds pH better.') };
    }
    /* a3: neutral colors only, no hand reaching into tank */
    b = D.rect(52, 34, 118, 92, '#f1f5f9', LINE, 2, 8) +
      D.rect(24, 44, 28, 52, '#ffffff', LINE, 1.8, 4) +
      D.path('M38,96 V134 H72', LINE, 2.2) +
      t(290, 68, 'Máy lọc ngừng', 'Filter stopped', { size: 22, weight: 700, fill: INK }) +
      t(290, 138, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 182), alt: q('Hồ cá có hộp lọc nối dây điện vừa ngừng chạy.', 'Fish tank with a wired filter box that has just stopped running.') };
  }

  function figSummary() {
    var b = D.acidDrop(62, 76, 1.1) +
      arr(96, 76, 134, 76, ACID) +
      D.coralBag(176, 76, 1) +
      arr(218, 76, 256, 76, BLUE) +
      D.phScale(266, 68, 108, 7.8) +
      t(200, 160, 'CaCO₃ giảm acid · dừng gần 8', 'CaCO₃ cuts acid · stops ~8', { size: 22, weight: 700, fill: BLUE });
    return {
      svg: card(b, 192),
      alt: q('Tóm tắt: san hô vụn chứa CaCO₃ phản ứng với acid làm pH lên lại rồi dừng gần 8.',
        'Summary: crushed coral with CaCO₃ reacts with acid so pH rises and stops near 8.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'acid' ? D.acidDrop(48, 36, 1.15)
      : kind === 'coral' ? D.coralBag(48, 36, 0.9)
      : D.phScale(12, 30, 72, 7.8);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'c8sh-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử hai hồ và túi san hô giống nhau. Hồ X bỏ túi vô hộp lọc, Y nhét dưới đá góc hồ. 2 tuần sau X 7,7, Y vẫn 6,5. Vì sao?',
      'Suppose two identical tanks get equal coral bags. Tank X puts its bag in the filter; tank Y hides it under a corner rock. After 2 weeks X is 7.7, Y is 6.5. Why?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Đá đè lên túi nên san hô bị ép cứng lại, không tan nữa.', 'The rock squashed the coral hard, so it stopped dissolving.'),
        correct: false,
        feedback: q('Bị đè thì san hô có đổi thành chất khác không?', 'Does being pressed turn coral into another substance?')
      },
      {
        text: q('Góc hồ tối hơn hộp lọc nên san hô không phản ứng được.',
          'The corner is darker than the filter so coral cannot react.'),
        correct: false,
        feedback: q('Phản ứng giữa CaCO₃ và acid có cần ánh sáng mới xảy ra không?',
          'Does the reaction between CaCO₃ and acid need light to happen?')
      },
      {
        text: q('Góc hồ nước gần như đứng yên nên ít acid chạm mặt san hô.',
          'Corner water barely moves so little acid reaches the coral.'),
        correct: true,
        feedback: q('Trong hộp lọc nước chảy liên tục qua túi, còn góc hồ nước đứng yên nên acid ít gặp CaCO₃.',
          'Water flows steadily through the filter bag, whereas still corner water brings little acid to CaCO₃.')
      },
      {
        text: q('Tảng đá ở góc hồ cũng tan ra acid nên nước hồ Y cứ chua hoài.', 'The rock in the corner also lets out acid into tank Y.'),
        correct: false,
        feedback: q('Đề có nói đá làm nước chua không? Hai hồ khác nhau ở chỗ nào?', 'Does the question say the rock sours water? How do the two tanks differ?')
      }
    ],
    explain: q('Trong hộp lọc nước chảy liên tục qua túi san hô nên acid gặp CaCO₃ đều đặn; ở góc hồ dưới tảng đá nước gần như đứng yên nên phản ứng rất ít.',
      'Water circulates constantly through the filter bag, bringing acid to CaCO₃; under a corner rock water barely moves so little reacts.')
  };

  var Q_C2 = {
    id: 'c8sh-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử chủ tiệm muốn biết pH lên là nhờ san hô hay chỉ nhờ thêm túi vật liệu trong hộp lọc. Cách thử nào chắc nhất?',
      'Suppose a shop owner wants to know if pH rose from coral itself or just an extra filter bag. Which test is best?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('10 hồ giống nhau: 5 túi san hô, 5 túi sỏi trơ cùng cỡ, đo 2 tuần.',
          '10 matching tanks: 5 coral, 5 inert gravel same grain, measure 2 weeks.'),
        correct: true,
        feedback: q('So 5 hồ túi san hô với 5 hồ túi sỏi trơ giống hệt điều kiện giúp tách riêng tác dụng của CaCO₃.',
          'Comparing 5 coral bags against 5 matching inert gravel bags isolates the effect of CaCO₃.')
      },
      {
        text: q('Bỏ túi san hô vô đủ cả 10 hồ rồi đo pH mỗi sáng suốt 2 tuần.',
          'Put a coral bag in all 10 tanks and measure pH each morning for 2 weeks.'),
        correct: false,
        feedback: q('Không có nhóm hồ đối chứng không dùng san hô thì sao biết pH lên nhờ gì?',
          'Without a control group lacking coral, how can you tell what raised pH?')
      },
      {
        text: q('5 hồ túi san hô nuôi ít cá và 5 hồ túi sỏi nuôi thật nhiều cá.',
          '5 coral tanks with few fish and 5 gravel tanks with many fish.'),
        correct: false,
        feedback: q('Số cá khác nhau làm lượng acid sinh ra khác nhau; phép so còn công bằng không?',
          'Different fish counts create different acid levels—is that comparison fair?')
      },
      {
        text: q('Nhìn bằng mắt xem nhóm hồ nào có nước trong hơn sau 2 tuần.',
          'Look by eye to see which group of tanks looks clearer after 2 weeks.'),
        correct: false,
        feedback: q('Nước trong có cho biết số pH hay không?',
          'Does clear-looking water tell you the pH number?')
      }
    ],
    explain: q('Dùng 10 hồ giống nhau, 5 hồ để túi san hô và 5 hồ để túi sỏi trơ cùng cỡ hạt, cho ăn như nhau và đo pH mỗi ngày trong 2 tuần mới tách riêng được tác dụng của san hô.',
      'Using 10 matching tanks—5 with coral and 5 with equal-sized inert gravel—fed alike and measured daily for 2 weeks isolates coral’s effect.')
  };

  var Q_P1 = {
    id: 'c8sh-p1', type: 'mcq', kind: 'connect',
    prompt: q('Acid phản ứng với chất có calcium carbonate. Chuyện nào cũng cùng cách đó?',
      'Acids react with substances containing calcium carbonate. Which situation works the same way?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Muối ăn rắc vô tô canh nóng thì tan mất không còn thấy hạt.',
          'Table salt sprinkled into hot soup dissolves until no grains show.'),
        correct: false,
        feedback: q('Muối ăn NaCl tan trong nước là hoà tan vật lí, có phản ứng với acid đâu?',
          'Table salt dissolving in soup is physical dissolving—is any acid reacting?')
      },
      {
        text: q('Vỏ ốc ngâm lâu trong nước biển chua hơn thì vỏ mòn mỏng dần.', 'Snail shells soaked in sourer seawater wear thinner over time.'),
        correct: true,
        feedback: q('Vỏ ốc giàu calcium carbonate nên khi nước biển chua hơn, acid phản ứng làm vỏ mòn dần.',
          'Snail shells are rich in calcium carbonate, so more acidic seawater gradually wears them thin.')
      },
      {
        text: q('Đinh sắt để lâu ngoài trời mưa thì mặt ngoài phủ lớp rỉ nâu.',
          'An iron nail left out in the rain gets a brown rust coating.'),
        correct: false,
        feedback: q('Sắt rỉ là sắt gặp oxygen và nước; đinh sắt có chứa calcium carbonate không?',
          'Rusting involves iron, oxygen, and water—does iron contain calcium carbonate?')
      },
      {
        text: q('Viên đá lạnh thả vô li nước ấm thì tan nhỏ dần tới lúc hết.',
          'An ice cube dropped in warm water melts smaller until gone.'),
        correct: false,
        feedback: q('Đá tan thành nước lỏng là chuyển thể vật lí, đâu có phản ứng với acid?',
          'Ice melting is a physical change of state—is any chemical reaction occurring?')
      }
    ],
    explain: q('Vỏ ốc chứa phần lớn calcium carbonate (CaCO₃); khi gặp nước biển có tính acid hơn, CaCO₃ phản ứng dần nên vỏ mỏng đi.',
      'Snail shells are mostly calcium carbonate (CaCO₃), which reacts gradually in more acidic seawater so shells thin out.')
  };

  var Q_P2 = {
    id: 'c8sh-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Bạn Khoa cân túi san hô sau 4 tháng thấy nhẹ đi rồi nói: “Chắc mấy con cá đói quá nên gặm mất”. Khoa nhầm ở đâu?',
      'Khoa weighs a coral bag after 4 months, sees it is lighter, and says "hungry fish must have nibbled it." Where is Khoa wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Cân ở nhà bị hư vì san hô là đá nên ngâm nước không thể nhẹ đi.',
          'The home scale broke because stone coral cannot lose mass in water.'),
        correct: false,
        feedback: q('Cái cân đo được san hô khô trước khi bỏ vô hồ. Có dấu hiệu nào là cân hư không?', 'The scale weighed the dry coral before. Is there any sign that it is broken?')
      },
      {
        text: q('Túi san hô chỉ nhẹ đi vì nước trong hồ cuốn bớt cát dính bên ngoài.',
          'The bag got lighter only because water rinsed dust off the outside.'),
        correct: false,
        feedback: q('San hô đã rửa sạch trước khi dùng. Cát ở đâu ra mà trôi suốt 4 tháng?', 'The coral was rinsed before use. Where would dust come from for 4 months?')
      },
      {
        text: q('Mẩu san hô bay hơi thẳng lên không khí khi máy lọc chạy mạnh.',
          'Coral pieces evaporated straight into air when the filter ran hard.'),
        correct: false,
        feedback: q('Chất rắn CaCO₃ có tự bay hơi ở nhiệt độ phòng không?',
          'Can solid CaCO₃ evaporate on its own at room temperature?')
      },
      {
        text: q('CaCO₃ phản ứng với acid thành muối tan trong nước và khí CO₂.', 'CaCO₃ reacted with acid into a salt that dissolves and CO₂ gas.'),
        correct: true,
        feedback: q('Chất rắn CaCO₃ đã phản ứng với acid tạo muối tan đi vô nước và khí CO₂ thoát ra.',
          'Solid CaCO₃ reacted with acid, turning into soluble salt in water and escaping CO₂ gas.')
      }
    ],
    explain: q('Túi san hô nhẹ dần không phải do cá gặm mà vì CaCO₃ đã phản ứng với acid: calcium đi vô nước ở dạng muối tan, còn carbon bay đi theo khí CO₂.',
      'The coral bag gets lighter not from fish nibbling, but because CaCO₃ reacts with acid into soluble calcium salt and escaping CO₂ gas.')
  };

  var Q_P3 = {
    id: 'c8sh-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử nuôi thêm cho đông cá gấp ba mà túi san hô giữ nguyên và không thay nước nhiều hơn. Chuyện gì dễ xảy ra?',
      'Suppose you triple the number of fish while keeping the same coral bag and water-change schedule. What is likely?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Chất thải và acid tăng nhanh, san hô mòn nhanh hơn và pH dễ tụt.',
          'Waste and acid rise faster, coral wears quicker, and pH can drop.'),
        correct: true,
        feedback: q('Đông cá gấp ba sinh nhiều chất thải và acid hơn nên san hô mòn nhanh, pH dễ tụt lại.',
          'Three times the fish produce more waste and acid, wearing coral faster and lowering pH.')
      },
      {
        text: q('pH vọt lên trên 9 vì cá thở ra nhiều khí làm nước hết chua.', 'pH shoots past 9 because fish breathing uses up all the acid.'),
        correct: false,
        feedback: q('Cá đông hơn sinh nhiều chất thải hơn thì lượng acid tăng hay giảm?',
          'Do more fish produce more acid or less acid in the tank?')
      },
      {
        text: q('Túi san hô tự dày thêm nhờ lấy chất thải của cá bám vô tạo đá mới.',
          'The coral bag grows heavier as fish waste turns into fresh coral.'),
        correct: false,
        feedback: q('Chất thải của cá qua vi khuẩn lọc sinh ra acid làm mòn hay làm dày san hô?',
          'Does acid from fish waste build coral up or wear it down?')
      },
      {
        text: q('Không đổi gì vì đã có túi san hô thì pH luôn đứng yên ở mọi mức cá.',
          'Nothing changes because a coral bag holds pH fixed for any fish load.'),
        correct: false,
        feedback: q('Một túi san hô nhỏ có phản ứng kịp khi lượng acid tăng gấp ba không?',
          'Can one small bag keep up if acid production triples?')
      }
    ],
    explain: q('Nuôi đông cá gấp ba làm chất thải và acid sinh ra nhanh hơn nhiều; túi san hô cũ mòn nhanh hơn và khó giữ nổi nên pH dễ tụt xuống lại.',
      'Tripling the fish speeds up waste and acid production; the same coral bag wears out faster and pH is likely to drop again.')
  };

  var Q_P4 = {
    id: 'c8sh-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử một năm hồ sinh 252 g HNO₃. Theo CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + H₂O + CO₂, cần bao nhiêu gam CaCO₃ để phản ứng hết? Biết HNO₃ = 63, CaCO₃ = 100 g/mol.',
      'Suppose a large tank makes acid equal to 252 g HNO₃ per year. By CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + H₂O + CO₂, how many grams of CaCO₃ react completely? Given HNO₃ = 63, CaCO₃ = 100 g/mol.'),
    figure: figQ('p4'),
    answer: 200, tolerance: 0,
    unit: q('g', 'g'),
    commonErrors: [
      {
        value: 400,
        feedback: q('Một mol CaCO₃ phản ứng với mấy mol HNO₃? Coi lại hệ số nhé?', 'How many moles of HNO₃ react with one mole of CaCO₃? Check the numbers in front?')
      },
      {
        value: 2,
        feedback: q('Con ra được số mol rồi. Đề hỏi đơn vị nào?', 'You found the moles. Which unit does the question ask for?')
      },
      {
        value: 252,
        feedback: q('Một mol chất này có nặng bằng một mol chất kia không?', 'Does one mole of this substance weigh the same as one mole of the other?')
      }
    ],
    wrongFeedback: q('Từ số gam HNO₃, con tìm được số mol của chất nào trước?', 'From the grams of HNO₃, which substance’s moles can you find first?'),
    hint: q('Có bao nhiêu mol HNO₃? Nhìn phương trình coi cần bao nhiêu mol CaCO₃?', 'How many moles of HNO₃ are there? From the equation, how many moles of CaCO₃ are needed?'),
    explain: q('Số mol HNO₃: 252 : 63 = 4 mol. Tỉ lệ 1 : 2 nên số mol CaCO₃ = 4 : 2 = 2 mol. Khối lượng CaCO₃ = 2 × 100 = 200 g.',
      'Moles of HNO₃: 252 / 63 = 4 mol. By the 1 : 2 ratio, CaCO₃ = 4 / 2 = 2 mol. Mass of CaCO₃ = 2 × 100 = 200 g.')
  };

  var Q_P5 = {
    id: 'c8sh-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng theo đúng thứ tự từ lúc cá ăn tới khi pH nước hồ gần như đứng yên.',
      'Order the 5 stages from fish feeding until tank water pH nearly levels off.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Cá ăn rồi thải chất bẩn ra nước', 'Fish eat and release waste into water') },
      { id: 'o2', text: q('Vi khuẩn lọc đổi chất thải và sinh ra acid', 'Filter bacteria process waste and release acid') },
      { id: 'o3', text: q('pH của nước tụt xuống', 'Water pH drops down') },
      { id: 'o4', text: q('Acid gặp san hô, CaCO₃ tan dần', 'Acid meets coral and CaCO₃ dissolves gradually') },
      { id: 'o5', text: q('pH lên lại rồi gần như đứng yên', 'pH rises back and nearly levels off') }
    ],
    wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Thứ tự đúng: cá thải chất bẩn → vi khuẩn sinh acid → pH tụt → acid gặp CaCO₃ tan dần → pH lên lại rồi gần như đứng yên.',
      'Correct order: fish waste → bacteria make acid → pH drops → acid reacts with CaCO₃ → pH rises and levels off.')
  };

  var Q_P6 = {
    id: 'c8sh-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi bốn túi vật liệu (pH 6,4 tới 8,6; hết đục sau 2 tới 19 giờ). Tiệm cần pH từ 7,5 tới 8 và hết đục trong nhiều nhất 6 giờ. Chọn túi nào?',
      'Suppose a table lists four filter bags (pH 6.4 to 8.6; clears in 2 to 19 hr). The shop needs pH 7.5 to 8 and clearing in at most 6 hr. Which bag fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Túi A vì đạt pH 7,8 nằm đẹp giữa khoảng tiệm đang cần.',
          'Bag A because pH 7.8 sits nicely inside the shop range.'),
        correct: false,
        feedback: q('Túi A cần tới 19 giờ nước mới hết đục, vượt xa mức tối đa 6 giờ.',
          'Bag A takes 19 hr to clear, far above the 6 hr limit.')
      },
      {
        text: q('Túi B vì nước hết đục nhanh nhất bảng, chỉ mất 2 giờ.',
          'Bag B because water clears fastest in the table at 2 hr.'),
        correct: false,
        feedback: q('Túi B chỉ cho pH 6,4, thấp hơn mức tối thiểu 7,5 tiệm cần.',
          'Bag B gives pH 6.4, below the 7.5 minimum the shop needs.')
      },
      {
        text: q('Túi C vì đạt pH 7,7 và nước hết đục chỉ sau có 5 giờ.', 'Bag C because it hits pH 7.7 and clears the tank in 5 hr.'),
        correct: true,
        feedback: q('pH nằm trong khoảng 7,5 tới 8, nước hết đục chưa tới 6 giờ: đạt cả hai điều.', 'The pH is between 7.5 and 8, and the water clears in under 6 hours: both are met.')
      },
      {
        text: q('Túi D vì pH 8,6 cao nhất giúp giữ nước lâu bị chua nhất.',
          'Bag D because pH 8.6 is highest and resists souring longest.'),
        correct: false,
        feedback: q('Túi D vừa vượt pH 8 (8,6) vừa mất 11 giờ mới hết đục (quá 6 giờ).',
          'Bag D exceeds pH 8 (8.6) and takes 11 hr to clear (over 6 hr).')
      }
    ],
    explain: q('Chỉ túi C đạt đồng thời pH 7,7 (trong khoảng 7,5 tới 8) và thời gian hết đục 5 giờ (không quá 6 giờ).',
      'Only Bag C satisfies both pH 7.7 (within 7.5 to 8) and 5 hr clearing time (at most 6 hr).')
  };

  var Q_A1 = {
    id: 'c8sh-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử túi san hô chạy tốt 4 tháng; tháng này pH tụt dù cá, đồ ăn, thay nước y cũ; cân vẫn còn hơn nửa, mẩu san hô sậm và trơn. Nghi gì và kiểm sao?',
      'Suppose a coral bag worked 4 months; now pH drops despite same fish, food, and water changes; over half its mass remains yet pieces feel dark and slick. Suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi nhiệt kế trong hồ sai; đổi nhiệt kế mới rồi đo lại.', 'Suspect a faulty thermometer; buy a new one and read it.'),
        correct: false,
        feedback: q('Nhiệt kế đo cái gì? Nó có đo pH không?', 'What does a thermometer measure? Does it measure pH?')
      },
      {
        text: q('Nghi lớp bám che san hô; thử cùng gam cũ và mới hai thùng 1 tuần.',
          'Suspect coating blocks coral; test old vs new equal mass 1 week.'),
        correct: true,
        feedback: q('So cùng khối lượng san hô cũ và mới trong hai thùng nước hồ có bơm chạy kiểm tra đúng nghi ngờ.',
          'Testing equal masses of old vs new coral in two identical pumped tubs directly tests the coating idea.')
      },
      {
        text: q('Nghi CaCO₃ sau 4 tháng đã tự đổi thành muối ăn; đem cân lại túi cũ.',
          'Suspect CaCO₃ turned into table salt after 4 months; reweigh the old bag.'),
        correct: false,
        feedback: q('Muối ăn gặp nước thì còn nguyên cục hay tan?', 'Does table salt stay in lumps in water, or dissolve?')
      },
      {
        text: q('Nghi đèn hồ sáng quá làm acid tăng; tắt hẳn đèn hồ suốt một tháng.',
          'Suspect bright tank lights created acid; turn off lights for a month.'),
        correct: false,
        feedback: q('Ba tháng đầu đèn vẫn sáng, lúc đó pH có tụt không?', 'The light was on for the first three months. Did the pH drop then?')
      }
    ],
    explain: q('Mẩu san hô sậm và trơn gợi ý có lớp bám che bề mặt khiến acid khó chạm CaCO₃; thử bằng cách lấy cùng khối lượng san hô cũ và mới bỏ vào hai thùng nước hồ giống nhau có bơm chạy, đo pH mỗi ngày trong 1 tuần.',
      'Dark, slick pieces suggest a coating blocks acid from CaCO₃; test equal masses of old and new coral in two identical pumped tank-water tubs, measuring pH daily for a week.')
  };

  var Q_A2 = {
    id: 'c8sh-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử tiệm muốn biết san hô vụn hay vỏ sò nghiền giữ pH tốt hơn. So sao cho công bằng nhất?',
      'Suppose a shop wants to compare crushed coral vs crushed shells for holding pH. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Dùng 1 hồ cho san hô vụn hạt mịn và 1 hồ cho vỏ sò nguyên chiếc lớn.',
          'Use 1 tank with fine coral and 1 tank with whole large shells.'),
        correct: false,
        feedback: q('Khác cỡ hạt thì diện tích tiếp xúc với acid khác hẳn nhau; vậy có công bằng không?',
          'Different grain sizes change surface area touching acid—is that fair?')
      },
      {
        text: q('Thử san hô vụn ở 5 hồ nuôi 20 cá và vỏ sò nghiền ở 5 hồ nuôi 5 cá.',
          'Test coral in 5 tanks of 20 fish and shells in 5 tanks of 5 fish.'),
        correct: false,
        feedback: q('Số cá khác nhau làm lượng acid sinh ra lệch hẳn nhau giữa hai nhóm.',
          'Different fish counts create totally different acid loads between groups.')
      },
      {
        text: q('Bỏ san hô 500 g vô hồ lớn và vỏ sò 100 g vô hồ nhỏ rồi đo sau 1 ngày.',
          'Put 500 g coral in a big tank and 100 g shells in a small tank for 1 day.'),
        correct: false,
        feedback: q('Khác cả khối lượng, cỡ hồ lẫn thời gian quá ngắn; sao so được hai vật liệu?',
          'Mass, tank size, and a 1-day test all differ—how can you compare fairly?')
      },
      {
        text: q('Cùng khối lượng, cỡ hạt; mỗi loại 5 hồ giống nhau, cùng cá và đồ ăn, đo 2 tuần.',
          'Same mass and grain size; 5 matching tanks each, same fish and food, measure 2 weeks.'),
        correct: true,
        feedback: q('Giữ nguyên khối lượng, cỡ hạt, số hồ, số cá và đồ ăn rồi đo pH hằng ngày suốt 2 tuần rất công bằng.',
          'Matching mass, grain size, tank count, fish, and food with daily pH checks for 2 weeks is fair.')
      }
    ],
    explain: q('Phép so công bằng giữ cùng khối lượng, cùng cỡ hạt, mỗi loại 5 hồ giống nhau, cùng số cá và lượng đồ ăn, đo pH mỗi ngày trong 2 tuần.',
      'A fair test keeps mass, grain size, 5 identical tanks per material, fish, and feeding equal, measuring pH daily for 2 weeks.')
  };

  var Q_A3 = {
    id: 'c8sh-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy máy lọc ngừng chạy, định thò tay vô hồ móc túi san hô ra rửa. Con nói gì và làm gì?',
      'A young child sees the filter stop and reaches into the tank to pull out the coral bag to wash it. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Khen em biết lo cho cá nhưng kêu em dừng tay ngay.',
        'Praise their care for the fish yet tell them to stop at once.'),
      q('Giải thích máy lọc chạy bằng điện, tay ướt đụng vô dễ bị điện giật.', 'Explain that the filter runs on electricity and wet hands can get a shock.'),
      q('Kêu người lớn rút phích điện ra rồi hãy kiểm tra máy lọc.',
        'Call an adult to unplug the filter before checking it.')
    ],
    model: q('Em thương cá quá, nhưng dừng tay lại nha! Máy lọc hồ cá chạy bằng điện, thò tay vô hồ dễ bị điện giật đó. Mình kêu người lớn rút phích điện ra rồi người lớn kiểm tra máy và túi san hô nha.', 'You really care about the fish, but stop right there! The filter runs on electricity, so a hand in the tank risks a shock. Let us call an adult to unplug it and then check the filter and coral bag.'),
    explain: q('Hồ cá có máy chạy điện nên trẻ không tự thò tay vào nước; cần ngăn em nhỏ kịp thời, giải thích ngắn gọn và nhờ người lớn rút phích điện trước.',
      'Tank filters run on electricity, so children must not reach into the water; stop the child calmly, explain briefly, and have an adult unplug it first.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-coral-filter',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: nước hồ cá nhìn trong veo, sao người nuôi lại bỏ túi san hô vụn vô hộp lọc?',
      'Extension: tank water looks crystal clear, so why do keepers put crushed coral in the filter?'),
    terms: [
      q('acid', 'acid'),
      q('base', 'base'),
      q('muối', 'salt'),
      q('pH', 'pH'),
      q('calcium carbonate', 'calcium carbonate'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('chất không tan', 'insoluble substance')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'AZRanchu', verified: '2027-01-01',
        title: q('San hô vụn và pH trong hồ cá cảnh', 'Crushed coral and pH in a fish tank (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=vM3cwzDPA9Q'
      },
      {
        kind: 'video', lang: 'en', source: 'IvyVine Aquatics', verified: '2027-01-01',
        title: q('San hô vụn trong hồ cá dùng được bao lâu? (tiếng Anh)', 'Crushed coral update: does it work and how long does it last?'),
        url: 'https://www.youtube.com/watch?v=-6szt8-NVYk'
      }
    ],
    steps: {
      hook: {
        scenario: q('Tiệm cá cảnh gần nhà con treo một túi lưới đựng mấy mẩu trắng ngà trong hộp lọc. Chú chủ tiệm nói: san hô vụn đó, để nước khỏi chua. Con ngó hồ: nước trong veo, có ai đổ giấm vô đâu mà chua?',
          'A local fish shop hangs a mesh bag of ivory chunks in the filter box. The owner says crushed coral keeps water from turning sour. Yet the tank looks clear—nobody poured vinegar in!'),
        prompt: q('Theo con, acid làm nước hồ cá chua dần tới từ đâu?',
          'Where does the acid that slowly sours fish-tank water come from?'),
        figure: figHook(),
        options: [
          { text: q('Đèn hồ bật sáng suốt cả ngày lẫn đêm làm nước nóng lên rồi cứ chua dần.', 'The tank light stays on all day, warming the water until it sours.') },
          { text: q('Vi khuẩn lọc đổi chất thải của cá và đồng thời sinh ra acid.', 'Filter bacteria process fish waste and release acid.') },
          { text: q('Mẩu san hô trắng tan ra tạo acid khiến pH nước hồ giảm dần.', 'White coral chunks dissolve into acid and make the water pH drop.') }
        ],
        answer: 1,
        reveal: q('Cá ăn rồi thải chất bẩn ra nước. Vi khuẩn trong hộp lọc đổi chất thải đó thành chất ít độc hơn, nhưng đồng thời sinh ra acid nên pH tụt dần. San hô vụn có CaCO₃ phản ứng với acid để giữ pH.',
          'Fish release waste into water. Filter bacteria convert it into less toxic matter while releasing acid, lowering pH. Crushed coral holds CaCO₃ that reacts with acid to steady pH.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán pH hồ cá tăng hay giảm sau một tuần và xem từng thứ trong hồ đổi pH thế nào.',
          'Enter the lab with made-up cases to predict tank pH after a week and see how each item affects pH.'),
        widget: 'c8-coral-filter/lab',
        tasks: [
          {
            id: 'c8sh-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Một tuần sau, pH thấp hơn hay cao hơn?”.',
              'Get 4 cases right on the first try in "One week later, is pH lower or higher?".')
          },
          {
            id: 'c8sh-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Nó làm gì với nước hồ?”.',
              'Get 4 cases right on the first try in "What does it do to tank water?".')
          },
          {
            id: 'c8sh-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao san hô vụn làm pH lên chậm rồi dừng gần 8?',
              'Tell an adult in one sentence: why does crushed coral raise pH slowly and stop near 8?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nước hồ cá cứ chua dần?', 'Why does fish-tank water grow sour?'),
            items: [
              {
                svg: figChain('acid'),
                alt: q('Cá thải chất bẩn; vi khuẩn trong hộp lọc đổi chất thải và sinh ra acid.', 'Fish release waste; filter bacteria process it and release acid.'),
                text: q('Vi khuẩn lọc đổi chất thải của cá và sinh ra acid làm pH tụt dần.',
                  'Filter bacteria process fish waste and produce acid, lowering pH.')
              },
              {
                svg: figChain('react'),
                alt: q('San hô vụn chứa CaCO₃ gặp acid tạo muối tan, nước và khí CO₂.', 'Crushed coral containing CaCO₃ reacts with acid to form soluble salt, water and CO₂.'),
                text: q('San hô vụn phần lớn là calcium carbonate, CaCO₃, gặp acid thì phản ứng.',
                  'Crushed coral is mostly calcium carbonate, CaCO₃, which reacts with acid.')
              },
              {
                svg: card(D.rect(14, 24, 372, 92, '#f1f5f9', null, 0, 10) + t(200, 48, 'CaCO₃ + 2HNO₃', 'CaCO₃ + 2HNO₃', { size: 22, weight: 700, fill: INK }) + t(200, 86, '→ Ca(NO₃)₂ + H₂O + CO₂', '→ Ca(NO₃)₂ + H₂O + CO₂', { size: 22, weight: 700, fill: INK }) + t(200, 152, 'Acid bớt đi · pH lên lại', 'Less acid · pH rises back', { size: 22, weight: 700, fill: BLUE }), 186),
                alt: q('Phương trình CaCO₃ cộng 2HNO₃ tạo Ca(NO₃)₂ cộng H₂O cộng CO₂ giúp bớt acid.', 'Equation CaCO₃ plus 2HNO₃ gives Ca(NO₃)₂ plus H₂O plus CO₂, cutting acid.'),
                text: q('Phản ứng tạo muối tan, nước và khí CO₂, nên acid bớt đi và pH lên lại.',
                  'The reaction makes soluble salt, water and CO₂, so acid drops and pH rises.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Vì sao pH dừng lại gần 8 và dùng san hô sao cho đúng?', 'Why pH stops near 8 and safe coral use'),
            items: [
              {
                svg: figChain('stop'),
                alt: q('Thang pH chỉ kim dừng gần 8 vì CaCO₃ gần như không tan khi nước không chua.', 'pH scale stops near 8 because CaCO₃ barely dissolves in non-acidic water.'),
                text: q('CaCO₃ gần như không tan trong nước không chua, nên pH thường đứng lại gần 8.',
                  'CaCO₃ barely dissolves in non-acidic water, so pH usually stops near 8.')
              },
              {
                svg: card(D.phScale(64, 52, 272, 7.6) + D.fish(200, 114, 0.95, false) + t(200, 162, 'pH lên chậm · cá kịp quen', 'pH rises slowly · fish adapt', { size: 22, weight: 700, fill: GREEN }), 194),
                alt: q('pH lên chậm rồi dừng gần 8 giúp cá kịp quen, khác với base tan mạnh.', 'pH rises slowly and stops near 8 so fish adapt, unlike strong soluble bases.'),
                text: q('Nhờ pH lên chậm rồi dừng lại, cá kịp quen; khác hẳn đổ chất base tan nhiều.',
                  'Because pH rises slowly and stops, fish adapt—unlike adding a very soluble base.')
              },
              {
                svg: figChain('choice'),
                alt: q('Dùng san hô vụn bán sẵn hoặc vỏ sò nghiền và hỏi người bán hợp loài cá.', 'Use store-bought crushed coral or crushed shells and ask about each fish species.'),
                text: q('Dùng san hô vụn bán sẵn hay vỏ sò nghiền, không lượm biển; hỏi người bán hợp loài cá.',
                  'Use store-bought coral or crushed shells, never wild coral; ask what each fish needs.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Với san hô vụn trong hộp lọc, pH hồ thường lên tới chừng 7,6 tới 7,9 rồi gần như đứng lại; một túi dùng được chừng 3 tới 6 tháng.',
              'With crushed coral in the filter, tank pH usually climbs to ~7.6–7.9 and levels off; one bag lasts about 3 to 6 months.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.tank(56, 22, 134, 90) + D.phScale(214, 58, 138, 6.0), 134), alt: q('Nước hồ trong veo vẫn có thể có acid không màu làm pH thấp.', 'Clear tank water can still hold colourless acid with low pH.') },
            text: q('Hiểu nhầm: nước trong veo thì không chua. Sự thật: acid tan trong nước không có màu, phải đo pH mới biết.',
              'Myth: crystal-clear water is never acidic. Fact: dissolved acid is colourless; only measuring pH tells.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.coralBag(86, 66, 0.9) + D.coralBag(148, 66, 0.9) + D.phScale(214, 58, 138, 7.8), 134), alt: q('Thêm nhiều san hô hơn thì pH vẫn dừng gần 8.', 'Adding extra coral still stops pH near 8.') },
            text: q('Hiểu nhầm: bỏ san hô càng nhiều thì pH càng lên hoài. Sự thật: gần tới 8 thì san hô gần như ngừng tan.',
              'Myth: more coral keeps pushing pH up forever. Fact: near pH 8, crushed coral nearly stops dissolving.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Hồ cá có máy chạy điện: đừng tự thò tay vô. Thấy người bị điện giật: đừng chạm, kêu người lớn ngắt điện, gọi 115 hoặc 113.',
              'Fish tanks have electric gear: never reach in. If someone gets shocked: never touch them, get an adult to cut power, call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về phản ứng của CaCO₃, tính gam san hô theo phương trình và chọn túi vật liệu lọc từ bảng.',
          'Practise 6 tasks on CaCO₃ reactions, computing coral mass by equation, and picking a filter bag from a table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử quanh hồ cá cảnh và trò tung xúc xắc mô phỏng pH trên giấy.',
          'Apply ideas to three made-up aquarium cases and a safe paper dice model of pH at home.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (làm trên giấy, KHÔNG đụng vô hồ cá, KHÔNG dùng hoá chất): kẻ thang pH từ 5 tới 9, đặt một hạt đậu ở số 7. Tung xúc xắc 20 lượt. Lượt không san hô: ra số nào cũng lùi nửa ô, tới 5 thì dừng. Lượt có san hô: ra 1, 2, 3 thì lùi nửa ô; ra 4, 5, 6 thì tiến nửa ô, nhưng đang ở 8 thì đứng yên. Ghi pH sau mỗi 5 lượt vô bảng; viết 2 câu: hai hồ khác nhau ra sao, và vì sao hồ có san hô không vượt quá 8.',
          'Home task (on paper, NEVER touch a fish tank or chemicals): draw a pH scale from 5 to 9 and place a bean at 7. Roll a die 20 turns. Without coral: every roll moves back half a step, stopping at 5. With coral: 1, 2, 3 move back half a step; 4, 5, 6 move forward half a step, but stay put at 8. Log pH every 5 turns in a table; write 2 sentences on how the two tanks differ and why the coral tank never passes 8.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('acid'),
            alt: q('Giọt acid màu hồng đậm làm nước hồ chua dần.', 'Deep pink acid drop lowering tank pH.'),
            text: q('Vi khuẩn lọc đổi chất thải sinh acid làm pH tụt dần.',
              'Filter bacteria process waste and make acid, lowering pH.')
          },
          {
            svg: kpSvg('coral'),
            alt: q('Túi lưới đựng mẩu san hô vụn chứa CaCO₃.', 'Mesh bag holding CaCO₃ crushed coral.'),
            text: q('CaCO₃ trong san hô phản ứng với acid tạo muối, nước, CO₂.',
              'CaCO₃ in coral reacts with acid into salt, water, CO₂.')
          },
          {
            svg: kpSvg('ph'),
            alt: q('Thang pH dừng gần mức 8.', 'pH scale stopping near 8.'),
            text: q('Gần pH 8 thì CaCO₃ gần như ngừng tan nên pH đứng lại.',
              'Near pH 8, CaCO₃ nearly stops dissolving so pH levels off.')
          }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: q('Ôn lại acid, base và cách đọc thang pH.',
              'Review acids, bases, and reading the pH scale.')
          },
          {
            lesson: 'c8-salts',
            note: q('Ôn lại muối carbonate, tính tan và phản ứng với acid.',
              'Review carbonate salts, solubility, and acid reactions.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8sh-r1',
            front: q('Vì sao nước hồ cá nhìn trong veo mà pH vẫn tụt dần?',
              'Why can crystal-clear fish-tank water still drop in pH?'),
            back: q('Vi khuẩn lọc đổi chất thải của cá và sinh ra acid không màu tan trong nước, làm pH tụt dần.',
              'Filter bacteria process fish waste and release colourless acid into water, lowering pH.')
          },
          {
            id: 'c8sh-r2',
            front: q('Chất chính trong san hô vụn là gì và nó phản ứng với acid tạo gì?',
              'What is the main substance in crushed coral and what does it form with acid?'),
            back: q('Phần lớn là calcium carbonate (CaCO₃); gặp acid tạo muối tan, nước và khí CO₂.',
              'Mostly calcium carbonate (CaCO₃); with acid it forms soluble salt, water, and CO₂ gas.')
          },
          {
            id: 'c8sh-r3',
            front: q('Vì sao bỏ san hô vụn thì pH lên chậm rồi thường dừng lại gần 8?',
              'Why does crushed coral raise pH slowly and usually stop near 8?'),
            back: q('Vì CaCO₃ gần như không tan trong nước không chua, nên tới chừng 7,6–7,9 thì gần như ngừng tan.',
              'Because CaCO₃ barely dissolves in non-acidic water, so around 7.6–7.9 it nearly stops.')
          },
          {
            id: 'c8sh-r4',
            front: q('Một túi san hô vụn dùng được cỡ bao lâu và có phải hồ cá nào cũng cần không?',
              'About how long does one coral bag last and does every fish tank need one?'),
            back: q('Một túi thường dùng 3–6 tháng; không phải hồ nào cũng cần vì có loài cá thích nước hơi chua, phải hỏi người bán.',
              'One bag usually lasts 3–6 months; not every tank needs it since some fish prefer slightly acidic water—ask the seller.')
          },
          {
            id: 'c8sh-r5',
            front: q('Quy tắc an toàn điện quanh hồ cá cảnh là gì?',
              'What is the electrical safety rule around a fish tank?'),
            back: q('Hồ cá có máy chạy điện: đừng tự thò tay vô. Thấy người bị điện giật: đừng chạm, kêu người lớn ngắt điện, gọi 115 hoặc 113.',
              'Fish tanks have electric gear: never reach in. If someone gets shocked: never touch them, get an adult to cut power, call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
