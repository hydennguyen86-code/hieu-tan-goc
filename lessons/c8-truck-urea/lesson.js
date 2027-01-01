/* Lesson c8-truck-urea (version 1): Xe tải đời mới: sao có thêm bình nắp xanh để phun vô khói?
 * Khoa học tự nhiên 8 — Mở rộng (Phản ứng hoá học).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Bauly Chemicals, Complete AdBlue Guide (bauly.com.au/wp-content/uploads/2026/02/Bauly_Chemicals_Complete_AdBlue_Guide.pdf) [trích]:
 *   dung dịch gồm 32,5% urea và 67,5% nước tinh khiết; ống xả nóng đổi urea thành NH₃ và CO₂;
 *   4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O; lượng dùng chừng 3 tới 6% lượng dầu.
 * - TotalEnergies, AdBlue FAQs (lubricants.totalenergies.com/business/distributorreseller/products/adbluer-faqs) [trích]:
 *   giúp giảm đáng kể khí NOx (khoảng 85%); dung dịch đông ở −11 °C.
 * - DEUTZ, Technical Circular 0199-99-01164 (deutz.com/fileadmin/contents/global/parts_service/service/betriebsstoffe/TR019999011644.pdf) [trích]:
 *   đổ lộn bình gây hư hệ thống; cất ở 25 tới 30 °C giữ được ít nhất 12 tháng; để lâu chỗ nóng dễ có mùi khai nhẹ.
 * - AN TOÀN: phiếu an toàn CleanAirBlue SDS (cleanairblue.com/wp-content/uploads/CleanAirBlue%C2%AE-AdBlue%C2%AE-SDS-4303.pdf) [trích]:
 *   dính mắt rửa nước sạch ít nhất 15 phút. Số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg).
 * - Số liệu trong các câu hỏi, bảng 4 can dung dịch và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|tấn|lít|L|%|°C|phút|giờ|tháng|năm|lần|lượt|miếng|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|tons?|litres?|liters?|L|%|°C|minutes?|min|hours?|hr|months?|mo|years?|yr|times?|runs?|pieces?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['c8-truck-urea/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.truck(28, 72, 1.15) +
      D.dieselTank(36, 134, 62, 20) +
      D.ureaTank(114, 128, 28, 28, 0.72) +
      D.path('M200,18 V192', '#cbd5e1', 2) +
      D.exhaustPipe(222, 92, 152, 28) +
      D.sprayDrop(272, 74, 1.0) + D.sprayDrop(292, 78, 0.9) +
      D.ceramicCore(312, 82, 42, 48) +
      t(100, 32, '2 bình riêng', 'Two tanks', { size: 22, weight: 700, fill: BLUE }) +
      t(300, 32, 'Phun khói ?', 'Into exhaust ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 200),
      alt: q('Xe tải có hai bình: bình dầu xám và bình trắng nắp xanh phun dung dịch vô ống xả.',
        'Truck with two tanks: gray diesel tank and white blue-capped tank spraying into exhaust.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'urea') {
      b = D.ureaTank(24, 66, 48, 60, 0.72) +
        arr(84, 96, 126, 96, ORANGE) +
        D.sprayDrop(154, 92, 1.1) +
        arr(180, 96, 218, 96, ORANGE) +
        D.atom(252, 92, 'N', 20) + D.atom(302, 70, 'H', 20) +
        D.atom(346, 92, 'H', 20) + D.atom(302, 114, 'H', 20) +
        t(200, 166, 'Urea → khí NH₃', 'Urea → NH₃ gas', { size: 22, weight: 700, fill: BLUE });
      return card(b, 200);
    }
    b = D.atom(44, 88, 'N', 20) + D.atom(88, 88, 'O', 20) +
      arr(118, 88, 152, 88, ORANGE) +
      D.ceramicCore(162, 56, 68, 64) +
      arr(240, 88, 274, 88, GREEN) +
      D.atom(306, 70, 'N', 20) + D.atom(352, 70, 'N', 20) +
      D.atom(286, 114, 'H', 20) + D.atom(329, 114, 'O', 20) + D.atom(372, 114, 'H', 20) +
      t(200, 166, 'NO + NH₃ → N₂ + H₂O', 'NO + NH₃ → N₂ + H₂O', { size: 22, weight: 700, fill: GREEN });
    return card(b, 200);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, '32,5% urea, 67,5% nước', '32.5% urea, 67.5% water', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, '100 L dầu: 3–5 L hỗn hợp', '100 L diesel: 3–5 L mix', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Hai con số thật: dung dịch có 32,5% urea và 67,5% nước tinh khiết; cứ 100 lít dầu dùng chừng 3 tới 5 lít dung dịch.',
        'Two real numbers: 32.5% urea with 67.5% pure water; about 3 to 5 L per 100 L of diesel.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.rect(20, 44, 170, 82, '#e2e8f0', LINE, 1.8, 8) +
        t(105, 76, 'Xe X: đi xa', 'X: long run', { size: 22, weight: 700, fill: BLUE }) +
        D.rect(210, 44, 170, 82, '#fee2e2', RED, 1.8, 8) +
        t(295, 76, 'Xe Y: 3 ph', 'Y: 3 min', { size: 22, weight: 700, fill: RED }) +
        t(200, 160, 'Sao Y dư NO ?', 'Why more NO ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Xe X chạy đường dài, xe Y chạy 3 phút rồi tắt máy; hỏi sao khói Y còn nhiều NO hơn.', 'Truck X runs far, truck Y runs 3 minutes then stops; asking why Y has more NO.') };
    }
    if (kind === 'c2') {
      b = D.truck(28, 66, 0.95) +
        arr(148, 88, 192, 88, SLATE) +
        D.rect(204, 48, 172, 82, '#eff6ff', null, 0, 10) +
        t(290, 82, 'Thử 10 lượt', '10 test runs', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 166, 'Cách nào chắc ?', 'Best test ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Chọn cách thử công bằng để xem NO giảm nhờ urea hay nhờ phun nước.', 'Choosing a fair test to separate urea effect from water cooling.') };
    }
    if (kind === 'p1') {
      b = D.exhaustPipe(24, 68, 118, 34) +
        D.sprayDrop(92, 54, 1.0) +
        arr(156, 85, 214, 85, ORANGE) +
        t(300, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 160, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 194), alt: q('Phản ứng đổi khí hại thành chất ít hại trước khi thải ra ngoài.', 'Reacting a harmful gas into a safer form before release.') };
    }
    if (kind === 'p2') {
      b = D.dieselTank(30, 74, 108, 42) +
        D.ureaTank(154, 58, 42, 58, 0.72) +
        t(294, 68, 'Đổ chung ?', 'Mix tanks ?', { size: 22, weight: 700, fill: INK }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Hỏi việc đổ chung dung dịch urea vào bình dầu diesel sai ở đâu.', 'Asking what is wrong with pouring urea solution into the diesel tank.') };
    }
    if (kind === 'p3') {
      b = D.exhaustPipe(28, 76, 174, 34) +
        D.sprayDrop(84, 56, 1.0) + D.sprayDrop(108, 52, 1.0) + D.sprayDrop(132, 56, 1.0) +
        t(304, 68, 'Phun gấp 3', '3× spray', { size: 22, weight: 700, fill: BLUE }) +
        t(304, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 190), alt: q('Bộ phun hỏng phun gấp ba mức cần thiết.', 'Faulty injector sprays three times the needed amount.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 56, '120 g NO', '120 g NO', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, '→ H₂O ?', '→ H₂O ?', { size: 22, weight: 700, fill: BLUE }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 56, 'Bao nhiêu?', 'How much?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? g', '? g', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('120 g NO phản ứng hết thì tạo thành bao nhiêu gam nước?', 'How many grams of water form from 120 g of NO?') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp đúng thứ tự phản ứng trong ống xả.', 'Five empty numbered boxes 1 to 5 for ordering exhaust steps.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '32,4', '19'],
        ['B', '27,5', '2'],
        ['C', '32,7', '5'],
        ['D', '36,1', '14']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Can?', 'Jug?', { size: 22, weight: 800, fill: INK }) +
        t(178, 34, 'Nồng độ (%)', 'Urea (%)', { size: 22, weight: 800, fill: INK }) +
        t(324, 34, 'Tháng', 'Months', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 68;
        b += '<g class="can-row">' +
          D.path('M12,' + (y + 64) + ' H388', '#cbd5e1', 1.5) +
          t(62, y + 40, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          t(178, y + 28, r[1], r[1].replace(',', '.'), { size: 22, weight: 700, fill: INK }) +
          '<text x="324" y="' + (y + 40) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 356), alt: q('Bảng 4 can dung dịch A, B, C, D với nồng độ urea và số tháng đã cất.', 'Table of 4 cans A, B, C, D showing urea % and storage months.') };
    }
    if (kind === 'a1') {
      b = D.ureaTank(38, 48, 56, 76, 0.85) +
        D.rect(116, 52, 86, 68, '#fee2e2', RED, 2, 8) +
        t(159, 80, 'Đèn !', 'Warn !', { size: 22, weight: 700, fill: RED }) +
        t(294, 68, 'Can rẻ mới', 'Cheap can', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Đổ can rẻ ngoài đường làm đèn báo khói sáng dù bình đầy.', 'Cheap roadside can triggers exhaust warning while tank is full.') };
    }
    if (kind === 'a2') {
      b = D.ceramicCore(30, 56, 102, 54) +
        t(81, 146, 'Lõi X', 'Core X', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.ceramicCore(266, 56, 102, 54) +
        t(317, 146, 'Lõi Y', 'Core Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh lõi gốm loại X và lõi gốm loại Y.', 'Comparing ceramic cores X and Y.') };
    }
    /* a3 */
    b = D.ureaTank(44, 46, 74, 92, 0.8) +
      t(290, 68, 'Trong như nước', 'Clear liquid', { size: 22, weight: 700, fill: INK }) +
      t(290, 142, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Can dung dịch trong veo trong nhà xe, em họ định mở nắp.', 'Clear tank in the garage while a younger cousin wants to open it.') };
  }

  function figSummary() {
    var b = D.dieselTank(16, 74, 72, 28) +
      t(52, 146, 'Dầu', 'Diesel', { size: 22, weight: 700, fill: INK }) +
      arr(94, 88, 122, 88, ORANGE) +
      D.ureaTank(130, 56, 44, 56, 0.72) +
      D.ceramicCore(188, 56, 60, 56) +
      t(192, 146, 'Ống xả nóng', 'Hot exhaust', { size: 22, weight: 700, fill: ORANGE }) +
      arr(258, 88, 286, 88, GREEN) +
      D.atom(316, 84, 'N', 20) + D.atom(360, 84, 'N', 20) +
      t(338, 146, 'N₂, H₂O', 'N₂, H₂O', { size: 22, weight: 700, fill: GREEN });
    return {
      svg: card(b, 192),
      alt: q('Tóm tắt: dung dịch urea phun vô ống xả nóng để NO phản ứng thành N₂ và hơi nước.',
        'Summary: urea solution sprays into hot exhaust to convert NO into N₂ and water vapour.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'tank' ? D.ureaTank(30, 16, 36, 42, 0.72)
      : kind === 'core' ? D.ceramicCore(18, 14, 60, 40)
      : D.atom(26, 34, 'N', 20) + D.atom(70, 34, 'N', 20);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'c8hy-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử hai xe giống nhau, bình xanh đều đầy. Xe X chạy xa cả buổi; xe Y cứ chạy 3 phút rồi tắt nguội. Sao khói xe Y dư NO hơn?',
      'Suppose two identical trucks have full blue tanks. Truck X drives far; truck Y runs 3 minutes then cools off. Why does Y emit more NO?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Xe Y chạy ít nên dung dịch để lâu bị đặc, phun không ra.',
          'Y runs little so the solution thickened and cannot spray.'),
        correct: false,
        feedback: q('Đề nói hai xe đều mới châm đầy bình như nhau mà?',
          'Both trucks have identical full tanks—could it thicken in one short trip?')
      },
      {
        text: q('Xe Y chạy gần nên máy hút vô ít không khí, dầu cháy không hết.', 'Y goes only a short way, so its engine takes in too little air.'),
        correct: false,
        feedback: q('Xe chạy gần hay chạy xa thì máy vẫn hút không khí như nhau phải không?', 'Does an engine draw in air in the same way on a short trip and a long one?')
      },
      {
        text: q('Ống xả xe Y chưa kịp nóng nên urea chưa đổi thành NH₃.',
          'Y exhaust stays too cool for urea to turn into NH₃.'),
        correct: true,
        feedback: q('Ống xả cần đủ nóng để nước bay hơi và urea đổi thành NH₃.',
          'The exhaust must be hot enough for urea to change into NH₃.')
      },
      {
        text: q('Xe Y tắt máy nhiều nên lõi gốm mòn hết chất xúc tác.', 'Y stops often, so its core loses the catalyst.'),
        correct: false,
        feedback: q('Đề nói hai xe giống nhau; vậy lõi gốm của xe Y có cũ hơn không?', 'The two trucks are alike, so is the core in Y any older?')
      }
    ],
    explain: q('Khi chạy quãng ngắn rồi tắt máy, ống xả xe Y chưa đủ nóng nên urea chưa đổi thành NH₃ để phản ứng với NO.',
      'Short cold runs keep Y exhaust too cool for urea to form NH₃ and react with NO.')
  };

  var Q_C2 = {
    id: 'c8hy-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử kĩ sư muốn biết NO giảm là nhờ urea hay chỉ nhờ phun nước làm nguội khói. Cách thử nào chắc nhất?',
      'Suppose engineers test whether NO drops from urea or just water cooling. Which test is most reliable?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('Một xe chạy 10 lượt cùng tốc độ, xen kẽ 5 urea và 5 nước cùng lượng.', 'One truck, 10 equal runs, taking turns: 5 with urea, 5 with water.'),
        correct: true,
        feedback: q('Cùng xe, cùng tốc độ, xen kẽ cùng lượng giúp tách riêng tác dụng của urea.',
          'Same truck, speed, and volume alternating isolates urea from water cooling.')
      },
      {
        text: q('Cho xe phun dung dịch urea cả 10 lượt liên tiếp rồi đo NO.',
          'Spray urea solution for all 10 straight runs and measure NO.'),
        correct: false,
        feedback: q('Không có lượt phun nước để đối chiếu thì sao biết có phải do nước?',
          'Without water runs to compare, how do you know water did not do it?')
      },
      {
        text: q('Phun urea ở xe mới 5 lượt rồi phun nước ở xe cũ 5 lượt để so.',
          'Run 5 urea tests on a new truck and 5 water tests on an old truck.'),
        correct: false,
        feedback: q('Khác xe cũ mới thì máy đã khác nhau rồi, còn công bằng không?',
          'Different trucks already behave differently—is that comparison fair?')
      },
      {
        text: q('Hỏi tài xế xem có thấy khói bớt mùi khó chịu hay không.',
          'Ask the driver whether the exhaust smells any better.'),
        correct: false,
        feedback: q('Cảm giác mùi có đo được chính xác lượng khí NO hay tách được nguyên nhân?',
          'Can smell alone measure exact NO levels or separate causes?')
      }
    ],
    explain: q('Phép thử công bằng giữ cùng một xe, tốc độ và lượng phun, xen kẽ 5 lượt urea với 5 lượt nước tinh khiết rồi đo NO.',
      'A fair test keeps one truck, speed, and volume, alternating 5 urea and 5 pure-water runs.')
  };

  var Q_P1 = {
    id: 'c8hy-p1', type: 'mcq', kind: 'connect',
    prompt: q('Cho chất hại phản ứng với một chất khác để đổi thành chất ít hại trước khi thải ra. Chuyện nào cùng cách đó?',
      'Reacting a harmful substance into a safer one before release. Which example matches?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Xây ống khói cao hơn hẳn để gió thổi khói bay đi thật xa nhà dân.', 'Build taller chimneys so wind carries the smoke far from homes.'),
        correct: false,
        feedback: q('Xây ống cao có làm chất hại đổi thành chất khác không?',
          'Does a taller chimney chemically change the harmful gas?')
      },
      {
        text: q('Nhà máy điện phun sữa vôi vô khói giữ SO₂ thành chất rắn.', 'Power plants spray lime milk into smoke to turn SO₂ into a solid.'),
        correct: true,
        feedback: q('Sữa vôi phản ứng với SO₂ để giữ lại trước khi khói thoát ra.',
          'Lime milk reacts with SO₂ to capture it before exhaust escapes.')
      },
      {
        text: q('Đeo khẩu trang vải ra đường để giảm hít phải bụi mịn.',
          'Wear a cloth mask outdoors to breathe in less fine dust.'),
        correct: false,
        feedback: q('Bụi bị khẩu trang chặn lại có đổi thành chất khác không?', 'Does dust caught by a mask turn into another substance?')
      },
      {
        text: q('Tưới nước lên đường đất để bụi đỡ bay lên không khí.',
          'Spray water on dirt roads so less dust lifts into the air.'),
        correct: false,
        feedback: q('Bụi ướt nằm lại trên đường có thành chất khác không?', 'Does wet dust lying on the road become another substance?')
      }
    ],
    explain: q('Phun sữa vôi giữ SO₂ trong khói nhà máy điện cũng là dùng phản ứng hoá học để đổi chất hại trước khi thải ra.',
      'Spraying lime milk to capture SO₂ uses the same idea: reacting a pollutant before release.')
  };

  var Q_P2 = {
    id: 'c8hy-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Phúc bảo: “Đổ luôn nước này vô bình dầu thì dầu cháy sạch, khỏi cần hai bình.” Phúc nhầm ở đâu?',
      'Phuc says: "Pour this liquid straight into the diesel tank so it burns clean with one tank." Where is he wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Hai bình chỉ để tài xế dễ canh mức, đổ chung thì công dụng vẫn y vậy.', 'Two tanks only make the levels easy to read; mixed, they work the same.'),
        correct: false,
        feedback: q('Dung dịch này cần gặp khói nóng ở đâu: trong bình dầu hay trong ống xả?', 'Where does this liquid need to meet hot exhaust: in the fuel tank or the pipe?')
      },
      {
        text: q('Dung dịch này cháy mạnh hơn dầu, nên đổ chung thì máy nóng quá mức.', 'This liquid burns harder than diesel, so mixing would overheat the engine.'),
        correct: false,
        feedback: q('Hơn một nửa dung dịch này là nước; nó có cháy được không?', 'More than half of this liquid is water, so can it burn?')
      },
      {
        text: q('Dung dịch này nhẹ hơn dầu nên nổi lên trên, máy không hút tới được.', 'This liquid is lighter than diesel, so it floats out of reach of the pump.'),
        correct: false,
        feedback: q('Bài có nói chỗ làm việc của dung dịch là bình dầu không?', 'Did the lesson say the fuel tank is where this liquid does its job?')
      },
      {
        text: q('Nó phải phun vô ống xả nóng sau khi cháy; đổ vô dầu sẽ hư máy.',
          'Sprays into hot exhaust; in diesel it harms the engine.'),
        correct: true,
        feedback: q('Dung dịch urea không phải nhiên liệu và không được đổ vào bình dầu.',
          'Urea solution is not fuel and damages the engine if poured into diesel.')
      }
    ],
    explain: q('Dung dịch urea chỉ phun vào ống xả nóng sau khi dầu cháy xong; đổ vào bình dầu sẽ làm hư máy.',
      'Urea solution goes only into hot exhaust after combustion; mixing with diesel harms the engine.')
  };

  var Q_P3 = {
    id: 'c8hy-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử bộ phun bị hỏng nên phun dung dịch nhiều gấp 3 mức cần thiết. Chuyện gì dễ xảy ra?',
      'Suppose a faulty injector sprays 3 times the needed amount of urea solution. What is likely to happen?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('NO hết rồi nhưng NH₃ dư thoát ra có mùi khai, tốn dung dịch.',
          'NO runs out, leaving extra NH₃ with sharp smell and waste.'),
        correct: true,
        feedback: q('Phun thừa thì phần NH₃ không có NO để ghép sẽ thoát ra và rất tốn.',
          'Over-spraying leaves unreacted NH₃ escaping with a sharp smell and wastes liquid.')
      },
      {
        text: q('Xe chạy bốc hơn hẳn vì có thêm nhiều nhiên liệu phun vô.',
          'The truck gains extra power from the extra fuel sprayed.'),
        correct: false,
        feedback: q('Dung dịch này có phải nhiên liệu giúp động cơ đốt cháy sinh công không?',
          'Is this solution a fuel that burns to power the engine?')
      },
      {
        text: q('Phun nhiều thì khói chỉ nguội đi, lượng NO thoát ra không đổi gì hết.', 'More spray only cools the smoke; the NO let out stays just the same.'),
        correct: false,
        feedback: q('Phần dung dịch thừa đổi thành NH₃ rồi thì đi đâu?', 'Once the extra liquid becomes NH₃, where does it go?')
      },
      {
        text: q('NO giảm thêm 3 lần nữa nên khói gần như sạch hết mọi khí.', 'NO drops 3 times further, so the smoke is nearly free of any gas.'),
        correct: false,
        feedback: q('NO đã phản ứng hết rồi thì lấy gì để giảm thêm nữa?', 'Once all the NO has reacted, what is left to cut down?')
      }
    ],
    explain: q('Phun gấp 3 mức cần thì NO đã phản ứng hết, phần NH₃ dư thoát ra có mùi khai và làm hao dung dịch.',
      'Spraying 3 times too much exhausts all NO, letting excess NH₃ escape with a sharp odour.')
  };

  var Q_P4 = {
    id: 'c8hy-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử có 120 g NO phản ứng hết theo 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O. Cho NO = 30 g/mol, H₂O = 18 g/mol. Có bao nhiêu gam nước tạo thành?',
      'Suppose 120 g of NO react completely via 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O (NO = 30 g/mol, H₂O = 18 g/mol). How many grams of water form?'),
    figure: figQ('p4'),
    answer: 108, tolerance: 0,
    unit: q('g', 'g'),
    commonErrors: [
      {
        value: 72,
        feedback: q('Con xem lại hệ số của NO và H₂O trong phương trình: hai số đó có bằng nhau không?', 'Look at the numbers before NO and H₂O in the equation: are they equal?')
      },
      {
        value: 6,
        feedback: q('Đây là số mol nước. Đề hỏi bao nhiêu gam thì con còn bước nào nữa?', 'That is moles of water. The question asks for grams, so which step is left?')
      },
      {
        value: 120,
        feedback: q('Đó là khối lượng NO ban đầu. Nước tạo thành có nhất thiết nặng bằng NO không?', 'That is the starting mass of NO. Must the water weigh the same as the NO?')
      }
    ],
    wrongFeedback: q('Con tìm số mol NO trước, rồi nhìn hệ số trong phương trình để tìm số mol nước được không?', 'Can you find the moles of NO first, then use the equation to get moles of water?'),
    hint: q('Tính số mol NO từ khối lượng đã cho, suy ra số mol H₂O theo phương trình rồi nhân khối lượng mol H₂O?',
      'Find moles of NO from mass, get moles of H₂O from the equation, then multiply by molar mass?'),
    explain: q('Số mol NO: 120 : 30 = 4 mol. Số mol H₂O: 4 × 6 : 4 = 6 mol. Khối lượng H₂O: 6 × 18 = 108 g.',
      'Moles NO: 120 / 30 = 4 mol. Moles H₂O: 4 × 6 / 4 = 6 mol. Mass H₂O: 6 × 18 = 108 g.')
  };

  var Q_P5 = {
    id: 'c8hy-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng theo đúng thứ tự từ lúc dầu cháy tới khi khí N₂ và hơi nước thoát ra.',
      'Order the 5 steps from diesel burning to N₂ and water vapour leaving.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Dầu cháy trong máy sinh ra khói có NO', 'Diesel burns in the engine creating exhaust with NO') },
      { id: 'o2', text: q('Dung dịch urea được phun vô ống xả nóng', 'Urea solution sprays into the hot exhaust') },
      { id: 'o3', text: q('Urea đổi thành khí ammonia khi gặp nóng', 'Urea turns into ammonia gas in the heat') },
      { id: 'o4', text: q('NO gặp ammonia trên lõi gốm có chất xúc tác', 'NO meets ammonia on the catalyst ceramic core') },
      { id: 'o5', text: q('Khí nitrogen và hơi nước đi ra khỏi ống', 'Nitrogen gas and water vapour exit the pipe') }
    ],
    wrongFeedback: q('Chưa đúng thứ tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Dầu cháy → phun vô ống xả nóng → urea thành NH₃ → phản ứng trên lõi gốm → N₂ và hơi nước ra ngoài.',
      'Burn diesel → spray hot pipe → form NH₃ → react on core → N₂ and water leave.')
  };

  var Q_P6 = {
    id: 'c8hy-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 can dung dịch (27,5 tới 36,1%, đã cất 2 tới 19 tháng). Xe cần 32 tới 33% và cất nhiều nhất 12 tháng. Chọn can nào?',
      'Suppose a table lists 4 cans (27.5 to 36.1%, stored 2 to 19 months). The truck needs 32 to 33% and at most 12 months. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Can A vì nồng độ urea nằm đúng khoảng cần dùng (32,4%).',
          'Can A because urea % fits inside the range (32.4%).'),
        correct: false,
        feedback: q('Con xem cột số tháng: can A còn trong hạn xe cần không?', 'Check the months column: is can A still within the limit?')
      },
      {
        text: q('Can B vì mới cất 2 tháng, rất mới so với các can khác.',
          'Can B because it is only 2 months old, the freshest can.'),
        correct: false,
        feedback: q('Con xem cột nồng độ: can B có nằm trong khoảng xe cần không?', 'Check the strength column: is can B inside the range needed?')
      },
      {
        text: q('Can C vì đạt cả nồng độ 32,7% lẫn hạn cất mới 5 tháng.',
          'Can C because it meets 32.7% urea and only 5 months old.'),
        correct: true,
        feedback: q('Can C đạt cả hai điều kiện: nồng độ nằm giữa 32 và 33%, cất chưa tới 12 tháng.', 'Can C meets both needs: its strength is between 32 and 33% and it is under 12 months old.')
      },
      {
        text: q('Can D vì nồng độ cao nhất bảng giúp phản ứng mạnh hơn.',
          'Can D because the highest % gives a stronger reaction.'),
        correct: false,
        feedback: q('Con so từng cột của can D với hai điều xe cần?', 'How does each column of can D compare with the two needs?')
      }
    ],
    explain: q('Chỉ can C đạt cả hai: 32,7% nằm giữa 32 và 33%, và mới cất 5 tháng, không quá 12 tháng.', 'Only can C meets both: 32.7% lies between 32 and 33%, and 5 months is not over 12.')
  };

  var Q_A1 = {
    id: 'c8hy-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử xe chạy ổn cả năm; từ hôm châm can rẻ ngoài đường thì đèn báo khói sáng hoài dù bình đầy. Nghi gì và kiểm sao?',
      'Suppose a truck ran well all year; after using a cheap roadside can, the exhaust light stays on though full. What do mechanics suspect and check?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi ống xả bị nguội vì trời mưa; đợi bữa nắng rồi chạy lại coi đèn.', 'Suspect rain cooled the exhaust; wait for sun, then drive and watch the light.'),
        correct: false,
        feedback: q('Cả năm trước chắc cũng có ngày mưa; lúc đó đèn có sáng không?', 'There were rainy days last year too, so did the light come on then?')
      },
      {
        text: q('Nghi can rẻ pha loãng ít urea; lấy mẫu đo nồng độ mỗi mẫu 3 lần.',
          'Suspect dilution; test urea % 3 times on each sample.'),
        correct: true,
        feedback: q('So mẫu bình xe với can chính hãng cùng máy đo 3 lần sẽ kiểm tra chắc chắn.',
          'Testing tank sample vs genuine can 3 times on one meter checks dilution reliably.')
      },
      {
        text: q('Nghi bóng đèn báo bị hư; thay bóng mới rồi khỏi kiểm gì thêm nữa.', 'Suspect a faulty warning bulb; fit a new one and check nothing else.'),
        correct: false,
        feedback: q('Đèn sáng đúng từ hôm nào, và hôm đó xe có gì khác?', 'Since which day has the light been on, and what changed that day?')
      },
      {
        text: q('Nghi lõi gốm đã mòn; thay lõi khác liền mà khỏi đo gì.', 'Suspect a worn core; replace it at once, no measuring.'),
        correct: false,
        feedback: q('Lõi mòn từ từ hay hư ngay hôm châm can? Chưa đo thì biết chắc không?', 'Would a core wear out on the very day of the refill? Can you be sure without measuring?')
      }
    ],
    explain: q('Khi xe bình thường rồi báo lỗi ngay sau khi đổ can rẻ, thợ nghi can bị pha loãng và lấy mẫu đo nồng độ 3 lần bằng cùng một máy so với can chính hãng.',
      'A warning right after a cheap refill points to dilution; mechanics test tank and genuine samples 3 times on the same meter.')
  };

  var Q_A2 = {
    id: 'c8hy-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử xưởng muốn biết lõi gốm X hay Y làm giảm NO tốt hơn. Cách so nào công bằng nhất?',
      'Suppose a workshop wants to compare ceramic core X vs Y for cutting NO. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Thử lõi X trên xe mới chạy chậm và lõi Y trên xe cũ chạy nhanh.',
          'Test core X on a slow new truck and core Y on a fast old truck.'),
        correct: false,
        feedback: q('Đổi cả xe lẫn tốc độ thì sao biết NO giảm nhờ lõi X hay Y?',
          'Changing truck and speed mixes too many variables to judge the core.')
      },
      {
        text: q('Chỉ thử lõi X một chuyến rồi hỏi thợ nhìn khói đoán xem loại nào tốt.',
          'Run core X once and ask mechanics to guess by looking at smoke.'),
        correct: false,
        feedback: q('Không đo cả lõi Y và không dùng máy đo thì sao so sánh công bằng?',
          'Without testing core Y and measuring NO, how can you compare fairly?')
      },
      {
        text: q('Chạy lõi X với bình urea đầy và lõi Y với bình sắp cạn để thử.',
          'Test core X with a full tank and core Y with a nearly empty tank.'),
        correct: false,
        feedback: q('Khác lượng dung dịch thì lõi gốm không được so trên cùng điều kiện.',
          'Different liquid levels ruin the fair comparison between cores.')
      },
      {
        text: q('Cùng xe, tốc độ, lượng phun; mỗi lõi 5 lượt xen kẽ, đo NO trước sau.', 'Same truck, speed and spray; 5 alternating runs each, testing NO.'),
        correct: true,
        feedback: q('Giữ nguyên xe, tốc độ và lượng phun với 5 lượt xen kẽ giúp so rất công bằng.',
          'Holding truck, speed, and spray steady across 5 alternating runs gives a fair test.')
      }
    ],
    explain: q('Phép thử công bằng chỉ thay lõi X và Y, giữ nguyên xe, tốc độ và lượng dung dịch, chạy 5 lượt xen kẽ và đo NO trước sau lõi.',
      'A fair test changes only core X vs Y while fixing truck, speed, and spray across 5 alternating runs.')
  };

  var Q_A3 = {
    id: 'c8hy-a3', type: 'open', kind: 'explain',
    prompt: q('Em họ thấy can dung dịch trong veo trong nhà xe, tưởng nước uống nên định mở nắp. Con nói gì và làm gì?',
      'Your younger cousin sees the clear solution tank in the garage, thinks it is drinking water, and tries to open it. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Kêu em dừng lại ngay, đừng chạm hay mở nắp can.',
        'Tell them to stop immediately and not touch or open the cap.'),
      q('Giải thích đây là hoá chất cho xe, nhìn trong như nước mà không uống được.',
        'Explain it is truck chemical—clear like water, not safe to drink.'),
      q('Nhờ người lớn cất can chỗ cao và rủ em vô nhà lấy nước uống.',
        'Ask an adult to store it high up and bring your cousin inside for water.')
    ],
    model: q('Khoan mở nha em! Can này nhìn trong như nước nhưng là hoá chất cho xe tải, không uống được đâu. Mình tránh ra xa rồi nhờ người lớn cất can lên chỗ cao, tụi mình vô nhà lấy nước uống nhé.', 'Stop, do not open it! It looks clear like water but it is a truck chemical and not safe to drink. Let us step back, ask an adult to put it up high, and go inside for real water.'),
    explain: q('Luôn giữ trẻ tránh xa can hoá chất xe cộ; nhờ người lớn cất giữ an toàn.',
      'Keep kids away from vehicle chemical containers and have adults store them safely.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'c8-truck-urea',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: sao xe tải đời mới có thêm bình nắp xanh để phun vô khói?',
      'Extension: why new diesel trucks carry a blue-capped tank to spray into exhaust.'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('sản phẩm', 'product'),
      q('chất xúc tác', 'catalyst'),
      q('phương trình hoá học', 'chemical equation'),
      q('mol', 'mol'),
      q('khối lượng mol', 'molar mass'),
      q('dung dịch', 'solution'),
      q('nồng độ phần trăm', 'percent concentration'),
      q('bảo toàn khối lượng', 'mass conservation')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'KỸ THUẬT XE', verified: '2027-01-01',
        title: q('Dung dịch urea làm sạch khói xe máy dầu', 'Urea solution for cleaner diesel exhaust (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=eIl0elC7tsw'
      },
      {
        kind: 'video', lang: 'en', source: 'Causal Mechanics', verified: '2027-01-01',
        title: q('Dung dịch urea trong xe máy dầu làm việc ra sao? (tiếng Anh)', 'How urea solution cuts diesel emissions'),
        url: 'https://www.youtube.com/watch?v=58qWAZcdiCY'
      }
    ],
    steps: {
      hook: {
        scenario: q('Cậu mới mua xe tải đời mới. Ở trạm xăng dầu, cậu đổ dầu vô một bình rồi lại châm nước trong veo vô bình nắp xanh. Con hỏi: cho máy uống hả cậu? Cậu cười: không, phun vô khói.',
          'Your uncle buys a new diesel truck. He fills diesel in one tank and clear liquid in a blue-capped tank. Is it for the engine? No—it sprays into the exhaust.'),
        prompt: q('Theo con, phun thứ nước trong veo đó vô khói để làm gì?',
          'What do you think spraying that clear liquid into exhaust does?'),
        figure: figHook(),
        options: [
          { text: q('Giúp làm mát thùng hàng phía sau khi xe chở nặng đường dài.', 'Cools down the cargo box behind on heavy trips.') },
          { text: q('Đổi khí NO hại thành N₂ và hơi nước ít hại hơn.', 'Turns harmful NO into N₂ and water vapour.') },
          { text: q('Làm ống xả bóng sáng hơn để bớt bám bụi đất dọc đường.', 'Polishes the exhaust pipe against road dust.') }
        ],
        answer: 1,
        reveal: q('Nước trong bình nắp xanh là dung dịch urea. Khi phun vào ống xả nóng, urea đổi thành khí NH₃ rồi phản ứng với NO trên lõi gốm xúc tác để giảm nhiều NO thoát ra.',
          'The blue-capped tank holds urea solution. In hot exhaust it turns into NH₃ and reacts with NO on a catalyst core, cutting NO levels sharply.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán lượng NO thoát ra và xếp từng thứ trong ống xả về đúng vai trò.',
          'Enter the lab with made-up cases to predict NO out and classify items inside the exhaust.'),
        widget: 'c8-truck-urea/lab',
        tasks: [
          {
            id: 'c8hy-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “NO thoát ra ít hơn hay nhiều hơn?”.',
              'Get 4 cases right on the first try in "Less or more NO out?".')
          },
          {
            id: 'c8hy-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Trong ống xả, nó là gì?”.',
              'Get 4 cases right on the first try in "What is it in the exhaust?".')
          },
          {
            id: 'c8hy-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: bình nắp xanh dùng để làm gì và sao không phải nhiên liệu?',
              'Tell an adult in one sentence: what the blue-capped tank does and why it is not fuel.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ dung dịch urea tới khí ammonia', 'From urea solution to ammonia gas'),
            items: [
              {
                svg: figChain('urea'),
                alt: q('Dung dịch urea phun vô ống xả nóng đổi thành NH₃.', 'Urea solution in hot exhaust turns into NH₃.'),
                text: q('Máy dầu nén không khí nóng nên N₂ và O₂ tạo ra NOx, chủ yếu là NO.',
                  'Hot compressed air in diesel engines turns some N₂ and O₂ into NOx, mostly NO.')
              },
              {
                svg: figChain('urea'),
                alt: q('Phương trình đổi urea thành NH₃ và CO₂.', 'Equation turning urea into NH₃ and CO₂.'),
                text: q('Phun vô ống xả nóng: CO(NH₂)₂ + H₂O → 2NH₃ + CO₂.',
                  'In hot exhaust: CO(NH₂)₂ + H₂O → 2NH₃ + CO₂.')
              },
              {
                svg: card(D.exhaustPipe(46, 78, 308, 36) + D.sprayDrop(160, 56, 1.1) + D.sprayDrop(190, 52, 1.1) + t(200, 156, 'Khí NH₃ trộn vô khói', 'NH₃ mixes with exhaust', { size: 22, weight: 700, fill: BLUE }), 190),
                alt: q('Khí ammonia hoà đều vào dòng khói nóng trong ống xả.', 'Ammonia gas mixes evenly into the hot exhaust stream.'),
                text: q('Nước bay hơi, khí NH₃ hoà vào dòng khói đi tới lõi gốm.',
                  'Water evaporates and NH₃ mixes into the exhaust heading for the core.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Phản ứng trên lõi gốm có chất xúc tác', 'Reaction on the catalyst ceramic core'),
            items: [
              {
                svg: figChain('core'),
                alt: q('NO và NH₃ phản ứng trên lõi gốm tạo N₂ và hơi nước.', 'NO and NH₃ react on ceramic core forming N₂ and water vapour.'),
                text: q('Trên lõi gốm có chất xúc tác: 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O.',
                  'On the catalyst core: 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O.')
              },
              {
                svg: figChain('core'),
                alt: q('Bảo toàn số nguyên tử trước và sau phản ứng.', 'Atoms are conserved before and after the reaction.'),
                text: q('Số nguyên tử N, H, O trước và sau bằng nhau; NO giảm đi nhiều.',
                  'N, H, and O atom counts stay equal; NO drops sharply.')
              },
              {
                svg: card(D.ceramicCore(144, 48, 112, 68) + t(200, 156, 'Chất xúc tác còn nguyên', 'Catalyst stays intact', { size: 22, weight: 700, fill: ORANGE }), 190),
                alt: q('Chất xúc tác trên lõi gốm giúp phản ứng nhanh mà không mất đi.', 'Catalyst on the ceramic core speeds reaction without being used up.'),
                text: q('Chất xúc tác trên lõi gốm giúp phản ứng diễn ra nhanh hơn.',
                  'The catalyst coating on the ceramic core speeds up the reaction.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Dung dịch thật có 32,5% urea, 67,5% nước tinh khiết; 100 lít dầu dùng chừng 3 tới 5 lít dung dịch.',
              'Real solution is 32.5% urea and 67.5% pure water; 100 L diesel uses roughly 3 to 5 L.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.dieselTank(36, 46, 110, 44) + D.ureaTank(242, 34, 62, 68, 0.72), 140), alt: q('Bình dầu xám và bình urea xanh tách riêng.', 'Separate gray diesel tank and blue-capped urea tank.') },
            text: q('Hiểu nhầm: nước nắp xanh là nhiên liệu cho máy mạnh hơn. Sự thật: máy chạy dầu, dung dịch chỉ phản ứng với khói.',
              'Myth: blue-cap liquid boosts engine power like fuel. Fact: engines burn diesel; this only reacts with exhaust.')
          },
          {
            type: 'callout', kind: 'myth',
            figure: { svg: card(D.atom(86, 68, 'N', 20) + D.atom(134, 68, 'O', 20) + arr(168, 68, 224, 68, GREEN) + D.atom(262, 68, 'N', 20) + D.atom(310, 68, 'N', 20), 140), alt: q('Nguyên tử N và O chỉ đổi cách ghép, không mất đi.', 'N and O atoms only rearrange and do not vanish.') },
            text: q('Hiểu nhầm: nhờ dung dịch mà NO biến mất không dấu vết. Sự thật: nguyên tử N, O vẫn đủ, chỉ ghép lại thành N₂ và H₂O.',
              'Myth: NO vanishes completely. Fact: all N and O atoms remain, rearranged into N₂ and H₂O.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không uống, không nghịch dung dịch này, tránh xa ống xả. Dính mắt: rửa nước 15 phút, kêu người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Do not drink or play with this liquid; stay clear of exhaust. In eyes: rinse with water 15 minutes, tell an adult. Swallowed or hard to breathe: call 115 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về phản ứng giảm NO, tính gam nước tạo thành và đọc bảng 4 can dung dịch.',
          'Practise 6 tasks on NO reduction, computing water mass formed, and reading a 4-can table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử và ghép mô hình giấy ngay trên bàn để kiểm bảo toàn nguyên tử.',
          'Apply ideas to three made-up cases and build a tabletop paper model checking atom conservation.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, KHÔNG dùng hoá chất, KHÔNG lại gần xe đang nổ máy): cắt 26 miếng giấy nhỏ, ghi 8 miếng chữ N, 6 miếng chữ O, 12 miếng chữ H; ghép thành 4 NO, 4 NH₃ và 1 O₂; chụp hình hoặc vẽ lại; rồi tháo ra ghép thành 4 N₂ và 6 H₂O; kẻ bảng đếm số miếng mỗi chữ trước và sau; viết 2 câu: có dư hay thiếu miếng nào không, và điều đó cho thấy gì.',
          'Home task (on a table, NO chemicals, stay away from running trucks): cut 26 small paper slips labeled 8 N, 6 O, and 12 H; form 4 NO, 4 NH₃, and 1 O₂; photo or draw them; then rearrange into 4 N₂ and 6 H₂O; table the counts before and after; write 2 sentences on whether any slips are left over or missing and what that shows.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('tank'),
            alt: q('Bình trắng nắp xanh đựng dung dịch urea.', 'White blue-capped tank holding urea solution.'),
            text: q('Bình nắp xanh chứa dung dịch 32,5% urea, không phải nhiên liệu.',
              'The blue-capped tank holds 32.5% urea, not fuel.')
          },
          {
            svg: kpSvg('core'),
            alt: q('Lõi gốm có phủ chất xúc tác.', 'Ceramic core coated with catalyst.'),
            text: q('Trên lõi gốm xúc tác, NO gặp NH₃ tạo N₂ và H₂O.',
              'On the catalyst core, NO reacts with NH₃ into N₂ and H₂O.')
          },
          {
            svg: kpSvg('atom'),
            alt: q('Hai nguyên tử N ghép thành phân tử N₂.', 'Two N atoms forming an N₂ molecule.'),
            text: q('Nguyên tử vẫn bảo toàn trước sau, giúp NO giảm đi nhiều.',
              'Atoms stay conserved while NO levels drop sharply.')
          }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: q('Ôn lại phản ứng hoá học, chất tham gia, sản phẩm và xúc tác.',
              'Review chemical reactions, reactants, products, and catalysts.')
          },
          {
            lesson: 'c8-stoichiometry',
            note: q('Ôn lại tính toán mol và khối lượng theo phương trình hoá học.',
              'Review mol and mass calculations from chemical equations.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8hy-r1',
            front: q('Nước trong veo ở bình nắp xanh trên xe tải đời mới là gì?',
              'What is the clear liquid in the blue-capped tank on new diesel trucks?'),
            back: q('Dung dịch gồm 32,5% urea và 67,5% nước tinh khiết, không phải nhiên liệu.',
              'A solution of 32.5% urea and 67.5% pure water—not fuel.')
          },
          {
            id: 'c8hy-r2',
            front: q('Dung dịch urea biến đổi thành khí gì trong ống xả nóng?',
              'What gas does urea solution form inside the hot exhaust?'),
            back: q('Nước bay hơi, urea đổi thành khí ammonia (NH₃) và CO₂.',
              'Water evaporates and urea converts to ammonia (NH₃) and CO₂.')
          },
          {
            id: 'c8hy-r3',
            front: q('NO và NH₃ phản ứng trên lõi gốm tạo ra chất gì?',
              'What do NO and NH₃ form on the catalyst ceramic core?'),
            back: q('4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O; NO giảm đi nhiều.',
              '4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O; NO drops sharply.')
          },
          {
            id: 'c8hy-r4',
            front: q('Cứ 100 lít dầu diesel thì xe tải dùng chừng bao nhiêu dung dịch?',
              'About how much solution does a truck use per 100 L of diesel?'),
            back: q('Chừng 3 tới 5 lít dung dịch cho mỗi 100 lít dầu.',
              'Roughly 3 to 5 L of solution for every 100 L of diesel.')
          },
          {
            id: 'c8hy-r5',
            front: q('Quy tắc an toàn với dung dịch urea và ống xả là gì?',
              'What is the safety rule for urea solution and the exhaust pipe?'),
            back: q('Không uống, không nghịch dung dịch này, tránh xa ống xả. Dính mắt: rửa nước 15 phút, kêu người lớn. Lỡ nuốt hay khó thở: gọi 115 hoặc 113.',
              'Do not drink or play with this liquid; stay clear of exhaust. In eyes: rinse with water 15 minutes, tell an adult. Swallowed or hard to breathe: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
