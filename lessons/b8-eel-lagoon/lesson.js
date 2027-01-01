/* Lesson b8-eel-lagoon (version 1): Cá chình đầm Trà Ổ: sao có đập ngăn mặn rồi thì cá vắng dần?
 * Khoa học tự nhiên 8 — Mở rộng (Sinh vật và môi trường).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Báo Sài Gòn Giải Phóng, Vua cá chình đầm Trà Ổ (sggp.org.vn/vua-ca-chinh-dam-tra-o-post552771.html) [trích]:
 *   trước khi có đập ngăn mặn, đầm còn thông ra biển thì chình mun rất nhiều; sau đó cạn dần; cá chình di cư ra biển sinh sản.
 * - Tép Bạc, Bình Định phát triển nghề nuôi cá chình (tepbac.com/tin-tuc/full/binh-dinh-phat-trien-nghe-nuoi-ca-chinh-thuong-pham-34913.html) [trích]:
 *   có đập thì chình con ít có điều kiện vô đầm, chình mẹ cũng khó ra biển đẻ; chưa cho đẻ nhân tạo được.
 * - USGS, marbled eel (nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=2291) [trích]:
 *   ấu trùng trôi chừng 114 tới 132 ngày (~4 tháng); cá con tới cửa sông dài chừng 4 tới 5 cm; lớn ở nước ngọt chừng 8 tới 20 năm.
 * - IUCN 2020, Anguilla marmorata (iucnredlist.org/species/166189/176493885) [trích]:
 *   cả đời chỉ đẻ một lần rồi chết; đập chắn đường cá đi lên; cá đi xuống có thể chết trong tuabin.
 * - An toàn: rớt nước la to gọi người lớn, ném phao hoặc đưa cây, đừng nhảy xuống; gọi 114 hoặc 113 (QĐ 1166/QĐ-TTg).
 * - Số liệu trong các câu hỏi, bảng bốn kiểu lối đi và trò chơi là số giả sử để rèn luyện kỹ năng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m³|m|km|giờ|phút|ngày|tháng|năm|con|lượt|hạt|máng|đêm|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m³|m|km|hours?|hr|minutes?|min|days?|mo|months?|yr|years?|fish|eels?|beans?|nights?|cases?|ramps?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = KL.widgets['b8-eel-lagoon/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function card(body, h) { return KL.svg.card(body, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }
  function arr(x1, y1, x2, y2, col) { return KL.svg.arrow(x1, y1, x2, y2, col || SLATE); }

  /* ---------- Figures ---------- */
  function figHook() {
    var b = D.seaBand(20, 96, 68, 62) + D.lagoonBand(104, 96, 76, 62) +
      D.glassEel(74, 128, 0.85) + arr(72, 110, 112, 110, ORANGE) +
      t(100, 32, 'Đường thông', 'Open path', { size: 22, weight: 700, fill: GREEN }) +
      D.path('M200,18 V192', '#cbd5e1', 2) +
      D.seaBand(218, 96, 64, 62) + D.damGate(282, 70, 36, 88, 0) + D.lagoonBand(318, 96, 64, 62) +
      t(300, 32, 'Có đập ?', 'Dammed ?', { size: 22, weight: 700, fill: RED });
    return {
      svg: card(b, 200),
      alt: q('Bên trái đầm thông ra biển nên cá con bơi vô được; bên phải có đập chắn ngang.',
        'Left shows open sea-lagoon link where glass eels enter; right shows a dam blocking the way.')
    };
  }

  function figChain(kind) {
    var b = '';
    if (kind === 'sea') {
      b = D.seaBand(20, 62, 140, 64) + D.larva(54, 88, 1.1) +
        arr(170, 94, 212, 94, ORANGE) +
        D.rect(222, 62, 156, 64, '#e0f2fe', BLUE, 1.6, 6) +
        D.glassEel(264, 94, 1.3) +
        t(200, 158, 'Biển → cửa sông', 'Sea → estuary', { size: 22, weight: 700, fill: BLUE });
      return card(b, 198);
    }
    b = D.lagoonBand(20, 62, 148, 64) + D.adultEel(44, 96, 1.0) +
      arr(178, 94, 218, 94, ORANGE) +
      D.seaBand(228, 62, 152, 64) +
      t(200, 158, 'Đầm → ra biển đẻ', 'Lagoon → sea', { size: 22, weight: 700, fill: ORANGE });
    return card(b, 198);
  }

  function figRealNum() {
    var b = t(200, 28, 'Số liệu thật', 'Real figures', { size: 22, weight: 800, fill: INK }) +
      D.rect(16, 62, 368, 58, '#eff6ff', null, 0, 10) +
      t(200, 86, 'Ấu trùng 4 tháng (~5 cm)', 'Larvae: 4 mo (~5 cm)', { size: 22, weight: 700, fill: BLUE }) +
      D.rect(16, 132, 368, 58, '#fef3c7', null, 0, 10) +
      t(200, 154, 'Ở đầm 8–20 năm mới đẻ', 'Grow 8–20 yr in lagoon', { size: 22, weight: 700, fill: ORANGE });
    return {
      svg: card(b, 208),
      alt: q('Hai sự thật: ấu trùng trôi khoảng 4 tháng, cá con dài khoảng 5 cm; lớn ở đầm 8 tới 20 năm rồi mới ra biển đẻ.',
        'Two facts: larvae drift ~4 months, arriving ~5 cm long; eels grow 8–20 years before spawning at sea.')
    };
  }

  function figQ(kind) {
    var b = '';
    if (kind === 'c1') {
      b = D.rect(20, 44, 170, 82, '#e2e8f0', LINE, 1.8, 8) +
        t(105, 76, 'Mở: T5–T7', 'Open: M5–M7', { size: 22, weight: 700, fill: GREEN }) +
        D.rect(210, 44, 170, 82, '#fee2e2', RED, 1.8, 8) +
        t(295, 76, 'Đóng: T9–12', 'Shut: M9–12', { size: 22, weight: 700, fill: RED }) +
        t(200, 160, 'Sao vắng cá con ?', 'Why so few ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Cửa đập mở tháng 5 đến 7, đóng kín tháng 9 đến 12; hỏi sao vắng cá con.', 'Gate open months 5–7, shut months 9–12; asking why fry are absent.') };
    }
    if (kind === 'c2') {
      b = D.damGate(24, 48, 44, 84, 0.5) +
        D.lagoonBand(82, 66, 108, 66) +
        arr(202, 99, 236, 99, SLATE) +
        D.rect(248, 48, 128, 84, '#eff6ff', null, 0, 10) +
        t(312, 82, 'Thử sao?', 'Which?', { size: 22, weight: 700, fill: BLUE }) +
        t(200, 166, 'Cách nào chắc ?', 'Most reliable ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 198), alt: q('Chọn cách kiểm tra chắc chắn xem mở cửa đập ban đêm có giúp cá con vô đầm không.', 'Choosing the most reliable way to test if opening the gate at night helps glass eels enter.') };
    }
    if (kind === 'p1') {
      b = D.seaBand(24, 62, 104, 64) +
        D.rect(144, 46, 34, 80, '#94a3b8', LINE, 2, 4) +
        arr(200, 86, 250, 86, ORANGE) +
        t(316, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        t(200, 160, 'Chuyện nào giống ?', 'Which matches ?', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 194), alt: q('Công trình của con người cắt đường tới nơi sinh sản.', 'Human structures blocking routes to breeding grounds.') };
    }
    if (kind === 'p2') {
      b = D.lagoonBand(24, 52, 168, 76) +
        D.adultEel(42, 88, 0.8) + D.adultEel(104, 102, 0.8) +
        t(294, 68, 'Chỉ cá lớn', 'Adults only', { size: 22, weight: 700, fill: INK }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Đầm chỉ đếm được cá chình lớn, không thấy con nhỏ nào.', 'Only adult eels are counted in the lagoon, with no young ones.') };
    }
    if (kind === 'p3') {
      b = D.seaBand(22, 66, 86, 60) + D.damGate(112, 48, 38, 78, 0) + D.fishway(92, 54, 78, 30) +
        D.lagoonBand(154, 66, 88, 60) + arr(102, 46, 152, 46, ORANGE) +
        t(316, 76, 'Vào được', 'In only', { size: 22, weight: 700, fill: BLUE }) +
        t(316, 138, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 190), alt: q('Lối đi chỉ cho cá con vô đầm, không có đường cho cá lớn ra biển.', 'A one-way pass lets fry enter but gives adults no exit to sea.') };
    }
    if (kind === 'p4') {
      b = D.rect(18, 18, 170, 140, '#f1f5f9', null, 0, 10) +
        t(103, 52, '18 / 10 ph', '18 / 10 min', { size: 22, weight: 800, fill: INK }) +
        t(103, 108, 'Mở 8 giờ', '8 hr open', { size: 22, weight: 700, fill: BLUE }) +
        arr(194, 88, 224, 88, SLATE) +
        D.rect(230, 18, 152, 140, '#eff6ff', null, 0, 10) +
        t(306, 52, 'Một đêm?', '1 night?', { size: 22, weight: 700, fill: BLUE }) +
        t(306, 108, '? con', '? fish', { size: 22, weight: 800, fill: RED });
      return { svg: card(b, 176), alt: q('Đếm được 18 cá con mỗi 10 phút trong 8 giờ mở lối đi.', '18 glass eels every 10 minutes over 8 hours open.') };
    }
    if (kind === 'p5') {
      b = [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 34, 62, 62, '#f1f5f9', null, 0, 10) +
          t(x + 31, 74, String(n), String(n), { size: 24, weight: 800, fill: INK });
      }).join('');
      return { svg: card(b, 128), alt: q('Năm ô trống đánh số 1 đến 5 để xếp thứ tự năm chặng đời cá chình.', 'Five empty numbered boxes 1 to 5 for ordering eel life stages.') };
    }
    if (kind === 'p6') {
      var rows = [
        ['A', '81', '640'],
        ['B', '22', '90'],
        ['C', '68', '150'],
        ['D', '47', '410']
      ];
      b = D.rect(12, 10, 376, 58, '#e2e8f0', null, 0, 6) +
        t(62, 34, 'Kiểu?', 'Type?', { size: 22, weight: 800, fill: INK }) +
        t(166, 34, 'Cá lên', 'Up', { size: 22, weight: 800, fill: INK }) +
        t(304, 34, 'Mặn (m³)', 'Salt (m³)', { size: 22, weight: 800, fill: INK });
      rows.forEach(function (r, i) {
        var y = 74 + i * 62;
        b += '<g class="pass-row">' +
          D.path('M12,' + (y + 58) + ' H388', '#cbd5e1', 1.5) +
          t(62, y + 36, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          '<text x="166" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[1] + '</text>' +
          '<text x="304" y="' + (y + 36) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + r[2] + '</text>' +
          '</g>';
      });
      return { svg: card(b, 330), alt: q('Bảng 4 kiểu lối đi A, B, C, D với số cá lên và nước mặn lọt vô đầm.', 'Table of 4 fishway types A, B, C, D with eels up and saltwater entering.') };
    }
    if (kind === 'a1') {
      b = D.damGate(24, 52, 40, 82, 0.5) + D.fishway(54, 62, 92, 48) +
        t(294, 68, 'Ít cá lên', 'Few up', { size: 22, weight: 700, fill: BLUE }) +
        t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
      return { svg: card(b, 186), alt: q('Dưới chân đập vẫn đông cá con mà rất ít con lên qua lối đi.', 'Many glass eels gather below the dam yet very few climb the fishway.') };
    }
    if (kind === 'a2') {
      b = D.fishway(26, 56, 108, 48) +
        t(80, 144, 'Lưới X', 'Mesh X', { size: 22, weight: 700, fill: INK }) +
        t(200, 96, '?', '?', { size: 36, weight: 800, fill: RED }) +
        D.fishway(264, 56, 108, 48) +
        t(318, 144, 'Chải Y', 'Brush Y', { size: 22, weight: 700, fill: INK });
      return { svg: card(b, 180), alt: q('So sánh máng lót lưới sợi X và máng lót bàn chải Y.', 'Comparing mesh-lined ramp X and brush-lined ramp Y.') };
    }
    /* a3 */
    b = D.damGate(28, 46, 44, 92, 0) + D.glassEel(98, 114, 1.1) + D.glassEel(130, 128, 1.1) +
      t(294, 68, 'Dưới chân đập', 'Below dam', { size: 22, weight: 700, fill: INK }) +
      t(294, 142, '?', '?', { size: 36, weight: 800, fill: RED });
    return { svg: card(b, 186), alt: q('Đám cá chình con kẹt dưới chân đập, em nhỏ muốn tới gần.', 'Glass eels gathered below the dam while a younger child wants to get close.') };
  }

  function figSummary() {
    var b = D.seaBand(18, 56, 98, 56) + D.larva(38, 76, 0.9) +
      t(67, 144, 'Biển', 'Sea', { size: 22, weight: 700, fill: BLUE }) +
      arr(122, 84, 152, 84, ORANGE) +
      D.damGate(160, 44, 34, 68, 0.5) + D.fishway(196, 56, 52, 34) +
      t(200, 144, 'Cửa sông', 'Estuary', { size: 22, weight: 700, fill: ORANGE }) +
      arr(254, 84, 282, 84, ORANGE) +
      D.lagoonBand(288, 56, 94, 56) + D.adultEel(296, 86, 0.85) +
      t(335, 144, 'Đầm', 'Lagoon', { size: 22, weight: 700, fill: GREEN });
    return {
      svg: card(b, 186),
      alt: q('Tóm tắt: cá chình cần cả biển, cửa sông và đầm nối thông nhau.',
        'Summary: eels need open links between sea, estuary, and lagoon.')
    };
  }

  function kpSvg(kind) {
    var b = kind === 'sea' ? D.larva(24, 34, 1.3)
      : kind === 'dam' ? D.damGate(30, 10, 36, 48, 0)
      : D.fishway(12, 18, 72, 30);
    return '<svg viewBox="0 0 96 68" xmlns="http://www.w3.org/2000/svg">' + b + '</svg>';
  }

  /* ---------- Questions ---------- */
  var Q_C1 = {
    id: 'b8tp-c1', type: 'mcq', kind: 'explain',
    prompt: q('Giả sử đập mở cửa tháng 5 tới tháng 7, đóng kín tháng 9 tới tháng 12. Cá con tới đông nhất tháng 11. Vì sao trong đầm vắng cá con?',
      'Suppose a dam opens in months 5 to 7 and closes in months 9 to 12. Glass eels peak in month 11. Why are few inside the lagoon?'),
    figure: figQ('c1'),
    options: [
      {
        text: q('Tháng 11 nước lạnh nên cá con đã chết hết ngoài cửa sông.',
          'Cold water in month 11 killed all the glass eels outside.'),
        correct: false,
        feedback: q('Nếu cá chết hết thì sao tháng 11 lại là lúc cá con tới đông nhất?', 'If they all died, why would November be when most young arrive?')
      },
      {
        text: q('Nước đầm ngọt quá nên cá con vô rồi lại tự quay ra biển hết trơn.', 'Lagoon water is too fresh, so young eels came in then swam back out.'),
        correct: false,
        feedback: q('Cá chình con vốn sống và lớn lên ở nước ngọt hay nước mặn?',
          'Do young eels normally grow up in fresh water or salt water?')
      },
      {
        text: q('Cửa mở lúc chưa có cá con, tới khi cá đông thì cửa lại đóng.',
          'The gate opens too early and shuts right when fry arrive.'),
        correct: true,
        feedback: q('Lệch mùa mở cửa khiến cá con tới tháng 11 không có lối vào đầm.',
          'Opening out of season leaves the gate shut when fry peak in month 11.')
      },
      {
        text: q('Cửa mở đủ 3 tháng nên cá con đã vô rồi lớn hết cả rồi.',
          '3 months open was enough, so fry already entered and grew.'),
        correct: false,
        feedback: q('Ba tháng cửa mở có trùng với lúc cá con tới đông không?', 'Do the three open months match the time when most young arrive?')
      }
    ],
    explain: q('Cửa đập mở tháng 5–7 khi chưa có cá con, còn lúc cá con về đông vào tháng 11 thì cửa lại đóng kín.',
      'The gate opens in months 5–7 before fry arrive, and shuts tight in month 11 when they peak.')
  };

  var Q_C2 = {
    id: 'b8tp-c2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử trạm muốn biết mở cửa đập ban đêm có giúp cá con vô đầm nhiều hơn không. Cách nào chắc nhất?',
      'Suppose the station tests whether opening the gate at night brings more glass eels in. Which test is best?'),
    figure: figQ('c2'),
    options: [
      {
        text: q('Cùng mùa cá con, mở 10 đêm và đóng 10 đêm xen kẽ, cùng lưới.',
          'In season, alternate 10 open and 10 shut nights with equal nets.'),
        correct: true,
        feedback: q('Xen kẽ cùng mùa và cùng số lưới giúp so trực tiếp rất công bằng.',
          'Alternating nights in season with equal nets gives a fair direct comparison.')
      },
      {
        text: q('Mở cửa đập suốt 20 đêm liên tiếp rồi đếm tổng cá con vô.',
          'Open the sluice gate all 20 nights straight and count the total.'),
        correct: false,
        feedback: q('Không có đêm đóng cửa để đối chiếu thì sao biết có nhiều hơn hay không?',
          'Without closed nights to compare against, how do you know if opening helped?')
      },
      {
        text: q('Mở 10 đêm vào mùa cá con, đóng 10 đêm vào mùa khác để so.',
          'Open 10 nights in eel season, shut 10 nights in another season.'),
        correct: false,
        feedback: q('Khác mùa thì lượng cá con ngoài cửa sông đã khác hẳn rồi, còn công bằng không?',
          'Different seasons already have different eel supply—is that a fair test?')
      },
      {
        text: q('Hỏi người bán cá ở chợ xem dạo này cá chình nhiều hay ít.',
          'Ask fish sellers at the market if eels feel common lately.'),
        correct: false,
        feedback: q('Lời kể ngoài chợ có tách riêng được chuyện mở cửa ban đêm hay không?',
          'Can market impressions isolate the effect of opening the gate at night?')
      }
    ],
    explain: q('Phép thử công bằng diễn ra trong cùng mùa cá con, xen kẽ đêm mở và đêm đóng với cùng số lưới rồi đếm thả.',
      'A fair test runs inside one season, alternating open and closed nights with the same nets.')
  };

  var Q_P1 = {
    id: 'b8tp-p1', type: 'mcq', kind: 'connect',
    prompt: q('Công trình của con người cắt đường tới nơi sinh sản. Chuyện nào cùng cách đó?',
      'A human structure blocks the way to a breeding ground. Which example matches?'),
    figure: figQ('p1'),
    options: [
      {
        text: q('Nắng hạn kéo dài làm ao cạn dần nên cá trong ao chết hết.',
          'A long drought dries out a pond so all fish inside die.'),
        correct: false,
        feedback: q('Nắng hạn là nhân tố tự nhiên hay công trình do con người xây?',
          'Is a drought a human-built structure blocking a migration route?')
      },
      {
        text: q('Kè đá dựng kín bãi cát nên rùa biển không lên được chỗ đẻ.',
          'A stone seawall blocks the beach so sea turtles cannot nest.'),
        correct: true,
        feedback: q('Kè đá chặn đường rùa biển lên bãi đẻ, giống đập chặn đường cá chình di cư.',
          'The seawall cuts turtles off from nesting sand, just like a dam blocks migrating eels.')
      },
      {
        text: q('Cỏ dại mọc dày kín luống nên giành hết nước và phân của cây bắp.', 'Thick weeds fill the row and take the water and food the maize needs.'),
        correct: false,
        feedback: q('Cỏ dại có phải công trình của con người không?', 'Are weeds something people built?')
      },
      {
        text: q('Chim sáo thường đậu trên lưng trâu để bắt ve và côn trùng.',
          'Mynas perch on buffalo backs to pick off ticks and insects.'),
        correct: false,
        feedback: q('Chim sáo và trâu có ai bị chặn đường tới chỗ sinh sản không?', 'Is either the myna or the buffalo kept away from its breeding place?')
      }
    ],
    explain: q('Kè đá chắn bãi đẻ của rùa biển cũng giống đập ngăn mặn chắn đường di cư ra biển sinh sản của cá chình.',
      'A seawall blocking nesting turtles mirrors a dam blocking eels from reaching spawning waters.')
  };

  var Q_P2 = {
    id: 'b8tp-p2', type: 'mcq', kind: 'find-error',
    prompt: q('Duy đếm trong đầm bị đập chặn được 50 con cá lớn, không có con nhỏ, rồi nói: “Quần thể đang rất khoẻ.” Duy nhầm ở đâu?',
      'Duy counts 50 adult eels and zero young in a dammed lagoon, saying "This population is very healthy." Where is he wrong?'),
    figure: figQ('p2'),
    options: [
      {
        text: q('Cá con hay núp dưới bùn nên không đếm thấy, chắc vẫn còn rất đông ở đáy.', 'Young eels hide in the mud so nobody counts them; plenty must still be there.'),
        correct: false,
        feedback: q('Đập chặn lối vô rồi thì cá con mới từ đâu tới?', 'With the dam blocking the way in, where would new young come from?')
      },
      {
        text: q('Năm mươi con là quá đông so với một cái đầm, nên cá sẽ thiếu chỗ ở.', 'Fifty eels are too many for one lagoon, so they will run short of space.'),
        correct: false,
        feedback: q('Duy đếm được mấy con nhỏ, và điều đó cho biết gì về mai sau?', 'How many young did Duy count, and what does that say about the future?')
      },
      {
        text: q('Cá lớn sẽ đẻ trong đầm, nên năm sau thế nào cũng có cá con.', 'Adults will spawn in the lagoon, so young will appear next year.'),
        correct: false,
        feedback: q('Cá chình đẻ trứng ở đâu: trong đầm hay ngoài biển sâu?', 'Where do eels spawn: in the lagoon or out in the deep sea?')
      },
      {
        text: q('Thiếu con nhỏ thay thế; đám cá lớn chết hay bị bắt sẽ giảm mạnh.',
          'No young replace the adults; once old ones die or are caught, it drops.'),
        correct: true,
        feedback: q('Quần thể thiếu lớp trẻ kế tiếp sẽ sụt nhanh khi lớp cá lớn mất dần.',
          'Without young recruits, numbers plunge as adults age or are harvested.')
      }
    ],
    explain: q('Không có cá con bổ sung, khi 50 con cá lớn già chết hoặc bị đánh bắt thì quần thể trong đầm sẽ giảm mạnh.',
      'With no young eels arriving, losing those 50 adults causes the lagoon population to collapse.')
  };

  var Q_P3 = {
    id: 'b8tp-p3', type: 'mcq', kind: 'what-if',
    prompt: q('Giả sử lối đi chỉ cho cá con vô đầm, còn cá trưởng thành không có đường ra biển. Vài chục năm sau dễ ra sao?',
      'Suppose a fishway only lets glass eels enter, giving adults no exit to sea. What is likely decades later?'),
    figure: figQ('p3'),
    options: [
      {
        text: q('Đầm vẫn có cá nhưng chúng không ra biển đẻ, không góp trứng sau.',
          'Eels stay in the lagoon but cannot spawn at sea to add new eggs.'),
        correct: true,
        feedback: q('Cá bị nhốt trong đầm không ra biển sinh sản nên không góp trứng cho thế hệ mới.',
          'Trapped adults never reach spawning grounds, contributing no eggs to future waves.')
      },
      {
        text: q('Cá trưởng thành sẽ tự đẻ trứng ngay trong bùn đầm để duy trì.',
          'Adults will simply spawn inside lagoon mud to keep numbers up.'),
        correct: false,
        feedback: q('Cá chình sinh sản ở trong đầm nước ngọt hay phải bơi ra ngoài biển sâu?',
          'Do eels spawn in freshwater lagoons or must they swim out to the deep sea?')
      },
      {
        text: q('Cá con ngoài biển biết trước là hết đường ra nên bỏ qua vùng khác.', 'Young eels at sea know there is no way out, so they go somewhere else.'),
        correct: false,
        feedback: q('Cá con trôi theo dòng biển và vào đầm có biết trước đường ra hay không?',
          'Can drifting glass eels predict whether adults will have an exit years later?')
      },
      {
        text: q('Số cá trưởng thành tăng gấp đôi mỗi năm vì không ai ra biển.',
          'Adult numbers double every year because none leave for the sea.'),
        correct: false,
        feedback: q('Cá lớn rồi cũng già đi và không đẻ được; làm sao tự tăng gấp đôi?',
          'Adults age and cannot breed inside the lagoon—how could they double each year?')
      }
    ],
    explain: q('Lối đi một chiều giữ cá lớn kẹt lại trong đầm; chúng không ra được biển sâu đẻ trứng nên không đóng góp cho thế hệ sau.',
      'A one-way pass traps adults in the lagoon so they cannot reach the sea to spawn.')
  };

  var Q_P4 = {
    id: 'b8tp-p4', type: 'numeric', kind: 'compute',
    prompt: q('Giả sử người gác lối đi đếm trong 10 phút được 18 cá con đi qua. Nếu lối mở 8 giờ, một đêm có khoảng bao nhiêu con qua?',
      'Suppose a keeper counts 18 glass eels passing in 10 minutes. With the pass open 8 hours, about how many pass in one night?'),
    figure: figQ('p4'),
    answer: 864, tolerance: 0,
    unit: q('con', 'fish'),
    commonErrors: [
      {
        value: 144,
        feedback: q('Con đã lấy 18 nhân với 8. Con số 18 là đếm trong một giờ hay trong 10 phút?', 'You multiplied 18 by 8. Was the 18 counted over an hour or over 10 minutes?')
      },
      {
        value: 108,
        feedback: q('Đây mới là số cá trong một giờ. Lối đi mở mấy giờ một đêm?', 'That is the count for one hour. How many hours is the pass open each night?')
      },
      {
        value: 1440,
        feedback: q('Con thử coi lại: một giờ có bao nhiêu phút?', 'Check again: how many minutes are there in one hour?')
      }
    ],
    wrongFeedback: q('Một giờ có mấy lần 10 phút, rồi nhân với số giờ mở cửa thì ra bao nhiêu con?',
      'How many 10-minute blocks are in an hour, times 8 hours—what total do you get?'),
    hint: q('Tìm số cá đi qua trong một giờ trước, rồi mới nhân với tổng số giờ mở ban đêm nhé?',
      'Find how many fish pass in one hour first, then multiply by the night hours open?'),
    explain: q('Một giờ có 6 lần 10 phút: 18 × 6 = 108 con; trong 8 giờ: 108 × 8 = 864 con.',
      'One hour holds six 10-minute blocks: 18 × 6 = 108 fish; across 8 hours: 108 × 8 = 864 fish.')
  };

  var Q_P5 = {
    id: 'b8tp-p5', type: 'order', kind: 'explain',
    prompt: q('Xếp 5 chặng đời của cá chình theo đúng thứ tự từ lúc mới nở tới khi trưởng thành.',
      'Order the 5 eel life stages from hatching to adulthood.'),
    figure: figQ('p5'),
    items: [
      { id: 'o1', text: q('Trứng nở ra ấu trùng ngoài biển sâu', 'Eggs hatch into larvae in the deep sea') },
      { id: 'o2', text: q('Ấu trùng dẹt trôi theo dòng biển nhiều tháng', 'Flat larvae drift on sea currents for months') },
      { id: 'o3', text: q('Cá con trong suốt bơi tới cửa sông', 'Clear glass eels arrive at the estuary') },
      { id: 'o4', text: q('Cá sống và lớn nhiều năm trong đầm, sông', 'Eels feed and grow for years in lagoons') },
      { id: 'o5', text: q('Cá trưởng thành bơi ngược ra biển đẻ trứng', 'Adult eels swim back out to sea to spawn') }
    ],
    wrongFeedback: q('Chưa đúng thứ tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
    explain: q('Biển sâu → trôi dòng biển → cửa sông → lớn trong đầm → trưởng thành ra biển đẻ.',
      'Deep sea → sea currents → estuary → grow in lagoon → return to sea to spawn.')
  };

  var Q_P6 = {
    id: 'b8tp-p6', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử bảng ghi 4 kiểu lối đi (22 tới 81 con, 90 tới 640 m³ nước mặn). Xã cần ≥ 60 con lên và ≤ 200 m³ mặn. Chọn kiểu nào?',
      'Suppose a table lists 4 passes (22 to 81 fish, 90 to 640 m³ salt). The commune needs ≥ 60 fish and ≤ 200 m³ salt. Which fits?'),
    figure: figQ('p6'),
    options: [
      {
        text: q('Kiểu A vì có số cá lên cao nhất trong bảng (tới 81 con).',
          'Type A because the most fish climb up (81 fish).'),
        correct: false,
        feedback: q('Con xem cột nước mặn: kiểu A có nằm trong mức xã cho phép không?', 'Check the salt column: is type A within the limit the commune allows?')
      },
      {
        text: q('Kiểu B vì chỉ lọt 90 m³ nước mặn mỗi ngày, ít nhất bảng.',
          'Type B because only 90 m³ of salt water enters daily.'),
        correct: false,
        feedback: q('Con xem cột cá lên: kiểu B có đủ số cá xã cần không?', 'Check the fish column: does type B reach the number needed?')
      },
      {
        text: q('Kiểu C vì có 68 con lên được và lọt 150 m³ nước mặn.',
          'Type C because 68 fish climb up with 150 m³ salt.'),
        correct: true,
        feedback: q('Kiểu C đạt cả hai điều kiện: cá lên nhiều hơn 60 con, nước mặn ít hơn 200 m³.', 'Type C meets both needs: more than 60 fish climb and less than 200 m³ of salt water enters.')
      },
      {
        text: q('Kiểu D vì cân bằng ở giữa với 47 con lên và 410 m³ mặn.',
          'Type D because it sits midway with 47 fish and 410 m³ salt.'),
        correct: false,
        feedback: q('Con so từng cột của kiểu D với hai điều xã cần?', 'How does each column of type D compare with the two needs?')
      }
    ],
    explain: q('Chỉ kiểu C đạt cả hai: 68 con, không dưới 60; 150 m³ nước mặn, không quá 200 m³.', 'Only type C meets both: 68 fish, not under 60, and 150 m³ of salt water, not over 200.')
  };

  var Q_A1 = {
    id: 'b8tp-a1', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử lối đi chạy tốt 3 năm; tháng này ít cá lên dù dưới đập vẫn đông. Nghi gì và thợ trạm kiểm thế nào?',
      'Suppose a fishway worked well for 3 years; now few eels climb despite crowds below. What do staff suspect and test?'),
    figure: figQ('a1'),
    options: [
      {
        text: q('Nghi cá con năm nay yếu nên không leo nổi; chờ tới năm sau rồi đếm lại.', 'Suspect this year’s eels are weak climbers; wait a year, then count again.'),
        correct: false,
        feedback: q('Chờ cả năm thì có biết được lối đi đang ra sao không?', 'Would waiting a year tell you what state the pass is in?')
      },
      {
        text: q('Nghi cá con hết muốn vô đầm; đóng lối đi vài đêm coi chúng có bỏ đi.', 'Suspect eels no longer want the lagoon; shut the pass a few nights and watch.'),
        correct: false,
        feedback: q('Cá còn đông dưới chân đập cho thấy chúng có muốn vô đầm không?', 'What does the crowd below the dam say about whether they want to come in?')
      },
      {
        text: q('Nghi chim ăn bớt cá con; đếm số chim đậu trên lan can đập mỗi sáng.', 'Suspect birds eat the young eels; count birds on the dam railing each morning.'),
        correct: false,
        feedback: q('Nếu chim ăn bớt thì dưới chân đập có còn đông cá như đề nói không?', 'If birds ate them, would the crowd below the dam still be as large as described?')
      },
      {
        text: q('Nghi nghẹt rác hay cạn nước; dọn rác, mở nước rồi so 5 đêm.',
          'Suspect trash clog or dry flow; clear, restore water, compare 5 nights.'),
        correct: true,
        feedback: q('Dọn sạch, mở lại dòng nước và so 5 đêm trước sau giúp kiểm tra chính xác nguyên nhân.',
          'Clearing debris, restoring flow, and comparing 5 nights before and after tests the cause.')
      }
    ],
    explain: q('Khi cá vẫn đông dưới chân đập mà ít con lên, thợ kiểm xem lối đi có bị nghẹt rác hay cạn nước rồi so lại số cá qua 5 đêm trước và sau.',
      'Crowds below with few climbers point to a blocked or dry ramp; staff clear it and compare 5 nights before and after.')
  };

  var Q_A2 = {
    id: 'b8tp-a2', type: 'mcq', kind: 'real-world',
    prompt: q('Giả sử trạm muốn so máng lót lưới X hay bàn chải Y giúp cá con leo tốt hơn. Cách so nào công bằng nhất?',
      'Suppose a station compares mesh ramp X vs brush ramp Y for climbing fry. Which test is fairest?'),
    figure: figQ('a2'),
    options: [
      {
        text: q('Thử 1 máng X lúc nước mạnh và 1 máng Y lúc nước chảy thật nhẹ.',
          'Test 1 ramp X in strong flow and 1 ramp Y in gentle flow.'),
        correct: false,
        feedback: q('Dòng nước khác nhau sẽ làm kết quả không còn công bằng giữa hai máng.',
          'Different water flows make the comparison between ramps unfair.')
      },
      {
        text: q('Mỗi loại 5 máng cùng dốc, cùng nước, 50 cá cùng cỡ, thả sau một đêm.',
          '5 ramps each, same slope and flow, 50 same-size fry, release after.'),
        correct: true,
        feedback: q('Giữ nguyên độ dốc, nước, cỡ cá và lặp 5 máng giúp so rất chính xác.',
          'Keeping slope, flow, and size fixed across 5 ramps each makes the test fair.')
      },
      {
        text: q('Đặt máng X ban đêm với cá nhỏ, đặt máng Y ban ngày với cá lớn hơn.',
          'Run ramp X at night with small fry and ramp Y by day with bigger ones.'),
        correct: false,
        feedback: q('Đổi cả giờ thử lẫn cỡ cá thì sao biết máng nào thật sự tốt hơn?',
          'Changing time and fish size mixes too many variables at once.')
      },
      {
        text: q('Chỉ thử máng X một đêm này rồi hỏi người đi đường đoán xem máng nào ổn.',
          'Try ramp X one night and ask passersby to guess which works better.'),
        correct: false,
        feedback: q('Không thử máng Y và không đếm số cá thật thì làm sao so được?',
          'Without testing ramp Y and counting real fish, how can you compare?')
      }
    ],
    explain: q('Phép thử công bằng chỉ đổi lớp lót X và Y, giữ nguyên dốc, nước, cỡ cá và lặp 5 máng cùng một đêm rồi thả cá.',
      'A fair test changes only the lining (X vs Y) while keeping slope, flow, size, and night fixed across 5 ramps each.')
  };

  var Q_A3 = {
    id: 'b8tp-a3', type: 'open', kind: 'explain',
    prompt: q('Em nhỏ thấy cá chình con kẹt dưới chân đập, định lội xuống vớt thả qua bên kia. Con nói gì và làm gì?',
      'A younger child sees glass eels below the dam and wants to wade in to lift them across. What do you say and do?'),
    figure: figQ('a3'),
    points: [
      q('Khen em thương cá nhưng kêu dừng lại, đứng xa mép nước chảy xiết.',
        'Praise their care but stop them and step away from fast water.'),
      q('Giải thích cá cần lối đi lâu dài chứ vớt một lần không đủ.',
        'Explain eels need a lasting fishway; hand-lifting once is not enough.'),
      q('Kêu người lớn báo cho trạm thuỷ sản hoặc xã xuống xem.',
        'Ask an adult to report the crowd to the fishery station or commune.')
    ],
    model: q('Em thương cá quá, nhưng đừng lội xuống nha! Nước gần đập chảy xiết rất nguy hiểm. Vớt một lần cũng không đủ đâu, cá cần lối đi riêng. Mình đứng xa rồi đi kêu người lớn báo trạm thuỷ sản xuống lo cho cá nhé.',
      'It is kind to care, but stop and step back! Fast water by a dam is dangerous, and lifting them once is not enough—they need a real path. Let us tell an adult to alert the fishery station.'),
    explain: q('Không bao giờ lại gần hay lội xuống nước gần đập; báo người lớn và trạm thuỷ sản để xử lí bền vững.',
      'Never wade near a dam; let adults and the fishery station provide safe, lasting passage.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-eel-lagoon',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng: có đập giữ nước ngọt sao cá chình đầm Trà Ổ lại vắng dần?',
      'Extension: why Tra O lagoon eels dwindled after a dam kept the sea out.'),
    terms: [
      q('quần thể', 'population'),
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('di cư', 'migration'),
      q('ấu trùng', 'larva'),
      q('sinh sản', 'reproduction'),
      q('tác động của con người', 'human impact'),
      q('cân bằng tự nhiên', 'natural balance')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Trở Về Thế Giới Động Vật', verified: '2027-01-01',
        title: q('Cá chình châu Âu bơi ra biển đẻ trứng', 'European eels swim to the sea to spawn (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=fttZW5KS0Sw'
      },
      {
        kind: 'video', lang: 'en', source: 'Hinterland Who’s Who', verified: '2027-01-01',
        title: q('Các chặng đời của cá chình Mỹ (tiếng Anh)', 'The life stages of the American eel'),
        url: 'https://www.youtube.com/watch?v=PusynXYasEg'
      }
    ],
    steps: {
      hook: {
        scenario: q('Về đầm Trà Ổ (Gia Lai), ông chủ ghe kể hồi xưa bùn đầm đầy cá chình. Từ khi đắp đập giữ nước ngọt cho ruộng, nước vẫn đầy nhưng cá vắng dần.',
          'At Tra O lagoon, a boatman recalls mud full of eels. Once a dam kept fresh water for fields, the water stayed full yet eels dwindled.'),
        prompt: q('Theo con, vì sao nước đầm vẫn đầy mà cá chình lại vắng dần?',
          'Why do you think eels dwindled even though the lagoon stayed full?'),
        figure: figHook(),
        options: [
          { text: q('Nước đầm đổi sang trong hơn nên cá không chịu nổi ánh sáng.', 'Clearer lagoon water let in too much light for eels.') },
          { text: q('Đập là một lí do lớn chặn đường di cư giữa đầm và biển.', 'Dam is one big reason blocking sea-lagoon migration.') },
          { text: q('Cá chình hết chỗ trú vì bùn đáy đầm bị nước cuốn sạch.', 'Eels lost shelter because water washed away all lagoon mud.') }
        ],
        answer: 1,
        reveal: q('Cá chình phải sống cả ở biển lẫn trong đầm. Đập giúp giữ nước ngọt cho ruộng nhưng chặn đường cá con vô và cá lớn ra biển đẻ; đánh bắt quá nhiều cũng làm cá giảm nhanh hơn.',
          'Eels need both sea and lagoon. The dam keeps fresh water for crops, yet blocks fry coming in and adults leaving to spawn; overfishing speeds the drop.')
      },
      explore: {
        intro: q('Vào phòng thử với các ca giả sử để đoán lượng cá con vô đầm và xếp từng chặng đời cá chình về đúng môi trường sống.',
          'Use the lab with made-up cases to predict glass-eel entry and match life stages to their habitats.'),
        widget: 'b8-eel-lagoon/lab',
        tasks: [
          {
            id: 'b8tp-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Cá con vô đầm nhiều hay ít?”.',
              'Get 4 cases right on the first try in "More or fewer glass eels?".')
          },
          {
            id: 'b8tp-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò “Chặng này ở đâu?”.',
              'Get 4 cases right on the first try in "Where does this happen?".')
          },
          {
            id: 'b8tp-t3', auto: false,
            text: q('Nói miệng lại với người lớn một câu: vì sao đầm còn đầy nước mà cá chình vẫn vắng dần?',
              'Tell an adult in one sentence: why did eels dwindle even though the lagoon stayed full?')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cá chình sống ở hai nơi trong một đời', 'Eels need two habitats in one lifetime'),
            items: [
              {
                svg: figChain('sea'),
                alt: q('Ấu trùng từ biển trôi tới cửa sông rồi thành cá con.', 'Larvae drift from sea to estuary and turn into glass eels.'),
                text: q('Trứng nở ngoài biển sâu; ấu trùng dẹt trôi về cửa sông rồi đổi thành cá con.',
                  'Eggs hatch in the deep sea; flat larvae drift to estuaries as glass eels.')
              },
              {
                svg: figChain('lagoon'),
                alt: q('Cá lớn ở đầm rồi bơi ra biển đẻ trứng một lần.', 'Adults grow in lagoons then swim out to sea to spawn once.'),
                text: q('Cá lớn nhiều năm ở đầm rồi bơi ra biển đẻ trứng một lần và chết.',
                  'Eels grow for years in lagoons, then swim out to sea to spawn once.')
              }
            ]
          },
          { type: 'check', question: Q_C1 },
          {
            type: 'chain',
            title: q('Đập giữ nước ngọt và bài toán mở lối cho cá', 'Keeping fresh water while keeping a fish path'),
            items: [
              {
                svg: figChain('sea'),
                alt: q('Đập giúp giữ nước ngọt cho ruộng nhưng chặn đường di cư.', 'Dams keep fresh water for fields but block migration.'),
                text: q('Đập giữ nước ngọt cho ruộng; nhưng đập là một lí do lớn khiến cá khó đi.',
                  'Dams hold fresh water for crops, yet blocking migration is one major drop factor.')
              },
              {
                svg: figChain('lagoon'),
                alt: q('Đánh bắt quá nhiều cũng làm giảm cá và cần giữ đường thông.', 'Overfishing speeds decline, so both limits and fishways help.'),
                text: q('Đánh bắt quá nhiều cũng làm cá giảm; có nơi làm lối đi riêng cho cá.',
                  'Overfishing also reduces eels; some places add special fishways for passage.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            figure: figRealNum(),
            text: q('Ấu trùng cá chình trôi ngoài biển chừng 4 tháng, cá con dài ~5 cm; lớn ở đầm 8–20 năm mới đẻ.',
              'Eel larvae drift ~4 months, fry arrive ~5 cm; eels grow 8–20 years before spawning.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: cá chình sống trong đầm thì đẻ trứng trong đầm. Sự thật: chúng ra biển sâu mới đẻ.',
              'Myth: lagoon eels spawn in lagoons. Fact: they must swim out to the deep sea to spawn.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Hiểu nhầm: đầm còn đầy nước là cá đủ chỗ sống. Sự thật: chúng cần cả đầm, biển và đường nối.',
              'Myth: a full lagoon is enough. Fact: eels need lagoon, sea, and open passage between them.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không xuống nước gần đập, cửa sông. Có người rớt nước: la to, ném phao, đừng nhảy xuống; gọi 114 hoặc 113.',
              'Stay out of water near dams and estuaries. If someone falls in: shout, throw a float, do not jump; call 114 or 113.')
          },
          { type: 'check', question: Q_C2 }
        ]
      },
      practice: {
        intro: q('Luyện tập 6 bài về di cư cá chình, tính số cá con qua lối đi một đêm và đọc bảng 4 kiểu lối đi.',
          'Practise 6 tasks on eel migration, nightly glass-eel counts, and reading a 4-fishway table.'),
        questions: [Q_P1, Q_P2, Q_P3, Q_P4, Q_P5, Q_P6]
      },
      apply: {
        intro: q('Vận dụng vào ba tình huống giả sử và trò tung xúc xắc mô phỏng cá con qua đập ngay trên bàn.',
          'Apply your ideas to three made-up cases, then run a tabletop dice model of glass eels crossing a dam.'),
        questions: [Q_A1, Q_A2, Q_A3],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, KHÔNG ra đầm, KHÔNG ra sông; hạt đậu để xa em nhỏ): dùng 20 hạt đậu làm cá con, mỗi hạt tung xúc xắc một lần. Lượt 1 đường thông (ra 1, 2, 3 hay 4 thì vô đầm). Lượt 2 có đập (chỉ ra 6 mới vô). Lượt 3 có lối đi (ra 4, 5 hay 6 thì vô). Kẻ bảng ghi số hạt vô đầm mỗi lượt; viết 2 câu: lượt nào ít cá con nhất và đầm đó vài chục năm sau sẽ ra sao.',
          'Home task (on a table, NOT at lagoons or rivers; keep beans away from toddlers): use 20 beans as glass eels and roll a die once per bean. Round 1 open (1, 2, 3 or 4 enters). Round 2 dam (only 6 enters). Round 3 fishway (4, 5 or 6 enters). Table the counts entering each round and write 2 sentences on which round had fewest and what happens to that lagoon decades later.')
      },
      summary: {
        figure: figSummary(),
        keyPoints: [
          {
            svg: kpSvg('sea'),
            alt: q('Ấu trùng cá chình trôi ngoài biển.', 'Eel larva drifting at sea.'),
            text: q('Cá chình đẻ ngoài biển sâu, trôi vào đầm sống nhiều năm.',
              'Eels spawn at sea and grow for years in lagoons.')
          },
          {
            svg: kpSvg('dam'),
            alt: q('Đập chắn ngang cửa sông.', 'Dam blocking the estuary.'),
            text: q('Đập là một lí do lớn chặn đường di cư hai chiều.',
              'Dams are one major reason blocking two-way migration.')
          },
          {
            svg: kpSvg('ramp'),
            alt: q('Lối đi riêng cho cá bên đập.', 'Fishway ramp beside a dam.'),
            text: q('Cần cả đầm, biển và đường nối thông để giữ quần thể.',
              'Keeping lagoon, sea, and passage open protects the population.')
          }
        ],
        links: [
          {
            lesson: 'b8-environment',
            note: q('Ôn lại tác động của con người và giữ cân bằng tự nhiên.',
              'Review human impact and keeping natural balance.')
          },
          {
            lesson: 'b8-populations-communities',
            note: q('Xem lại đặc trưng quần thể và điều kiện giữ quần thể khoẻ.',
              'Review population traits and keeping populations healthy.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8tp-r1',
            front: q('Cá chình đẻ trứng ở đâu và lớn lên ở đâu?',
              'Where do eels spawn and where do they grow up?'),
            back: q('Chúng ra biển sâu đẻ trứng rồi chết; lớn lên nhiều năm ở sông, đầm nước ngọt.',
              'They spawn once in the deep sea and die; they grow for years in lagoons and rivers.')
          },
          {
            id: 'b8tp-r2',
            front: q('Ấu trùng cá chình trôi bao lâu và lớn ở đầm mấy năm mới đẻ?',
              'How long do larvae drift and how long do eels grow before spawning?'),
            back: q('Ấu trùng trôi chừng 4 tháng (cá con dài ~5 cm); lớn ở đầm 8–20 năm.',
              'Larvae drift ~4 months (fry ~5 cm); eels grow 8–20 years in lagoons.')
          },
          {
            id: 'b8tp-r3',
            front: q('Vì sao đầm vẫn đầy nước mà cá chình vẫn vắng dần?',
              'Why can eels dwindle even when a lagoon stays full of water?'),
            back: q('Đập là một lí do lớn chặn đường đi; đánh bắt quá nhiều cũng làm cá giảm.',
              'Dams are one major reason blocking migration; overfishing also reduces eels.')
          },
          {
            id: 'b8tp-r4',
            front: q('Có những cách nào vừa giữ nước ngọt vừa giúp cá chình đi qua?',
              'How can people keep fresh water while helping eels pass?'),
            back: q('Mở cửa đập đúng mùa cá di cư hoặc làm lối đi riêng cho cá.',
              'Open sluice gates in migration season or build dedicated fishways.')
          },
          {
            id: 'b8tp-r5',
            front: q('Quy tắc an toàn quanh đập và cửa sông là gì?',
              'What is the safety rule around dams and estuaries?'),
            back: q('Không xuống nước gần đập, cửa sông. Có người rớt nước: la to, ném phao, đừng nhảy xuống; gọi 114 hoặc 113.',
              'Stay out of water near dams and estuaries. If someone falls in: shout, throw a float, do not jump; call 114 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
